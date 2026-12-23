/**
 * ============================================================================
 * ORQUESTADOR PRINCIPAL DE LA APLICACIÓN
 * ============================================================================
 */

(() => {
  const config = window.ADVENTURE_CONFIG;
  if (!config) return;

  const stations = [...(config.stations || [])].sort((a, b) => a.order - b.order);
  let state = window.AdventureProgress.load(stations.length);

  function updateHeaderAndProgress() {
    const headerTitle = document.getElementById('header-title');
    const summaryEl = document.getElementById('progress-summary');
    const fillEl = document.getElementById('progress-bar-fill');
    const barWrap = document.getElementById('progress-bar-wrap');
    const footerEl = document.getElementById('footer-dedication');

    if (headerTitle) headerTitle.textContent = config.title;
    if (footerEl) footerEl.textContent = config.footerDedication;

    const completedCount = state.completedStations.length;
    const total = stations.length || 1;
    const pct = Math.round((completedCount / total) * 100);

    if (summaryEl) {
      summaryEl.textContent = `${completedCount} de ${stations.length} recuerdos`;
    }
    if (fillEl) {
      fillEl.style.width = `${pct}%`;
    }
    if (barWrap) {
      barWrap.setAttribute('aria-valuenow', String(pct));
    }
  }

  function spawnRewardParticles() {
    const container = document.getElementById('reward-particles');
    if (!container || container.childElementCount > 0) return;
    for (let i = 0; i < 20; i += 1) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = 4 + Math.random() * 6;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `${Math.random() * 35}%`;
      p.style.animationDuration = `${4 + Math.random() * 5}s`;
      p.style.animationDelay = `${Math.random() * 2.5}s`;
      container.appendChild(p);
    }
  }

  function renderRewardSection(animateChest = false) {
    const rewardSection = document.getElementById('reward-section');
    const chestSvg = document.getElementById('treasure-chest-svg');
    const headingEl = document.getElementById('reward-heading');
    const msgEl = document.getElementById('reward-message');

    if (!rewardSection) return;
    if (!state.rewardUnlocked) {
      rewardSection.classList.add('hidden');
      return;
    }

    if (headingEl && config.reward?.heading) headingEl.textContent = config.reward.heading;
    if (msgEl && config.reward?.message) msgEl.textContent = config.reward.message;

    rewardSection.classList.remove('hidden');
    spawnRewardParticles();

    if (chestSvg) {
      if (animateChest) {
        chestSvg.classList.remove('is-open');
        window.setTimeout(() => {
          chestSvg.classList.add('is-open');
          window.AdventureAudio.playChestSound();
        }, 280);
      } else {
        chestSvg.classList.add('is-open');
      }
    }
  }

  function showAlbumSection(autoStart = false) {
    const albumSection = document.getElementById('album-section');
    if (albumSection) {
      albumSection.classList.remove('hidden');
      if (!autoStart) {
        albumSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (autoStart) {
        window.AdventureAlbum.startAutoplay();
      }
    }
  }

  function selectStation(order) {
    state.activeOrder = order;
    window.AdventureProgress.save(state);
    renderAll();

    const stationSection = document.getElementById('station-section');
    if (stationSection) {
      stationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleCodeSuccess(station) {
    if (!state.completedStations.includes(station.id)) {
      state.completedStations.push(station.id);
    }

    if (station.order >= state.unlockedOrder && station.order < stations.length) {
      state.unlockedOrder = station.order + 1;
    }

    const allCompleted = state.completedStations.length >= stations.length;
    const justUnlockedReward = allCompleted && !state.rewardUnlocked;
    if (allCompleted) {
      state.rewardUnlocked = true;
    }

    window.AdventureProgress.save(state);
    renderAll(justUnlockedReward);

    if (justUnlockedReward) {
      window.AdventureAudio.playUnlockCelebration(() => {
        window.AdventureAudio.switchToFinalMusic();
      });
      window.setTimeout(() => {
        const rewardSection = document.getElementById('reward-section');
        if (rewardSection) {
          rewardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        showAlbumSection(true);
      }, 950);
    } else {
      window.AdventureAudio.playUnlockCelebration();
    }
  }

  function renderAll(animateChest = false) {
    updateHeaderAndProgress();
    window.AdventureMap.render(stations, state, selectStation);
    window.AdventureClues.renderTabs(stations, state, selectStation);
    window.AdventureClues.renderStationCard(config, stations, state, {
      onSelectStation: selectStation,
      onCodeSuccess: handleCodeSuccess,
      onGoToReward: () => {
        const rewardSection = document.getElementById('reward-section');
        if (rewardSection) {
          rewardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
    renderRewardSection(animateChest);
  }

  function initResetModal() {
    const resetBtn = document.getElementById('reset-adventure-btn');
    const resetModal = document.getElementById('reset-modal');
    const cancelBtn = document.getElementById('cancel-reset-btn');
    const confirmBtn = document.getElementById('confirm-reset-btn');
    const backdrop = document.querySelector('[data-close-reset]');

    const close = () => resetModal && resetModal.classList.add('hidden');
    const open = () => resetModal && resetModal.classList.remove('hidden');

    if (resetBtn) resetBtn.addEventListener('click', open);
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    if (backdrop) backdrop.addEventListener('click', close);

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        state = window.AdventureProgress.reset(stations.length);
        window.AdventureAudio.switchToAdventureMusic();
        const albumSection = document.getElementById('album-section');
        if (albumSection) albumSection.classList.add('hidden');
        const turnPageReveal = document.getElementById('turn-page-reveal');
        const turnPageBtn = document.getElementById('turn-page-btn');
        if (turnPageReveal) turnPageReveal.classList.add('hidden');
        if (turnPageBtn) turnPageBtn.classList.remove('hidden');
        close();
        renderAll(false);
        window.AdventureIntro.showIntro();
      });
    }
  }

  function init() {
    document.title = config.title;

    const initialTrack = state.rewardUnlocked
      ? config.music.finalYoutubeId
      : config.music.youtubeId;
    window.AdventureAudio.init(initialTrack);
    window.AdventureIntro.init(config, () => {
      state.started = true;
      window.AdventureProgress.save(state);
      window.AdventureAudio.playMusic();
      renderAll(false);
    });

    // Si ya había iniciado la aventura anteriormente, ir directo donde quedó
    if (state.started) {
      window.AdventureIntro.transitionToAdventure(true);
    }

    const backToIntroBtn = document.getElementById('back-to-intro-btn');
    if (backToIntroBtn) {
      backToIntroBtn.addEventListener('click', () => {
        window.AdventureIntro.showIntro();
      });
    }

    const openAlbumBtn = document.getElementById('open-album-btn');
    const turnPageBtn = document.getElementById('turn-page-btn');
    const turnPageReveal = document.getElementById('turn-page-reveal');

    if (openAlbumBtn) openAlbumBtn.addEventListener('click', () => showAlbumSection(false));
    if (turnPageBtn && turnPageReveal) {
      turnPageBtn.addEventListener('click', () => {
        window.AdventureAudio.playEnvelopeSound();
        turnPageReveal.classList.remove('hidden');
        turnPageBtn.classList.add('hidden');
        const locEl = document.getElementById('turn-page-location');
        const loveEl = document.getElementById('turn-page-love');
        if (locEl && config.reward?.turnPageText) {
          locEl.childNodes[0].textContent = `${config.reward.turnPageText.replace('♥', '').trim()} `;
        }
        if (loveEl && config.reward?.turnPageLoveNote) {
          loveEl.textContent = config.reward.turnPageLoveNote;
        }
      });
    }

    document.querySelectorAll('.back-to-reward-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rewardSection = document.getElementById('reward-section');
        if (rewardSection) {
          rewardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    window.AdventureAlbum.init(config);
    initResetModal();
    renderAll(false);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
