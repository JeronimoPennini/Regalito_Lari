/**
 * ============================================================================
 * MÚSICA DE AMBIENTE (YOUTUBE IFRAME API / AUDIO LOCAL) Y EFECTOS SONOROS
 * ============================================================================
 * Solo se activa tras interacción del usuario (cumple políticas móviles iOS/Android).
 * Incluye sonidos suaves generados con Web Audio API para apertura de sobre,
 * desbloqueo de estación y apertura del cofre.
 */

window.AdventureAudio = (() => {
  let audioEl = null;
  let toggleBtn = null;
  let muteBtn = null;
  let isPlaying = false;
  let isMuted = false;
  let audioCtx = null;

  let ytPlayer = null;
  let ytReady = false;
  let pendingPlay = false;
  let currentVideoId = null;
  let userPaused = false;

  let sfxPlayer = null;
  let sfxReady = false;
  let sfxTimer = null;

  function getContext() {
    if (isMuted) return null;
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    if (!window.ADVENTURE_CONFIG.music.enableSoundEffects || isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playUnlockSound() {
    playTone(523.25, 0.25, 'triangle', 0.07, 0);
    playTone(659.25, 0.28, 'triangle', 0.07, 0.11);
    playTone(783.99, 0.45, 'sine', 0.08, 0.22);
  }

  function playChestSound() {
    playTone(392.0, 0.35, 'triangle', 0.07, 0);
    playTone(493.88, 0.35, 'triangle', 0.07, 0.12);
    playTone(587.33, 0.4, 'triangle', 0.07, 0.24);
    playTone(783.99, 0.7, 'sine', 0.09, 0.38);
  }

  function playEnvelopeSound() {
    playTone(440, 0.22, 'sine', 0.05, 0);
    playTone(554.37, 0.35, 'sine', 0.05, 0.1);
  }

  function updateUI() {
    if (!toggleBtn) return;
    const offIcon = toggleBtn.querySelector('.icon-music-off');
    const onIcon = toggleBtn.querySelector('.icon-music-on');

    toggleBtn.classList.toggle('is-playing', isPlaying && !isMuted);
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    if (offIcon && onIcon) {
      offIcon.classList.toggle('hidden', isPlaying);
      onIcon.classList.toggle('hidden', !isPlaying);
    }

    if (muteBtn) {
      muteBtn.classList.toggle('hidden', !isPlaying);
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      const unmutedIcon = muteBtn.querySelector('.icon-unmuted');
      const mutedIcon = muteBtn.querySelector('.icon-muted');
      if (unmutedIcon && mutedIcon) {
        unmutedIcon.classList.toggle('hidden', isMuted);
        mutedIcon.classList.toggle('hidden', !isMuted);
      }
    }
  }

  function setupSfxPlayer(unlockVideoId) {
    if (!unlockVideoId || !window.YT || !window.YT.Player || sfxPlayer) return;
    sfxPlayer = new window.YT.Player('yt-sfx-host', {
      videoId: unlockVideoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: () => {
          sfxReady = true;
          sfxPlayer.setVolume(75);
        }
      }
    });
  }

  function initYouTube(videoId) {
    if (!videoId) return;

    const setupPlayer = () => {
      if (!window.YT || !window.YT.Player) return;
      const unlockId = window.ADVENTURE_CONFIG.music.unlockYoutubeId;
      if (unlockId) setupSfxPlayer(unlockId);
      if (ytPlayer) return;
      ytPlayer = new window.YT.Player('yt-player-host', {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: () => {
            ytReady = true;
            const vol = window.ADVENTURE_CONFIG.music.volume ?? 45;
            const ytVol = vol <= 1 ? Math.round(vol * 100) : vol;
            ytPlayer.setVolume(ytVol);
            if (isMuted) ytPlayer.mute();
            if (pendingPlay) {
              pendingPlay = false;
              ytPlayer.playVideo();
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              isPlaying = true;
              updateUI();
            } else if (event.data === window.YT.PlayerState.ENDED) {
              if (!userPaused && ytPlayer) {
                ytPlayer.playVideo();
              } else {
                isPlaying = false;
                updateUI();
              }
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              isPlaying = false;
              updateUI();
            }
          }
        }
      });
    };

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      setupPlayer();
    };

    if (window.YT && window.YT.Player) {
      setupPlayer();
    } else if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  }

  function playMusic() {
    const musicCfg = window.ADVENTURE_CONFIG.music;
    if (!musicCfg.enabled) return;
    userPaused = false;

    if (currentVideoId || musicCfg.youtubeId) {
      if (ytReady && ytPlayer) {
        ytPlayer.playVideo();
        isPlaying = true;
        updateUI();
      } else {
        pendingPlay = true;
      }
      return;
    }

    if (!audioEl) return;
    if (!audioEl.getAttribute('src')) {
      audioEl.src = musicCfg.src;
    }
    const vol = musicCfg.volume ?? 0.35;
    audioEl.volume = vol > 1 ? Math.min(1, vol / 100) : vol;
    audioEl.muted = isMuted;

    audioEl
      .play()
      .then(() => {
        isPlaying = true;
        updateUI();
      })
      .catch(() => {
        isPlaying = false;
        playEnvelopeSound();
        updateUI();
      });
  }

  function pauseMusic() {
    const musicCfg = window.ADVENTURE_CONFIG.music;
    userPaused = true;
    if ((currentVideoId || musicCfg.youtubeId) && ytReady && ytPlayer) {
      ytPlayer.pauseVideo();
      isPlaying = false;
      updateUI();
      return;
    }
    if (audioEl) {
      audioEl.pause();
    }
    isPlaying = false;
    updateUI();
  }

  function switchTrack(videoId) {
    const musicCfg = window.ADVENTURE_CONFIG.music;
    if (!musicCfg.enabled || !videoId || videoId === currentVideoId) return;
    currentVideoId = videoId;

    if (ytReady && ytPlayer) {
      if (userPaused) {
        ytPlayer.cueVideoById(videoId);
      } else {
        ytPlayer.loadVideoById(videoId);
        isPlaying = true;
        updateUI();
      }
    } else {
      pendingPlay = !userPaused;
      initYouTube(videoId);
    }
  }

  function playUnlockCelebration(onDone) {
    const musicCfg = window.ADVENTURE_CONFIG.music;
    const duration = musicCfg.unlockClipDurationMs || 5500;

    if (!musicCfg.enabled || isMuted || !sfxReady || !sfxPlayer) {
      playUnlockSound();
      if (typeof onDone === 'function') onDone();
      return;
    }

    if (sfxTimer) {
      window.clearTimeout(sfxTimer);
      sfxTimer = null;
    }

    const wasPlayingBg = isPlaying && !userPaused;
    if (wasPlayingBg && ytReady && ytPlayer) {
      ytPlayer.pauseVideo();
    }

    sfxPlayer.unMute();
    sfxPlayer.setVolume(75);
    sfxPlayer.seekTo(0, true);
    sfxPlayer.playVideo();

    sfxTimer = window.setTimeout(() => {
      sfxTimer = null;
      if (sfxReady && sfxPlayer) {
        sfxPlayer.pauseVideo();
      }
      if (typeof onDone === 'function') {
        onDone();
      } else if (wasPlayingBg && !userPaused && ytReady && ytPlayer) {
        ytPlayer.playVideo();
      }
    }, duration);
  }

  function switchToFinalMusic() {
    const finalId = window.ADVENTURE_CONFIG.music.finalYoutubeId;
    if (finalId) switchTrack(finalId);
  }

  function switchToAdventureMusic() {
    const baseId = window.ADVENTURE_CONFIG.music.youtubeId;
    if (baseId) switchTrack(baseId);
  }

  function toggleMusic() {
    if (!window.ADVENTURE_CONFIG.music.enabled) return;
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (ytReady && ytPlayer) {
      if (isMuted) ytPlayer.mute();
      else ytPlayer.unMute();
    }
    if (audioEl) {
      audioEl.muted = isMuted;
    }
    updateUI();
  }

  function init(initialVideoId = null) {
    audioEl = document.getElementById('bg-music');
    toggleBtn = document.getElementById('audio-toggle-btn');
    muteBtn = document.getElementById('mute-toggle-btn');

    const musicCfg = window.ADVENTURE_CONFIG.music;
    if (!musicCfg.enabled && toggleBtn) {
      toggleBtn.classList.add('hidden');
      return;
    }

    currentVideoId = initialVideoId || musicCfg.youtubeId || null;
    if (currentVideoId) {
      initYouTube(currentVideoId);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleMusic);
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', toggleMute);
    }
    updateUI();
  }

  return {
    init,
    playMusic,
    pauseMusic,
    switchToFinalMusic,
    switchToAdventureMusic,
    playUnlockCelebration,
    playUnlockSound,
    playChestSound,
    playEnvelopeSound
  };
})();
