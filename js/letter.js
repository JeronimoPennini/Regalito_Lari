/**
 * ============================================================================
 * CARTA DE AMOR INTERACTIVA
 * ============================================================================
 * Simula un sobre sellado con cera que al abrirse revela una carta en papel
 * antiguo con aparición progresiva de párrafos y firma personalizable.
 */

window.AdventureLetter = (() => {
  let isOpened = false;

  function renderContent(config) {
    const dateEl = document.getElementById('letter-date');
    const greetingEl = document.getElementById('letter-greeting');
    const bodyEl = document.getElementById('letter-body');
    const signatureEl = document.getElementById('letter-signature');

    if (dateEl) dateEl.textContent = config.letter.date || '';
    if (greetingEl) greetingEl.textContent = config.letter.greeting || '';

    if (bodyEl) {
      bodyEl.innerHTML = '';
      (config.letter.paragraphs || []).forEach((text) => {
        const p = document.createElement('p');
        p.className = 'letter-paragraph';
        p.textContent = text;
        bodyEl.appendChild(p);
      });
    }

    if (signatureEl) {
      const sig = config.letter.signature || config.senderName || '';
      signatureEl.innerHTML = sig.replace(/\n/g, '<br />');
    }
  }

  function revealLetterText(immediate = false) {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const letterPaper = document.getElementById('letter-paper');
    if (!envelopeWrapper || !letterPaper) return;

    envelopeWrapper.classList.add('hidden');
    letterPaper.classList.remove('hidden');

    const paragraphs = letterPaper.querySelectorAll('.letter-paragraph');
    const signature = document.getElementById('letter-signature');

    if (immediate) {
      paragraphs.forEach((p) => p.classList.add('is-visible'));
      if (signature) signature.classList.add('is-visible');
      return;
    }

    paragraphs.forEach((p, index) => {
      window.setTimeout(() => {
        p.classList.add('is-visible');
      }, 250 + index * 520);
    });

    if (signature) {
      window.setTimeout(() => {
        signature.classList.add('is-visible');
      }, 350 + paragraphs.length * 520);
    }
  }

  function openEnvelope(onOpened) {
    if (isOpened) return;
    isOpened = true;

    const envelope = document.getElementById('envelope-graphic');
    if (!envelope) return;

    window.AdventureAudio.playEnvelopeSound();
    envelope.classList.add('is-opening');

    window.setTimeout(() => {
      revealLetterText(false);
      if (typeof onOpened === 'function') onOpened();
    }, 780);
  }

  function reset() {
    isOpened = false;
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope-graphic');
    const letterPaper = document.getElementById('letter-paper');
    if (envelopeWrapper) envelopeWrapper.classList.remove('hidden');
    if (envelope) envelope.classList.remove('is-opening');
    if (letterPaper) letterPaper.classList.add('hidden');
  }

  function init(config, alreadyOpened, onOpened, onGoToAlbum) {
    renderContent(config);

    if (alreadyOpened) {
      isOpened = true;
      revealLetterText(true);
    }

    const envelope = document.getElementById('envelope-graphic');
    if (envelope) {
      const handleOpen = () => openEnvelope(onOpened);
      envelope.addEventListener('click', handleOpen);
      envelope.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      });
    }

    const toAlbumBtn = document.getElementById('letter-to-album-btn');
    if (toAlbumBtn && typeof onGoToAlbum === 'function') {
      toAlbumBtn.addEventListener('click', onGoToAlbum);
    }
  }

  return { init, reset };
})();
