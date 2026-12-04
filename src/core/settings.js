// Einstellungen: Defaults, toleranter Merge, Persistenz in localStorage.
export const STORAGE_KEY = 'tnova.settings.v3';

export const DEFAULTS = {
  version: 3,
  theme: 'aurora', // 'aurora' | 'midnight' | 'mono'
  accent: '#8b5cf6',
  radius: 14, // px, 0..20
  glow: true, // Ambient-Glow aus der Akzentfarbe
};

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

export function mergeSettings(base, patch) {
  const out = { ...base };
  for (const [k, v] of Object.entries(patch || {})) {
    if (!(k in base)) continue; // unbekannte Keys verwerfen
    out[k] = isObj(v) && isObj(base[k]) ? mergeSettings(base[k], v) : v;
  }
  return out;
}

export function loadSettings(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    return raw ? mergeSettings(DEFAULTS, JSON.parse(raw)) : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* Quota oder Privatmodus — dann eben ohne Persistenz */
  }
  return settings;
}
