/**
 * ============================================================================
 * PROGRESO Y PERSISTENCIA (localStorage)
 * ============================================================================
 * Guarda y recupera el avance de la aventura sin cookies ni servidores.
 */

window.AdventureProgress = (() => {
  const STORAGE_KEY = 'mapa_nuestros_recuerdos_v1';

  const getDefaultState = (totalStations) => ({
    started: false,
    completedStations: [],
    unlockedOrder: 1,
    activeOrder: 1,
    rewardUnlocked: totalStations === 0,
    letterOpened: false
  });

  function load(totalStations) {
    const defaults = getDefaultState(totalStations);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        ...parsed,
        completedStations: Array.isArray(parsed.completedStations)
          ? parsed.completedStations
          : []
      };
    } catch (e) {
      return defaults;
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Si localStorage está restringido (modo privado estricto), la app sigue funcionando en memoria
    }
  }

  function reset(totalStations) {
    const fresh = getDefaultState(totalStations);
    save(fresh);
    return fresh;
  }

  return { load, save, reset };
})();
