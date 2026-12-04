// ==UserScript==
// @name         Twitch Nova
// @namespace    https://github.com/CRZX1337/twitch-nova
// @version      3.1.3
// @description  Moderner Look für twitch.tv: Theme, Player-Chrome und Chat — als Userscript.
// @author       CRZX1337
// @homepageURL  https://github.com/CRZX1337/twitch-nova
// @supportURL   https://github.com/CRZX1337/twitch-nova/issues
// @icon         https://raw.githubusercontent.com/CRZX1337/twitch-nova/main/docs/icon.svg
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/CRZX1337/twitch-nova/main/dist/twitch-nova.user.js
// @downloadURL  https://raw.githubusercontent.com/CRZX1337/twitch-nova/main/dist/twitch-nova.user.js
// ==/UserScript==

(() => {
  // src/styles/tokens.css
  var tokens_default = '/* Design-Tokens. Die Werte werden zur Laufzeit aus der Akzentfarbe abgeleitet\n   (src/core/theme.js) und inline auf <html> gesetzt; die Werte hier sind der\n   Fallback f\xFCr den ersten Frame und f\xFCr den Fall, dass JS-Variablen fehlen. */\nhtml.tnova {\n  --tnova-bg: hsl(258 12% 6%);\n  --tnova-bg-alt: hsl(258 12% 9%);\n  --tnova-surface: hsl(258 10% 12%);\n  --tnova-surface-2: hsl(258 9% 16%);\n  --tnova-elevated: hsl(258 10% 20%);\n  --tnova-hover: rgb(255 255 255 / 0.05);\n  --tnova-text: #f2f1f7;\n  --tnova-muted: hsl(258 6% 68%);\n  --tnova-border: hsl(258 24% 34% / 0.3);\n  --tnova-border-strong: rgb(255 255 255 / 0.14);\n  --tnova-accent: #8b5cf6;\n  --tnova-accent-soft: color-mix(in srgb, var(--tnova-accent) 18%, transparent);\n  --tnova-radius: 14px;\n  --tnova-radius-sm: 9px;\n  --tnova-font: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;\n  --tnova-mono: "JetBrains Mono", ui-monospace, "Cascadia Mono", monospace;\n  --tnova-shadow: 0 24px 60px -30px rgb(0 0 0 / 0.9);\n  --tnova-gap: 12px;\n\n  color-scheme: dark;\n  --color-background-body: var(--tnova-bg) !important;\n  --color-background-base: var(--tnova-bg-alt) !important;\n  --color-background-alt: var(--tnova-surface) !important;\n  --color-background-alt-2: var(--tnova-surface-2) !important;\n  --color-background-chat: var(--tnova-bg) !important;\n  --color-background-chat-alt: var(--tnova-surface) !important;\n  --color-background-hover: var(--tnova-hover) !important;\n  --color-text-base: var(--tnova-text) !important;\n  --color-text-alt: var(--tnova-text) !important;\n  --color-text-alt-2: var(--tnova-muted) !important;\n  --color-border-base: var(--tnova-border) !important;\n}\n';

  // src/styles/base.css
  var base_default = '/* Seiten-Chrome: Nav, Sidebar, Karten, Popover/Men\xFCs, Scrollbars, Fokus. */\n\nhtml.tnova,\nhtml.tnova body {\n  background: var(--tnova-bg) !important;\n  color: var(--tnova-text);\n  font-family: var(--tnova-font);\n  -webkit-font-smoothing: antialiased;\n}\n\n/* ---------- Top-Nav ---------- */\nhtml.tnova nav.top-nav {\n  background: color-mix(in srgb, var(--tnova-bg) 88%, transparent) !important;\n  backdrop-filter: blur(16px) saturate(150%);\n  border-bottom: 1px solid var(--tnova-border);\n}\n\nhtml.tnova .top-nav__menu {\n  background: transparent !important;\n  border: 0 !important;\n}\n\nhtml.tnova [data-a-target="nav-search-box"] input {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 999px !important;\n  color: var(--tnova-text) !important;\n}\nhtml.tnova [data-a-target="nav-search-box"] input:focus {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft) !important;\n  background: var(--tnova-surface-2) !important;\n}\n\n/* ---------- Sidebar ---------- */\nhtml.tnova [data-test-selector="side-nav"] {\n  background: var(--tnova-bg) !important;\n  border-right: 1px solid var(--tnova-border);\n}\n\nhtml.tnova [data-test-selector="side-nav"] a {\n  border-radius: var(--tnova-radius-sm);\n  transition: background 120ms ease, color 120ms ease;\n}\nhtml.tnova [data-test-selector="side-nav"] a:hover {\n  background: var(--tnova-hover) !important;\n  color: var(--tnova-text) !important;\n}\n\n/* ---------- Karten ---------- */\nhtml.tnova .channel-root__info,\nhtml.tnova .channel-info-content,\nhtml.tnova .about-section__panel--content,\nhtml.tnova .community-highlight {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: var(--tnova-radius) !important;\n}\nhtml.tnova .channel-root__info { margin-top: var(--tnova-gap); }\n\n/* ---------- Popover & Men\xFCs (Chat-Einstellungen, Player-Men\xFC, Kontextmen\xFCs) ----------\n   Twitch nutzt daf\xFCr Balloons mit hartem Grau (rgb(50,50,57)) und 6px Radius. */\nhtml.tnova [data-a-target$="-balloon"],\nhtml.tnova [data-a-target^="player-settings"],\nhtml.tnova .chat-settings__popover,\nhtml.tnova .player-settings-menu,\nhtml.tnova [class*="player-menu"],\nhtml.tnova [role="menu"] {\n  background: var(--tnova-elevated) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 12px !important;\n  box-shadow: var(--tnova-shadow) !important;\n  overflow: hidden;\n}\n\nhtml.tnova [data-a-target$="-balloon"] button,\nhtml.tnova [role="menu"] button,\nhtml.tnova [role="menuitem"],\nhtml.tnova [role="menuitemradio"] {\n  border-radius: var(--tnova-radius-sm);\n}\nhtml.tnova [role="menu"] button:hover,\nhtml.tnova [role="menuitem"]:hover,\nhtml.tnova [role="menuitemradio"]:hover,\nhtml.tnova [data-a-target$="-balloon"] button:hover {\n  background: var(--tnova-hover) !important;\n}\nhtml.tnova [role="menuitemradio"][aria-checked="true"],\nhtml.tnova [role="menuitemcheckbox"][aria-checked="true"] {\n  color: var(--tnova-accent) !important;\n}\n\n/* Trennlinien in Balloons */\nhtml.tnova [data-a-target$="-balloon"] hr,\nhtml.tnova .chat-settings__popover hr {\n  border-color: var(--tnova-border);\n}\n\n/* ---------- Scrollbars ---------- */\nhtml.tnova * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--tnova-surface-2) transparent;\n}\nhtml.tnova *::-webkit-scrollbar { width: 10px; height: 10px; }\nhtml.tnova *::-webkit-scrollbar-thumb {\n  background: var(--tnova-surface-2);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: content-box;\n}\nhtml.tnova *::-webkit-scrollbar-track { background: transparent; }\n\n/* ---------- Fokus + Auswahl ---------- */\nhtml.tnova :focus-visible {\n  outline: 2px solid var(--tnova-accent) !important;\n  outline-offset: 2px !important;\n}\nhtml.tnova ::selection {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-text);\n}\n';

  // src/styles/chat.css
  var chat_default = '/* Chat: eigene Karte, ruhige Zeilen, klare Zust\xE4nde. Keine eigenen Features\n   (keine Timestamps, keine Gruppierung) \u2014 nur Form und Farbe. */\n\nhtml.tnova .chat-shell {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: var(--tnova-radius) !important;\n  overflow: hidden;\n  margin-top: var(--tnova-gap);\n  margin-bottom: var(--tnova-gap);\n  height: calc(100% - var(--tnova-gap) * 2) !important;\n  box-sizing: border-box;\n}\n\nhtml.tnova [data-test-selector="chat-room-component-layout"] {\n  background: transparent !important;\n  border: 0 !important;\n}\n\n/* Kopfzeile */\nhtml.tnova .stream-chat-header {\n  border-bottom: 1px solid var(--tnova-border);\n}\nhtml.tnova [data-test-selector="chat-room-header-label"] {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n\n/* Zeilen */\nhtml.tnova .chat-scrollable-area__message-container { padding-left: 8px; padding-right: 8px; }\n\nhtml.tnova [data-a-target="chat-line-message"] {\n  padding: 4px 8px;\n  margin: 0;\n  border-radius: var(--tnova-radius-sm);\n  line-height: 1.5;\n  transition: background 100ms ease;\n}\n\nhtml.tnova [data-a-target="chat-line-message"]:hover {\n  background: var(--tnova-hover);\n}\n\nhtml.tnova .chat-line__username,\nhtml.tnova .chat-author__display-name {\n  font-weight: 600;\n  letter-spacing: 0.005em;\n}\n\nhtml.tnova .chat-badge {\n  height: 16px;\n  width: 16px;\n  border-radius: 3px;\n  vertical-align: middle;\n}\n\nhtml.tnova [data-a-target="chat-line-message-body"] { font-size: 13px; }\n\n/* Mentions */\nhtml.tnova .mention-fragment,\nhtml.tnova [data-a-target="chat-message-mention"] {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-accent);\n  border-radius: 5px;\n  padding: 0 4px;\n  font-weight: 600;\n}\n\n/* Gel\xF6schte Nachrichten */\nhtml.tnova .chat-line__message--deleted-notice,\nhtml.tnova [data-a-target="chat-deleted-message-placeholder"] {\n  color: var(--tnova-muted);\n  font-style: italic;\n  opacity: 0.7;\n}\n\n/* Eingabe */\nhtml.tnova .chat-wysiwyg-input-box {\n  background: var(--tnova-surface-2) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 12px !important;\n  transition: border-color 120ms ease, box-shadow 120ms ease;\n}\n\nhtml.tnova .chat-wysiwyg-input-box:focus-within {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft);\n}\n\nhtml.tnova [data-test-selector="chat-input"] { color: var(--tnova-text) !important; }\n\nhtml.tnova [data-a-target="chat-send-button"] {\n  border-radius: 10px !important;\n  background: var(--tnova-accent) !important;\n  color: #fff !important;\n  font-weight: 600;\n}\nhtml.tnova [data-a-target="chat-send-button"]:hover { filter: brightness(1.08); }\n';

  // src/styles/player.css
  var player_default = '/* Player: eigener Rahmen mit Luft zu Nav/Seitenrand, Control-Bar.\n\n   Wichtig zu Twitchs Player:\n   - .video-player ist absolut positioniert (inset:0) \u2014 Position nie \xFCberschreiben,\n     sonst kollabiert der Player auf H\xF6he 0.\n   - .persistent-player ist absolut + inline `overflow: hidden`. Der 12px-Rahmen\n     (unser padding) wird von den Player-Kindern nicht \xFCberdeckt \u2014 deshalb sitzt\n     der Ambient-Glow als Hintergrund auf diesem Wrapper. Ein box-shadow am\n     Player selbst wird vom overflow beschnitten und ist unsichtbar. */\n\nhtml.tnova .persistent-player {\n  padding: var(--tnova-gap) var(--tnova-gap) calc(var(--tnova-gap) - 4px) var(--tnova-gap) !important;\n  box-sizing: border-box !important;\n}\n\nhtml.tnova .video-player__container {\n  border-radius: var(--tnova-radius) !important;\n  border: 1px solid var(--tnova-border);\n  overflow: hidden;\n  background: #000;\n}\n\nhtml.tnova [data-a-target="video-player"] { background: transparent !important; }\n\n/* Ambient-Glow: Licht aus der Akzentfarbe im Rahmen um den Player.\n   Kein Pixel-Sampling mehr \u2014 Firefox taintet den Canvas bei fremden Streams,\n   Auslesen der Videofarben ist dort nicht m\xF6glich (SecurityError). */\nhtml.tnova.tnova--glow .persistent-player {\n  background:\n    radial-gradient(\n      120% 90% at 50% -8%,\n      color-mix(in srgb, var(--tnova-accent) 42%, transparent) 0%,\n      color-mix(in srgb, var(--tnova-accent) 14%, transparent) 45%,\n      transparent 75%\n    ) !important;\n  border-radius: calc(var(--tnova-radius) + var(--tnova-gap)) !important;\n  transition: background 220ms ease;\n}\n\n/* Vollbild: Twitchs Vollbild geh\xF6rt dem Video. Kein Rahmen, keine Rundung, kein Glow \u2014\n   nur die Control-Bar bleibt gestylt. Klasse kommt aus main.js (fullscreenchange). */\nhtml.tnova.tnova--fullscreen .persistent-player,\nhtml.tnova .persistent-player:fullscreen {\n  padding: 0 !important;\n  background: #000 !important;\n  border-radius: 0 !important;\n  width: 100% !important;\n  max-height: 100vh !important;\n}\n\nhtml.tnova.tnova--fullscreen .video-player__container,\nhtml.tnova .video-player__container:fullscreen {\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml.tnova.tnova--fullscreen .video-player__container video {\n  border-radius: 0 !important;\n}\n\n/* Twitch setzt am Wrapper inline width/max-height \u2014 im Vollbild muss das weg,\n   sonst bleibt ein Rand bzw. die H\xF6he wird beschnitten. */\nhtml.tnova.tnova--fullscreen .persistent-player:fullscreen,\nhtml.tnova .persistent-player:fullscreen,\nhtml.tnova.tnova--fullscreen [data-a-target="video-player"]:fullscreen,\nhtml.tnova .video-player:fullscreen {\n  width: 100% !important;\n  height: 100% !important;\n  max-height: 100vh !important;\n  max-width: 100vw !important;\n}\n\nhtml.tnova.tnova--fullscreen .video-player__container:fullscreen,\nhtml.tnova .video-player__container:fullscreen {\n  width: 100% !important;\n  height: 100% !important;\n}\n\n/* Control-Bar: ruhiger Verlauf, keine harte Kante */\nhtml.tnova [data-a-target="player-controls"] {\n  background: linear-gradient(\n    180deg,\n    rgb(8 8 14 / 0) 0%,\n    rgb(8 8 14 / 0.72) 42%,\n    rgb(8 8 14 / 0.96) 100%\n  ) !important;\n  backdrop-filter: blur(8px);\n  padding: 6px 10px 8px !important;\n  border-top: 0;\n}\n\nhtml.tnova [data-a-target="player-controls"] button {\n  border-radius: 8px;\n  transition: background 120ms ease;\n}\nhtml.tnova [data-a-target="player-controls"] button:hover {\n  background: rgb(255 255 255 / 0.14) !important;\n}\n\n/* Slider im Akzent */\nhtml.tnova .volume-slider__slider-container [data-test-selector="tw-range__fill-value-selector"] {\n  background: var(--tnova-accent) !important;\n}\n';

  // src/styles/settings.css
  var settings_default = '/* Einstellungs-Sektion in Twitchs Chat-Einstellungen. */\n\n.tnova-settings {\n  margin: 0 0 6px;\n  padding: 4px 8px 10px;\n  border-bottom: 1px solid var(--tnova-border);\n  display: grid;\n  gap: 8px;\n  font-family: var(--tnova-font);\n}\n\n.tnova-settings__title {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  text-transform: uppercase;\n  color: var(--tnova-accent);\n}\n\n.tnova-settings__row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  min-height: 24px;\n  padding: 1px 0;\n  font-size: 12px;\n  color: var(--tnova-text);\n  cursor: pointer;\n}\n\n.tnova-settings__row--stack {\n  display: grid;\n  gap: 6px;\n}\n\n.tnova-settings__row span {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.tnova-settings__row b {\n  color: var(--tnova-muted);\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n}\n\n.tnova-settings input[type="color"] {\n  width: 46px;\n  height: 24px;\n  padding: 2px;\n  border: 1px solid var(--tnova-border);\n  border-radius: 7px;\n  background: var(--tnova-surface-2);\n  cursor: pointer;\n}\n\n.tnova-settings input[type="range"] {\n  width: 100%;\n  height: 4px;\n  accent-color: var(--tnova-accent);\n  cursor: pointer;\n}\n\n.tnova-settings input[type="checkbox"] {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--tnova-accent);\n  cursor: pointer;\n}\n';

  // src/core/settings.js
  var STORAGE_KEY = "tnova.settings.v4";
  var DEFAULTS = {
    version: 4,
    accent: "#8b5cf6",
    radius: 14,
    // px, 0..20
    glow: true
    // Ambient-Glow im Rahmen um den Player
  };
  var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function mergeSettings(base, patch) {
    const out = { ...base };
    for (const [k, v] of Object.entries(patch || {})) {
      if (!(k in base)) continue;
      out[k] = isObj(v) && isObj(base[k]) ? mergeSettings(base[k], v) : v;
    }
    return out;
  }
  function loadSettings(storage = globalThis.localStorage) {
    try {
      const raw = storage?.getItem(STORAGE_KEY);
      return raw ? mergeSettings(DEFAULTS, JSON.parse(raw)) : { ...DEFAULTS };
    } catch {
      return { ...DEFAULTS };
    }
  }
  function saveSettings(settings, storage = globalThis.localStorage) {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
    }
    return settings;
  }

  // src/core/theme.js
  function parseHex(hex) {
    const m = String(hex || "").trim().replace(/^#/, "");
    const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
    if (!/^[0-9a-f]{6}$/i.test(full)) return { r: 139, g: 92, b: 246 };
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16)
    };
  }
  function hueSaturation(hex) {
    const { r, g, b } = parseHex(hex);
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = (gn - bn) / d % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    const l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    return { h: Math.round(h), s: Math.round(s * 100) };
  }
  function deriveTheme(hex) {
    const { h, s } = hueSaturation(hex);
    const tint = Math.min(26, Math.max(8, Math.round(s * 0.28)));
    return {
      hue: h,
      bg: `hsl(${h} ${tint}% 6%)`,
      bgAlt: `hsl(${h} ${tint}% 9%)`,
      surface: `hsl(${h} ${Math.round(tint * 0.8)}% 12%)`,
      surface2: `hsl(${h} ${Math.round(tint * 0.75)}% 16%)`,
      elevated: `hsl(${h} ${Math.round(tint * 0.8)}% 20%)`,
      border: `hsl(${h} ${Math.min(60, tint * 2)}% 34% / 0.3)`,
      muted: `hsl(${h} ${Math.round(tint * 0.5)}% 68%)`,
      accentSoft: `hsl(${h} 70% 60% / 0.18)`
    };
  }

  // src/core/dom.js
  function throttle(fn, ms) {
    let last = -Infinity;
    let timer = null;
    let lastArgs;
    return (...args) => {
      lastArgs = args;
      const now = Date.now();
      if (now - last >= ms) {
        last = now;
        fn(...args);
      } else if (!timer) {
        timer = setTimeout(() => {
          timer = null;
          last = Date.now();
          fn(...lastArgs);
        }, ms - (now - last));
      }
    };
  }

  // src/core/router.js
  var CHANNEL = /^\/[A-Za-z0-9_]{3,25}\/?$/;
  function routeFromPath(pathname = location.pathname) {
    const p = pathname || "/";
    if (/^\/(directory|search)(\/|$)/.test(p)) return "directory";
    if (/^\/videos\/\d+/.test(p)) return "vod";
    if (/^\/[A-Za-z0-9_]{3,25}\/clip\//.test(p)) return "clip";
    if (CHANNEL.test(p)) return "channel";
    return "other";
  }

  // src/features/settingsSection.js
  var BALLOON = '[data-a-target="chat-settings-balloon"]';
  var MARK = "data-tnova-settings";
  function mountSettingsSection(state2, { onSettings }) {
    const balloon = document.querySelector(BALLOON);
    if (!balloon) return false;
    if (balloon.querySelector(`[${MARK}]`)) return true;
    const popover = balloon.querySelector(".chat-settings__popover") ?? balloon;
    const list = popover.querySelector(".scrollable-area") ?? popover;
    const box = document.createElement("div");
    box.setAttribute(MARK, "");
    box.className = "tnova-settings";
    box.innerHTML = `
    <div class="tnova-settings__title">Twitch Nova</div>

    <label class="tnova-settings__row">
      <span>Akzent</span>
      <input type="color" data-key="accent" aria-label="Akzentfarbe">
    </label>

    <label class="tnova-settings__row tnova-settings__row--stack">
      <span>Radius <b data-out="radius">14 px</b></span>
      <input type="range" min="0" max="20" step="1" data-key="radius" aria-label="Eckenradius">
    </label>

    <label class="tnova-settings__row">
      <span>Ambient-Glow</span>
      <input type="checkbox" data-key="glow" aria-label="Ambient-Glow">
    </label>`;
    for (const type of ["click", "pointerdown", "mousedown", "keydown", "input", "change"]) {
      box.addEventListener(type, (e) => e.stopPropagation());
    }
    const sync = () => {
      box.querySelector('[data-key="accent"]').value = state2.settings.accent;
      box.querySelector('[data-key="radius"]').value = String(state2.settings.radius);
      box.querySelector('[data-key="glow"]').checked = !!state2.settings.glow;
      box.querySelector('[data-out="radius"]').textContent = `${state2.settings.radius} px`;
    };
    const write = (key, value) => {
      onSettings({ ...state2.settings, [key]: value });
      sync();
    };
    box.addEventListener("input", (e) => {
      const key = e.target.dataset?.key;
      if (key === "radius") write("radius", Number(e.target.value));
    });
    box.addEventListener("change", (e) => {
      const key = e.target.dataset?.key;
      if (!key) return;
      const el = e.target;
      write(key, el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value);
    });
    list.prepend(box);
    sync();
    return true;
  }
  function openChatSettings() {
    if (document.querySelector(BALLOON)) return true;
    const cog = document.querySelector('[data-a-target="chat-settings"]');
    if (!cog) return false;
    cog.click();
    return true;
  }

  // src/main.js
  var VERSION = true ? "3.1.3" : "dev";
  var STYLE_ID = "tnova-style";
  var HTML = document.documentElement;
  function injectStyle() {
    if (!HTML || document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [tokens_default, base_default, chat_default, player_default, settings_default, "html.tnova{--tnova-ready:1}"].join("\n");
    HTML.appendChild(style);
  }
  function applySettings(s) {
    const t = deriveTheme(s.accent);
    HTML.classList.add("tnova");
    HTML.classList.toggle("tnova--glow", !!s.glow);
    HTML.style.setProperty("--tnova-bg", t.bg);
    HTML.style.setProperty("--tnova-bg-alt", t.bgAlt);
    HTML.style.setProperty("--tnova-surface", t.surface);
    HTML.style.setProperty("--tnova-surface-2", t.surface2);
    HTML.style.setProperty("--tnova-elevated", t.elevated);
    HTML.style.setProperty("--tnova-border", t.border);
    HTML.style.setProperty("--tnova-muted", t.muted);
    HTML.style.setProperty("--tnova-accent", s.accent);
    HTML.style.setProperty("--tnova-accent-soft", t.accentSoft);
    HTML.style.setProperty("--tnova-radius", `${s.radius}px`);
    HTML.dataset.tnovaHue = String(t.hue);
  }
  var state = {
    settings: loadSettings(),
    route: routeFromPath()
  };
  injectStyle();
  applySettings(state.settings);
  function scan() {
    mountSettingsSection(state, {
      onSettings: (next) => {
        state.settings = saveSettings(next);
        applySettings(state.settings);
      }
    });
    const route = routeFromPath();
    if (route !== state.route) {
      state.route = route;
      HTML.dataset.tnovaRoute = route;
    }
  }
  var throttledScan = throttle(scan, 300);
  function syncFullscreen() {
    const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    HTML.classList.toggle("tnova--fullscreen", fs);
  }
  document.addEventListener("fullscreenchange", syncFullscreen);
  document.addEventListener("webkitfullscreenchange", syncFullscreen);
  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyT") {
      e.preventDefault();
      openChatSettings();
    }
  });
  function diag() {
    const player = document.querySelector('[data-a-target="video-player"]');
    const container = document.querySelector(".video-player__container");
    const chat = document.querySelector(".chat-shell");
    const balloon = document.querySelector('[data-a-target="chat-settings-balloon"]');
    const t = deriveTheme(state.settings.accent);
    const out = {
      version: VERSION,
      route: routeFromPath(),
      styleInjected: !!document.getElementById(STYLE_ID),
      classes: [...HTML.classList].filter((c) => c.startsWith("tnova")),
      settings: state.settings,
      derived: t,
      vars: {
        bg: getComputedStyle(HTML).getPropertyValue("--tnova-bg").trim(),
        surface: getComputedStyle(HTML).getPropertyValue("--tnova-surface").trim(),
        border: getComputedStyle(HTML).getPropertyValue("--tnova-border").trim(),
        accent: getComputedStyle(HTML).getPropertyValue("--tnova-accent").trim(),
        radius: getComputedStyle(HTML).getPropertyValue("--tnova-radius").trim()
      },
      colorScheme: getComputedStyle(HTML).colorScheme,
      player: player ? {
        width: Math.round(player.getBoundingClientRect().width),
        height: Math.round(player.getBoundingClientRect().height),
        radius: container ? getComputedStyle(container).borderRadius : null,
        padding: getComputedStyle(player.closest(".persistent-player")).padding
      } : null,
      chat: chat ? { radius: getComputedStyle(chat).borderRadius, bg: getComputedStyle(chat).backgroundColor } : null,
      fullscreen: HTML.classList.contains("tnova--fullscreen"),
      chatSettingsOpen: !!balloon,
      sectionMounted: !!document.querySelector("[data-tnova-settings]")
    };
    console.table({
      version: out.version,
      hue: out.derived.hue,
      bg: out.vars.bg,
      accent: out.vars.accent,
      radius: out.vars.radius,
      glow: out.settings.glow,
      playerH: out.player?.height ?? 0,
      sectionMounted: out.sectionMounted
    });
    return out;
  }
  function boot() {
    HTML.dataset.tnovaRoute = state.route;
    syncFullscreen();
    scan();
    new MutationObserver(throttledScan).observe(document.body, { childList: true, subtree: true });
    window.__tnova = { state, scan, diag, version: VERSION };
    console.info(`[Twitch Nova] ${VERSION} aktiv \xB7 ${state.route} \xB7 Selbsttest: __tnova.diag()`);
  }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
})();
