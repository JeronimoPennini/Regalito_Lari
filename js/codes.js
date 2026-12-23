/**
 * ============================================================================
 * VALIDACIÓN DE FECHAS Y CÓDIGOS
 * ============================================================================
 * Valida la fecha ingresada (DD/MM/AAAA) aceptando también guiones, puntos
 * o dígitos sin separadores, y ceros opcionales (ej. 1/8/2023 -> 01/08/2023),
 * sin exponer nunca la respuesta correcta en la interfaz ni en los errores.
 */

window.AdventureCodes = (() => {
  function normalizeDate(input) {
    const raw = String(input ?? '').trim();
    if (!raw) return '';

    // Si tiene separadores (/ - .)
    const sepMatch = raw.match(/^(\d{1,2})\s*[/\-.]\s*(\d{1,2})\s*[/\-.]\s*(\d{2,4})$/);
    if (sepMatch) {
      const dd = sepMatch[1].padStart(2, '0');
      const mm = sepMatch[2].padStart(2, '0');
      const yyyy = sepMatch[3].length === 2 ? `20${sepMatch[3]}` : sepMatch[3];
      return `${dd}/${mm}/${yyyy}`;
    }

    // Si ingresó 8 dígitos seguidos (DDMMAAAA)
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 8) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
    }

    return raw;
  }

  function validate(station, userInput) {
    if (!station) return false;
    const expected = normalizeDate(station.code);
    const actual = normalizeDate(userInput);
    if (!actual || !expected) return false;
    return actual === expected;
  }

  function getRandomErrorMessage(config) {
    const list = Array.isArray(config.errorMessages) && config.errorMessages.length > 0
      ? config.errorMessages
      : ['Esa fecha todavía no abre este recuerdo. Volvé a intentarlo.'];
    const idx = Math.floor(Math.random() * list.length);
    return list[idx];
  }

  return { validate, getRandomErrorMessage };
})();
