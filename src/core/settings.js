// Einstellungen: Defaults, toleranter Merge, Persistenz in localStorage.
export const STORAGE_KEY = 'tnova.settings.v1';

export const DEFAULTS = {
  version: 1,
  enabled: true,
  theme: 'aurora', // 'aurora' | 'midnight' | 'mono'
  accent: '#7c5cff',
  radius: 12, // px, 0..20
  chat: {
    timestamps: true,
    grouping: true,
    compact: false,
  },
  player: {
    glow: true,
    speedControls: true,
    pipButton: true,
    rounded: true,
  },
  layout: {
    compactNav: true,
    sidebarHover: true,
  },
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
