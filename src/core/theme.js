// Theme aus der Akzentfarbe ableiten: Flächen werden mit dem Farbton des Akzents
// getönt, damit Palette und Akzent zusammenpassen. Reine Funktion, kein DOM.

/** '#8b5cf6' | '#8B5CF6' | '8b5cf6' -> {r,g,b} */
export function parseHex(hex) {
  const m = String(hex || '').trim().replace(/^#/, '');
  const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
  if (!/^[0-9a-f]{6}$/i.test(full)) return { r: 139, g: 92, b: 246 }; // Fallback: Twitch-Lila
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/** Farbton + Sättigung (0..360 / 0..100) aus Hex. */
export function hueSaturation(hex) {
  const { r, g, b } = parseHex(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { h: Math.round(h), s: Math.round(s * 100) };
}

/**
 * Erzeugt die Flächen-Palette für eine Akzentfarbe.
 * Beim Grau-Akzent (s = 0) bleiben die Flächen neutral.
 */
export function deriveTheme(hex) {
  const { h, s } = hueSaturation(hex);
  const tint = Math.min(26, Math.max(8, Math.round(s * 0.28))); // 8..26 % Sättigung
  return {
    hue: h,
    bg: `hsl(${h} ${tint}% 6%)`,
    bgAlt: `hsl(${h} ${tint}% 9%)`,
    surface: `hsl(${h} ${Math.round(tint * 0.8)}% 12%)`,
    surface2: `hsl(${h} ${Math.round(tint * 0.75)}% 16%)`,
    elevated: `hsl(${h} ${Math.round(tint * 0.8)}% 20%)`,
    border: `hsl(${h} ${Math.min(60, tint * 2)}% 34% / 0.3)`,
    muted: `hsl(${h} ${Math.round(tint * 0.5)}% 68%)`,
    accentSoft: `hsl(${h} 70% 60% / 0.18)`,
  };
}
