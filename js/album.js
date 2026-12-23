/**
 * ============================================================================
 * ÁLBUM INTERACTIVO DE FOTOGRAFÍAS POLAROID
 * ============================================================================
 * Incluye animación de pasar páginas, navegación por botones y teclado,
 * deslizamiento táctil (swipe), ampliación en lightbox y página final romántica.
 */

window.AdventureAlbum = (() => {
  let currentIndex = 0;
  let albumConfig = null;
  let touchStartX = 0;
  let autoplayTimer = null;
  let resumeAutoplayOnClose = false;

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function totalPages() {
    const photos = albumConfig?.photos || [];
    // +1 por la página de transición final
    return photos.length + 1;
  }

  function isVideoItem(item) {
    return item?.type === 'video' || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(item?.src || '');
  }

  function openLightbox(photo) {
    const modal = document.getElementById('photo-lightbox');
    const img = document.getElementById('lightbox-img');
    const vid = document.getElementById('lightbox-video');
    const dateEl = document.getElementById('lightbox-date');
    const captionEl = document.getElementById('lightbox-caption');
    if (!modal || !img) return;

    if (autoplayTimer) {
      resumeAutoplayOnClose = true;
      stopAutoplay();
    } else {
      resumeAutoplayOnClose = false;
    }

    if (isVideoItem(photo) && vid) {
      img.classList.add('hidden');
      vid.classList.remove('hidden');
      vid.src = photo.src;
      vid.muted = true;
      vid.play().catch(() => {});
    } else {
      if (vid) {
        vid.pause();
        vid.classList.add('hidden');
      }
      img.classList.remove('hidden');
      img.src = photo.src;
      img.alt = photo.caption || 'Recuerdo';
    }

    if (dateEl) dateEl.textContent = photo.date || '';
    if (captionEl) captionEl.textContent = photo.caption || '';
    modal.classList.remove('hidden');
  }

  function closeLightbox() {
    const modal = document.getElementById('photo-lightbox');
    const vid = document.getElementById('lightbox-video');
    if (vid) vid.pause();
    if (modal) modal.classList.add('hidden');
    if (resumeAutoplayOnClose) {
      resumeAutoplayOnClose = false;
      startAutoplay();
    }
  }

  function renderPage(direction = 'none') {
    const stage = document.getElementById('album-page-stage');
    const indicator = document.getElementById('album-page-indicator');
    const prevBtn = document.getElementById('album-prev-btn');
    const nextBtn = document.getElementById('album-next-btn');
    if (!stage || !albumConfig) return;

    const photos = albumConfig.photos || [];
    const total = totalPages();

    stage.classList.remove('album-turn-next', 'album-turn-prev');
    void stage.offsetWidth;
    if (direction === 'next') stage.classList.add('album-turn-next');
    if (direction === 'prev') stage.classList.add('album-turn-prev');

    if (currentIndex < photos.length) {
      const photo = photos[currentIndex];
      const mediaHtml = isVideoItem(photo)
        ? `<video src="${escapeHtml(photo.src)}" autoplay muted loop playsinline preload="metadata"></video>`
        : `<img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption || 'Recuerdo')}" loading="lazy" />`;

      stage.innerHTML = `
        <figure class="polaroid" role="button" tabindex="0" aria-label="Ampliar recuerdo: ${escapeHtml(photo.caption || '')}">
          ${mediaHtml}
          <figcaption class="polaroid-meta">
            <span class="polaroid-date">${escapeHtml(photo.date || '')}</span>
            <p class="polaroid-caption">${escapeHtml(photo.caption || '')}</p>
            <span class="polaroid-zoom-hint">${isVideoItem(photo) ? 'Tocá el video para ampliarlo' : 'Tocá la foto para ampliarla'}</span>
          </figcaption>
        </figure>
      `;

      const vidEl = stage.querySelector('video');
      if (vidEl) {
        vidEl.muted = true;
        vidEl.play().catch(() => {});
      }

      const polaroid = stage.querySelector('.polaroid');
      if (polaroid) {
        polaroid.addEventListener('click', () => openLightbox(photo));
        polaroid.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(photo);
          }
        });
      }
    } else {
      stage.innerHTML = `
        <div class="album-closing-page">
          <h3 class="album-closing-title">${escapeHtml(albumConfig.closingTitle || 'Y esto recién empieza...')}</h3>
          <p class="album-closing-text">${escapeHtml(albumConfig.closingMessage || '')}</p>
          <p class="album-closing-sign">${escapeHtml(albumConfig.closingSign || 'Siempre juntos ♥')}</p>
        </div>
      `;
    }

    if (indicator) {
      indicator.textContent = `${currentIndex + 1} / ${total}`;
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= total - 1;
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderPage('prev');
    }
  }

  function goNext() {
    if (currentIndex < totalPages() - 1) {
      currentIndex += 1;
      renderPage('next');
    } else if (autoplayTimer) {
      stopAutoplay();
    }
  }

  function updateAutoplayBtn() {
    const btn = document.getElementById('album-autoplay-btn');
    if (!btn) return;
    btn.textContent = autoplayTimer
      ? '⏸ Pausar presentación'
      : '▶ Pasar fotos automáticamente';
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    updateAutoplayBtn();
  }

  function startAutoplay() {
    stopAutoplay();
    if (currentIndex >= totalPages() - 1) {
      currentIndex = 0;
      renderPage('next');
    }
    autoplayTimer = window.setInterval(() => {
      goNext();
    }, 3600);
    updateAutoplayBtn();
  }

  function toggleAutoplay() {
    if (autoplayTimer) stopAutoplay();
    else startAutoplay();
  }

  function init(config) {
    albumConfig = config.album;
    currentIndex = 0;

    const heading = document.getElementById('album-heading');
    if (heading && albumConfig?.title) {
      heading.textContent = albumConfig.title;
    }

    const prevBtn = document.getElementById('album-prev-btn');
    const nextBtn = document.getElementById('album-next-btn');
    const stage = document.getElementById('album-page-stage');

    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoplay(); goPrev(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoplay(); goNext(); });

    const autoplayBtn = document.getElementById('album-autoplay-btn');
    if (autoplayBtn) autoplayBtn.addEventListener('click', toggleAutoplay);

    // Deslizamiento táctil (swipe) para celulares
    if (stage) {
      stage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            if (deltaX < 0) goNext();
            else goPrev();
          }
        },
        { passive: true }
      );
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      });
    }

    // Lightbox close handlers
    const closeBtn = document.getElementById('close-lightbox-btn');
    const backdrop = document.querySelector('[data-close-lightbox]');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    renderPage('none');
  }

  return { init, startAutoplay, stopAutoplay };
})();
