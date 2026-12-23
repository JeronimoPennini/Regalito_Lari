/**
 * ============================================================================
 * SISTEMA DE ESTACIONES Y PISTAS
 * ============================================================================
 * Renderiza la estación activa, las pestañas de estaciones, la pista opcional
 * ("Necesito una pista") y el formulario de código numérico.
 * Garantiza que las estaciones bloqueadas nunca revelen sus pistas.
 */

window.AdventureClues = (() => {
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderTabs(stations, state, onSelectStation) {
    const tabsEl = document.getElementById('station-tabs');
    if (!tabsEl) return;
    tabsEl.innerHTML = '';

    stations.forEach((station) => {
      const isCompleted = state.completedStations.includes(station.id);
      const isAvailable = !isCompleted && station.order <= state.unlockedOrder;
      const isLocked = !isCompleted && !isAvailable;
      const isActive = station.order === state.activeOrder;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'station-tab';
      if (isActive) btn.classList.add('is-active');
      if (isCompleted) btn.classList.add('is-completed');
      if (isLocked) btn.classList.add('is-locked');

      const icon = isCompleted ? '✦' : isLocked ? '🔒' : '⚑';
      btn.innerHTML = `<span>${icon}</span> <span>Estación ${station.order}</span>`;
      btn.disabled = isLocked;
      btn.setAttribute('aria-current', isActive ? 'step' : 'false');

      if (!isLocked) {
        btn.addEventListener('click', () => onSelectStation(station.order));
      }

      tabsEl.appendChild(btn);
    });
  }

  function renderStationCard(config, stations, state, callbacks) {
    const bodyEl = document.getElementById('station-card-body');
    if (!bodyEl) return;

    const station = stations.find((s) => s.order === state.activeOrder) || stations[0];
    if (!station) return;

    const isCompleted = state.completedStations.includes(station.id);
    const isLocked = !isCompleted && station.order > state.unlockedOrder;

    // Seguridad de flujo: nunca revelar pistas de estaciones bloqueadas
    if (isLocked) {
      bodyEl.innerHTML = `
        <div class="station-header">
          <span class="station-order-badge">Estación ${station.order} • Bloqueada</span>
          <h3 id="station-title" class="station-name">Todavía es un misterio</h3>
          <p class="section-desc">Completá la estación anterior para desbloquear esta pista.</p>
        </div>
      `;
      return;
    }

    const statusLabel = isCompleted ? 'Completada' : 'Disponible';
    const statusClass = isCompleted ? 'status-completed' : '';
    const mysteryClass = station.isMysteryImage && !isCompleted ? 'is-mystery' : '';

    const mediaHtml = station.image
      ? `
        <figure class="station-media ${mysteryClass}">
          <img src="${escapeHtml(station.image)}" alt="${escapeHtml(station.name)}" loading="lazy" />
          ${
            station.imageCaption
              ? `<figcaption class="station-media-caption">${escapeHtml(station.imageCaption)}</figcaption>`
              : ''
          }
        </figure>
      `
      : '';

    const hintHtml =
      station.hint && !isCompleted
        ? `
        <div class="hint-area">
          <button type="button" id="need-hint-btn" class="btn-link">
            Necesito una pista
          </button>
          <div id="hint-box" class="hint-box hidden">
            <strong>Ayuda:</strong> ${escapeHtml(station.hint)}
          </div>
        </div>
      `
        : '';

    const nextStation = stations.find((s) => s.order === station.order + 1);
    const allCompleted = state.completedStations.length >= stations.length;

    const interactionHtml = isCompleted
      ? `
        <div class="station-success-box">
          <h4 class="station-success-title">¡Recuerdo desbloqueado!</h4>
          <p class="station-success-msg">${escapeHtml(station.successMessage)}</p>
          ${
            nextStation && !allCompleted
              ? `<button type="button" id="next-station-btn" class="btn btn-primary">Ir a la Estación ${nextStation.order} →</button>`
              : `<button type="button" id="go-to-reward-btn" class="btn btn-primary">Ver el cofre del tesoro →</button>`
          }
        </div>
      `
      : `
        <form id="code-form" class="code-form" novalidate>
          <label for="station-code-input" class="code-label">
            Ingresá la fecha de este recuerdo (DD/MM/AAAA):
          </label>
          <div class="code-input-group">
            <input
              id="station-code-input"
              class="code-input"
              type="text"
              inputmode="text"
              autocomplete="off"
              maxlength="10"
              placeholder="DD/MM/AAAA"
              aria-describedby="code-feedback"
              required
            />
            <button type="submit" class="btn btn-primary">Desbloquear</button>
          </div>
          <div id="code-feedback" class="code-feedback" role="status" aria-live="polite"></div>
        </form>
      `;

    bodyEl.innerHTML = `
      <div class="station-header">
        <span class="station-order-badge ${statusClass}">
          Estación ${station.order} de ${stations.length} • ${statusLabel}
        </span>
        <h3 id="station-title" class="station-name">${escapeHtml(station.name)}</h3>
      </div>

      ${mediaHtml}

      <div class="clue-box">
        ${station.clueType ? `<span class="clue-type-tag">${escapeHtml(station.clueType)}</span>` : ''}
        <p class="clue-text">${escapeHtml(station.clue)}</p>
      </div>

      ${hintHtml}
      ${interactionHtml}
    `;

    // Evento de ayuda opcional ("Necesito una pista")
    const hintBtn = document.getElementById('need-hint-btn');
    const hintBox = document.getElementById('hint-box');
    if (hintBtn && hintBox) {
      hintBtn.addEventListener('click', () => {
        hintBox.classList.remove('hidden');
        hintBtn.classList.add('hidden');
      });
    }

    // Evento de validación de código
    const form = document.getElementById('code-form');
    const input = document.getElementById('station-code-input');
    const feedback = document.getElementById('code-feedback');
    if (form && input && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isCorrect = window.AdventureCodes.validate(station, input.value);
        if (isCorrect) {
          callbacks.onCodeSuccess(station);
        } else {
          feedback.textContent = window.AdventureCodes.getRandomErrorMessage(config);
          feedback.classList.add('is-error');
          input.classList.remove('is-shaking');
          void input.offsetWidth;
          input.classList.add('is-shaking');
          input.focus();
        }
      });
    }

    // Botón para avanzar a la siguiente estación
    const nextBtn = document.getElementById('next-station-btn');
    if (nextBtn && nextStation) {
      nextBtn.addEventListener('click', () => callbacks.onSelectStation(nextStation.order));
    }

    // Botón para ir al cofre final
    const rewardBtn = document.getElementById('go-to-reward-btn');
    if (rewardBtn) {
      rewardBtn.addEventListener('click', () => callbacks.onGoToReward());
    }
  }

  return { renderTabs, renderStationCard };
})();
