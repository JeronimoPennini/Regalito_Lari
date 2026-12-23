/**
 * ============================================================================
 * MAPA ILUSTRADO DE LA AVENTURA (SVG DINÁMICO)
 * ============================================================================
 * Representa la ruta patagónica con Volcán Lanín, lagos y araucarias,
 * conectando las estaciones mediante un sendero punteado que se revela
 * progresivamente.
 */

window.AdventureMap = (() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function computeWaypoints(count) {
    const startX = 95;
    const endX = 705;
    const points = [];
    if (count <= 1) {
      return [{ x: 400, y: 215 }];
    }
    const stepX = (endX - startX) / (count - 1);
    for (let i = 0; i < count; i += 1) {
      const x = Math.round(startX + stepX * i);
      const wave = i % 2 === 0 ? -42 : 46;
      const y = 215 + wave;
      points.push({ x, y });
    }
    return points;
  }

  function buildSmoothPath(points) {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = (p0.x + p1.x) / 2;
      d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }

  function buildSegmentPath(p0, p1) {
    const midX = (p0.x + p1.x) / 2;
    return `M ${p0.x} ${p0.y} C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function render(stations, state, onSelectStation) {
    const container = document.getElementById('treasure-map-canvas');
    if (!container) return;

    const waypoints = computeWaypoints(stations.length);
    const svg = createSvgEl('svg', {
      viewBox: '0 0 800 380',
      role: 'img',
      'aria-label': 'Mapa ilustrado con las estaciones de la aventura'
    });

    // Fondo decorativo patagónico (cielo suave, lago y silueta del Volcán Lanín)
    svg.innerHTML = `
      <defs>
        <linearGradient id="mapParchment" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EAD8B8"/>
          <stop offset="100%" stop-color="#D7BE94"/>
        </linearGradient>
      </defs>
      <rect width="800" height="380" rx="10" fill="url(#mapParchment)"/>
      <!-- Líneas topográficas suaves -->
      <path d="M0 95 Q180 65 360 92 T800 84" fill="none" stroke="#B99A61" stroke-width="1" opacity="0.32"/>
      <path d="M0 320 Q240 295 480 330 T800 308" fill="none" stroke="#B99A61" stroke-width="1" opacity="0.32"/>

      <!-- Silueta del Volcán Lanín al fondo -->
      <polygon points="315,128 400,44 485,128" fill="#8C735B" opacity="0.22"/>
      <polygon points="373,71 400,44 427,71 412,78 398,69 385,78" fill="#FAF2E4" opacity="0.55"/>
      <polygon points="210,128 290,74 365,128" fill="#8C735B" opacity="0.14"/>
      <polygon points="445,128 530,72 615,128" fill="#8C735B" opacity="0.14"/>

      <!-- Lago patagónico -->
      <ellipse cx="400" cy="312" rx="230" ry="26" fill="#34483B" opacity="0.12"/>

      <!-- Araucarias estilizadas -->
      <g fill="#34483B" opacity="0.26">
        <path d="M56 320 L56 266 M40 278 Q56 262 72 278 M43 292 Q56 278 69 292" stroke="#34483B" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M744 316 L744 260 M728 272 Q744 256 760 272 M731 286 Q744 272 757 286" stroke="#34483B" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>

      <!-- Rosa de los vientos -->
      <g transform="translate(725, 68)" opacity="0.65">
        <circle cx="0" cy="0" r="24" fill="none" stroke="#45372F" stroke-width="1" stroke-dasharray="2 2"/>
        <polygon points="0,-20 4,-4 20,0 4,4 0,20 -4,4 -20,0 -4,-4" fill="#773F46" opacity="0.75"/>
        <text x="0" y="-27" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#45372F" font-weight="bold">N</text>
      </g>
    `;

    // Ruta base punteada (completa)
    const fullPath = createSvgEl('path', {
      d: buildSmoothPath(waypoints),
      fill: 'none',
      stroke: '#8B7662',
      'stroke-width': '3',
      'stroke-dasharray': '7 7',
      opacity: '0.45'
    });
    svg.appendChild(fullPath);

    // Tramos revelados progresivamente
    for (let i = 0; i < stations.length - 1; i += 1) {
      const currentStation = stations[i];
      const isCompleted = state.completedStations.includes(currentStation.id);
      if (isCompleted) {
        const revealedPath = createSvgEl('path', {
          d: buildSegmentPath(waypoints[i], waypoints[i + 1]),
          fill: 'none',
          stroke: '#773F46',
          'stroke-width': '3.5',
          'stroke-dasharray': '8 6',
          'stroke-linecap': 'round'
        });
        svg.appendChild(revealedPath);
      }
    }

    // Marcadores de cada estación
    stations.forEach((station, idx) => {
      const pt = waypoints[idx];
      const isCompleted = state.completedStations.includes(station.id);
      const isAvailable = !isCompleted && station.order <= state.unlockedOrder;
      const isLocked = !isCompleted && !isAvailable;
      const isActive = station.order === state.activeOrder;

      const group = createSvgEl('g', {
        class: `map-node ${isLocked ? 'map-node-locked' : ''}`,
        tabindex: isLocked ? '-1' : '0',
        role: 'button',
        'aria-label': `${station.name} (${isCompleted ? 'Completada' : isAvailable ? 'Disponible' : 'Bloqueada'})`
      });

      if (isAvailable) {
        const pulse = createSvgEl('circle', {
          cx: pt.x,
          cy: pt.y,
          r: 26,
          fill: '#773F46',
          class: 'map-node-pulse'
        });
        group.appendChild(pulse);
      }

      if (isActive && !isLocked) {
        const activeRing = createSvgEl('circle', {
          cx: pt.x,
          cy: pt.y,
          r: 27,
          fill: 'none',
          stroke: '#34483B',
          'stroke-width': '2.2',
          'stroke-dasharray': '4 3'
        });
        group.appendChild(activeRing);
      }

      // Base circular del marcador
      const circleFill = isCompleted
        ? '#B99A61'
        : isAvailable
        ? '#773F46'
        : '#8B7B6F';

      const circle = createSvgEl('circle', {
        cx: pt.x,
        cy: pt.y,
        r: 21,
        fill: circleFill,
        stroke: '#FBF4E9',
        'stroke-width': '2.5'
      });
      group.appendChild(circle);

      // Icono interior según estado: Sello dorado / Bandera / Candado
      const iconG = createSvgEl('g', {
        transform: `translate(${pt.x}, ${pt.y})`
      });

      if (isCompleted) {
        // Sello dorado con estrella/check
        iconG.innerHTML = `
          <circle cx="0" cy="0" r="14" fill="none" stroke="#FFF6E0" stroke-width="1.4" stroke-dasharray="2 2"/>
          <path d="M-6 0 L-2 4 L7 -5" fill="none" stroke="#FFF8EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      } else if (isAvailable) {
        // Bandera de estación disponible
        iconG.innerHTML = `
          <line x1="-5" y1="9" x2="-5" y2="-9" stroke="#FBF4E9" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-4 -9 L9 -4 L-4 1 Z" fill="#E8D8BD"/>
        `;
      } else {
        // Candado para estación bloqueada
        iconG.innerHTML = `
          <rect x="-6" y="-2" width="12" height="9" rx="2" fill="#E8D8BD"/>
          <path d="M-4 -2 V-5 A4 4 0 0 1 4 -5 V-2" fill="none" stroke="#E8D8BD" stroke-width="2"/>
        `;
      }
      group.appendChild(iconG);

      // Etiqueta debajo del marcador
      const labelBg = createSvgEl('rect', {
        x: pt.x - 42,
        y: pt.y + 27,
        width: 84,
        height: 20,
        rx: 10,
        fill: 'rgba(250, 242, 228, 0.88)',
        stroke: 'rgba(185, 154, 97, 0.6)',
        'stroke-width': '1'
      });
      group.appendChild(labelBg);

      const labelText = createSvgEl('text', {
        x: pt.x,
        y: pt.y + 41,
        'text-anchor': 'middle',
        'font-family': 'Georgia, serif',
        'font-size': '11',
        'font-weight': 'bold',
        fill: '#45372F'
      });
      labelText.textContent = `Estación ${station.order}`;
      group.appendChild(labelText);

      if (!isLocked) {
        const handleSelect = () => {
          if (typeof onSelectStation === 'function') {
            onSelectStation(station.order);
          }
        };
        group.addEventListener('click', handleSelect);
        group.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelect();
          }
        });
      }

      svg.appendChild(group);
    });

    container.innerHTML = '';
    container.appendChild(svg);
  }

  return { render };
})();
