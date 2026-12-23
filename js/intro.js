/**
 * ============================================================================
 * PANTALLA DE INTRODUCCIÓN
 * ============================================================================
 */

window.AdventureIntro = (() => {
  function spawnParticles(container, count = 16) {
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = 3 + Math.random() * 5;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `${Math.random() * 45}%`;
      p.style.animationDuration = `${6 + Math.random() * 8}s`;
      p.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(p);
    }
  }

  function populate(config) {
    const recipientEl = document.getElementById('intro-recipient');
    const titleEl = document.getElementById('intro-title');
    const subtitleEl = document.getElementById('intro-subtitle');
    const textEl = document.getElementById('intro-text');
    const btnLabelEl = document.getElementById('start-btn-label');

    if (recipientEl) recipientEl.textContent = `Para ${config.recipientName}`;
    if (titleEl) titleEl.textContent = config.title;
    if (subtitleEl) subtitleEl.textContent = config.intro.subtitle;
    if (textEl) textEl.textContent = config.intro.text;
    if (btnLabelEl) btnLabelEl.textContent = config.intro.buttonText;

    spawnParticles(document.getElementById('intro-particles'), 18);
  }

  function showIntro() {
    const introScreen = document.getElementById('intro-screen');
    const adventureView = document.getElementById('adventure-view');
    if (!introScreen || !adventureView) return;

    adventureView.classList.add('hidden');
    adventureView.setAttribute('aria-hidden', 'true');
    introScreen.classList.remove('hidden', 'is-leaving');
    introScreen.setAttribute('aria-hidden', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function transitionToAdventure(immediate = false) {
    const introScreen = document.getElementById('intro-screen');
    const adventureView = document.getElementById('adventure-view');
    if (!introScreen || !adventureView) return;

    if (immediate) {
      introScreen.classList.add('hidden');
      introScreen.setAttribute('aria-hidden', 'true');
      adventureView.classList.remove('hidden');
      adventureView.setAttribute('aria-hidden', 'false');
      return;
    }

    introScreen.classList.add('is-leaving');
    window.setTimeout(() => {
      introScreen.classList.add('hidden');
      introScreen.setAttribute('aria-hidden', 'true');
      adventureView.classList.remove('hidden');
      adventureView.classList.add('is-entering');
      adventureView.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 650);
  }

  function init(config, onStart) {
    populate(config);
    const startBtn = document.getElementById('start-adventure-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        transitionToAdventure(false);
        if (typeof onStart === 'function') onStart();
      });
    }
  }

  return { init, showIntro, transitionToAdventure };
})();
