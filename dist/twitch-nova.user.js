// ==UserScript==
// @name         Twitch Nova
// @namespace    https://github.com/CRZX1337/twitch-nova
// @version      2.1.0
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
  var tokens_default = '/* Design-Tokens. Paletten setzen dieselben Variablen; Umschalten = Klassenwechsel. */\nhtml.tnova {\n  --tnova-bg: #0c0b13;\n  --tnova-bg-alt: #121019;\n  --tnova-surface: #16141f;\n  --tnova-surface-2: #1d1a29;\n  --tnova-elevated: #241f33;\n  --tnova-hover: rgb(255 255 255 / 0.05);\n  --tnova-text: #f1f0f7;\n  --tnova-muted: #aaa8bf;\n  --tnova-border: rgb(255 255 255 / 0.07);\n  --tnova-border-strong: rgb(255 255 255 / 0.12);\n  --tnova-accent: #8b5cf6;\n  --tnova-accent-soft: color-mix(in srgb, var(--tnova-accent) 18%, transparent);\n  --tnova-radius: 14px;\n  --tnova-radius-sm: 9px;\n  --tnova-font: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;\n  --tnova-mono: "JetBrains Mono", ui-monospace, "Cascadia Mono", monospace;\n  --tnova-shadow: 0 24px 60px -30px rgb(0 0 0 / 0.9);\n  --tnova-gap: 12px;\n}\n\nhtml.tnova.tnova--theme-midnight {\n  --tnova-bg: #06070c;\n  --tnova-bg-alt: #0b0d15;\n  --tnova-surface: #10131d;\n  --tnova-surface-2: #161a27;\n  --tnova-elevated: #1c2131;\n  --tnova-text: #e9ecf5;\n  --tnova-muted: #8a93a8;\n}\n\nhtml.tnova.tnova--theme-mono {\n  --tnova-bg: #0b0b0b;\n  --tnova-bg-alt: #101010;\n  --tnova-surface: #151515;\n  --tnova-surface-2: #1b1b1b;\n  --tnova-elevated: #222;\n  --tnova-text: #f2f2f2;\n  --tnova-muted: #9a9a9a;\n}\n\n/* Twitch-Tokens: nur Fl\xE4chen, Text und Rahmen \u2014 NICHT die globalen Radien,\n   sonst werden alle Twitch-Buttons und Inputs uniform gequetscht. */\nhtml.tnova {\n  color-scheme: dark;\n  --color-background-body: var(--tnova-bg) !important;\n  --color-background-base: var(--tnova-bg-alt) !important;\n  --color-background-alt: var(--tnova-surface) !important;\n  --color-background-alt-2: var(--tnova-surface-2) !important;\n  --color-background-chat: var(--tnova-bg) !important;\n  --color-background-chat-alt: var(--tnova-surface) !important;\n  --color-background-hover: var(--tnova-hover) !important;\n  --color-text-base: var(--tnova-text) !important;\n  --color-text-alt: var(--tnova-text) !important;\n  --color-text-alt-2: var(--tnova-muted) !important;\n  --color-border-base: var(--tnova-border) !important;\n}\n';

  // src/styles/base.css
  var base_default = '/* Seiten-Chrome: Nav, Sidebar, Karten, Scrollbars, Fokus. */\n\nhtml.tnova,\nhtml.tnova body {\n  background: var(--tnova-bg) !important;\n  color: var(--tnova-text);\n  font-family: var(--tnova-font);\n  -webkit-font-smoothing: antialiased;\n}\n\n/* ---------- Top-Nav ---------- */\nhtml.tnova nav.top-nav {\n  background: color-mix(in srgb, var(--tnova-bg) 88%, transparent) !important;\n  backdrop-filter: blur(16px) saturate(150%);\n  border-bottom: 1px solid var(--tnova-border);\n}\n\nhtml.tnova .top-nav__menu {\n  background: transparent !important;\n  border: 0 !important;\n}\n\n/* Suchfeld: ruhiger Pill statt harter Kasten */\nhtml.tnova [data-a-target="nav-search-box"] input {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 999px !important;\n  color: var(--tnova-text) !important;\n}\nhtml.tnova [data-a-target="nav-search-box"] input:focus {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft) !important;\n  background: var(--tnova-surface-2) !important;\n}\n\n/* ---------- Sidebar ---------- */\nhtml.tnova [data-test-selector="side-nav"] {\n  background: var(--tnova-bg) !important;\n  border-right: 1px solid var(--tnova-border);\n}\n\nhtml.tnova [data-test-selector="side-nav"] a {\n  border-radius: var(--tnova-radius-sm);\n  transition: background 120ms ease, color 120ms ease;\n}\n\nhtml.tnova [data-test-selector="side-nav"] a:hover {\n  background: var(--tnova-hover) !important;\n  color: var(--tnova-text) !important;\n}\n\n/* ---------- Karten auf der Kanalseite ---------- */\nhtml.tnova .channel-root__info,\nhtml.tnova .channel-info-content,\nhtml.tnova .about-section__panel--content,\nhtml.tnova .community-highlight {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: var(--tnova-radius) !important;\n}\n\nhtml.tnova .channel-root__info { margin-top: var(--tnova-gap); }\n\n/* ---------- Scrollbars ---------- */\nhtml.tnova * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--tnova-surface-2) transparent;\n}\nhtml.tnova *::-webkit-scrollbar { width: 10px; height: 10px; }\nhtml.tnova *::-webkit-scrollbar-thumb {\n  background: var(--tnova-surface-2);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: content-box;\n}\nhtml.tnova *::-webkit-scrollbar-track { background: transparent; }\n\n/* ---------- Fokus + Auswahl ---------- */\nhtml.tnova :focus-visible {\n  outline: 2px solid var(--tnova-accent) !important;\n  outline-offset: 2px !important;\n}\n\nhtml.tnova ::selection {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-text);\n}\n';

  // src/styles/chat.css
  var chat_default = '/* Chat: eigene Karte, ruhige Zeilen, klare Zust\xE4nde. Keine eigenen Features\n   (keine Timestamps, keine Gruppierung) \u2014 nur Form und Farbe. */\n\nhtml.tnova .chat-shell {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: var(--tnova-radius) !important;\n  overflow: hidden;\n  margin-top: var(--tnova-gap);\n  margin-bottom: var(--tnova-gap);\n  height: calc(100% - var(--tnova-gap) * 2) !important;\n  box-sizing: border-box;\n}\n\nhtml.tnova [data-test-selector="chat-room-component-layout"] {\n  background: transparent !important;\n  border: 0 !important;\n}\n\n/* Kopfzeile */\nhtml.tnova .stream-chat-header {\n  border-bottom: 1px solid var(--tnova-border);\n}\nhtml.tnova [data-test-selector="chat-room-header-label"] {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n\n/* Zeilen */\nhtml.tnova .chat-scrollable-area__message-container { padding-left: 8px; padding-right: 8px; }\n\nhtml.tnova [data-a-target="chat-line-message"] {\n  padding: 4px 8px;\n  margin: 0;\n  border-radius: var(--tnova-radius-sm);\n  line-height: 1.5;\n  transition: background 100ms ease;\n}\n\nhtml.tnova [data-a-target="chat-line-message"]:hover {\n  background: var(--tnova-hover);\n}\n\nhtml.tnova .chat-line__username,\nhtml.tnova .chat-author__display-name {\n  font-weight: 600;\n  letter-spacing: 0.005em;\n}\n\nhtml.tnova .chat-badge {\n  height: 16px;\n  width: 16px;\n  border-radius: 3px;\n  vertical-align: middle;\n}\n\nhtml.tnova [data-a-target="chat-line-message-body"] { font-size: 13px; }\n\n/* Mentions */\nhtml.tnova .mention-fragment,\nhtml.tnova [data-a-target="chat-message-mention"] {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-accent);\n  border-radius: 5px;\n  padding: 0 4px;\n  font-weight: 600;\n}\n\n/* Gel\xF6schte Nachrichten */\nhtml.tnova .chat-line__message--deleted-notice,\nhtml.tnova [data-a-target="chat-deleted-message-placeholder"] {\n  color: var(--tnova-muted);\n  font-style: italic;\n  opacity: 0.7;\n}\n\n/* Eingabe */\nhtml.tnova .chat-wysiwyg-input-box {\n  background: var(--tnova-surface-2) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 12px !important;\n  transition: border-color 120ms ease, box-shadow 120ms ease;\n}\n\nhtml.tnova .chat-wysiwyg-input-box:focus-within {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft);\n}\n\nhtml.tnova [data-test-selector="chat-input"] { color: var(--tnova-text) !important; }\n\nhtml.tnova [data-a-target="chat-send-button"] {\n  border-radius: 10px !important;\n  background: var(--tnova-accent) !important;\n  color: #fff !important;\n  font-weight: 600;\n}\nhtml.tnova [data-a-target="chat-send-button"]:hover { filter: brightness(1.08); }\n';

  // src/styles/player.css
  var player_default = '/* Player: eigener Rahmen mit Luft zu Nav/Seitenrand, Control-Bar.\n\n   Wichtig zu Twitchs Player:\n   - .video-player ist absolut positioniert (inset:0) \u2014 Position nie \xFCberschreiben,\n     sonst kollabiert der Player auf H\xF6he 0.\n   - .persistent-player ist absolut + inline `overflow: hidden`. Der 12px-Rahmen\n     (unser padding) wird von den Player-Kindern nicht \xFCberdeckt \u2014 deshalb sitzt\n     der Ambient-Glow als Hintergrund auf diesem Wrapper. Ein box-shadow am\n     Player selbst wird vom overflow beschnitten und ist unsichtbar. */\n\nhtml.tnova .persistent-player {\n  padding: var(--tnova-gap) var(--tnova-gap) calc(var(--tnova-gap) - 4px) var(--tnova-gap) !important;\n  box-sizing: border-box !important;\n}\n\nhtml.tnova .video-player__container {\n  border-radius: var(--tnova-radius) !important;\n  border: 1px solid var(--tnova-border);\n  overflow: hidden;\n  background: #000;\n}\n\nhtml.tnova [data-a-target="video-player"] { background: transparent !important; }\n\n/* Ambient-Glow: Licht aus der Akzentfarbe im Rahmen um den Player.\n   Kein Pixel-Sampling mehr \u2014 Firefox taintet den Canvas bei fremden Streams,\n   Auslesen der Videofarben ist dort nicht m\xF6glich (SecurityError). */\nhtml.tnova.tnova--glow .persistent-player {\n  background:\n    radial-gradient(\n      120% 90% at 50% -8%,\n      color-mix(in srgb, var(--tnova-accent) 42%, transparent) 0%,\n      color-mix(in srgb, var(--tnova-accent) 14%, transparent) 45%,\n      transparent 75%\n    ) !important;\n  border-radius: calc(var(--tnova-radius) + var(--tnova-gap)) !important;\n  transition: background 220ms ease;\n}\n\n/* Control-Bar: ruhiger Verlauf, keine harte Kante */\nhtml.tnova [data-a-target="player-controls"] {\n  background: linear-gradient(\n    180deg,\n    rgb(8 8 14 / 0) 0%,\n    rgb(8 8 14 / 0.72) 42%,\n    rgb(8 8 14 / 0.96) 100%\n  ) !important;\n  backdrop-filter: blur(8px);\n  padding: 6px 10px 8px !important;\n  border-top: 0;\n}\n\nhtml.tnova [data-a-target="player-controls"] button {\n  border-radius: 8px;\n  transition: background 120ms ease;\n}\nhtml.tnova [data-a-target="player-controls"] button:hover {\n  background: rgb(255 255 255 / 0.14) !important;\n}\n\n/* Slider im Akzent */\nhtml.tnova .volume-slider__slider-container [data-test-selector="tw-range__fill-value-selector"] {\n  background: var(--tnova-accent) !important;\n}\n';

  // src/styles/panel.css
  var panel_default = '/* Einstellungs-Panel: eigener Layer \xFCber der Seite, 8px-Raster. */\n\n#tnova-fab {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 2147483000;\n  width: 38px;\n  height: 38px;\n  border-radius: 999px;\n  border: 1px solid var(--tnova-border-strong, rgb(255 255 255 / 0.14));\n  background: var(--tnova-surface-2, #1d1a29);\n  color: var(--tnova-text, #f1f0f7);\n  font: 700 13px/1 var(--tnova-font, sans-serif);\n  cursor: pointer;\n  opacity: 0.4;\n  transition: opacity 150ms ease, transform 150ms ease, border-color 150ms ease;\n}\n#tnova-fab:hover {\n  opacity: 1;\n  transform: scale(1.05);\n  border-color: var(--tnova-accent, #8b5cf6);\n}\n\n#tnova-panel {\n  position: fixed;\n  right: 16px;\n  bottom: 64px;\n  z-index: 2147483001;\n  width: 280px;\n  max-height: min(72vh, 470px);\n  overflow-y: auto;\n  padding: 16px;\n  border-radius: 16px;\n  border: 1px solid var(--tnova-border-strong, rgb(255 255 255 / 0.12));\n  background: color-mix(in srgb, var(--tnova-surface, #16141f) 94%, transparent);\n  backdrop-filter: blur(20px) saturate(140%);\n  color: var(--tnova-text, #f1f0f7);\n  font: 500 12px/1.45 var(--tnova-font, sans-serif);\n  box-shadow: 0 24px 60px rgb(0 0 0 / 0.55);\n  scrollbar-width: thin;\n}\n#tnova-panel[hidden] { display: none; }\n\n#tnova-panel header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n}\n#tnova-panel header strong { font-size: 13px; letter-spacing: 0.01em; }\n#tnova-panel header button {\n  width: 24px;\n  height: 24px;\n  display: grid;\n  place-items: center;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 16px;\n  line-height: 1;\n  cursor: pointer;\n}\n#tnova-panel header button:hover {\n  background: var(--tnova-hover, rgb(255 255 255 / 0.06));\n  color: var(--tnova-text, #f1f0f7);\n}\n\n#tnova-panel .tnova-section {\n  margin: 0 0 12px;\n  padding: 0 0 12px;\n  border-bottom: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n}\n#tnova-panel .tnova-section:last-of-type { border-bottom: 0; padding-bottom: 0; }\n\n#tnova-panel .tnova-label {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\n#tnova-panel select,\n#tnova-panel input[type="color"] {\n  width: 100%;\n  height: 32px;\n  border-radius: 9px;\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n  background: var(--tnova-surface-2, #1d1a29);\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n}\n#tnova-panel select { padding: 0 8px; }\n#tnova-panel input[type="color"] { padding: 3px; }\n\n#tnova-panel input[type="range"] {\n  width: 100%;\n  height: 4px;\n  accent-color: var(--tnova-accent, #8b5cf6);\n  cursor: pointer;\n}\n\n#tnova-panel .tnova-toggle {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 5px 0;\n  color: var(--tnova-text, #f1f0f7);\n  cursor: pointer;\n}\n#tnova-panel .tnova-toggle input {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--tnova-accent, #8b5cf6);\n  cursor: pointer;\n}\n\n#tnova-panel footer {\n  margin-top: 10px;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 10px;\n  display: flex;\n  justify-content: space-between;\n}\n#tnova-panel footer kbd {\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n  border-radius: 4px;\n  padding: 0 4px;\n  font: inherit;\n}\n';

  // src/core/settings.js
  var STORAGE_KEY = "tnova.settings.v3";
  var DEFAULTS = {
    version: 3,
    theme: "aurora",
    // 'aurora' | 'midnight' | 'mono'
    accent: "#8b5cf6",
    radius: 14,
    // px, 0..20
    glow: true
    // Ambient-Glow aus der Akzentfarbe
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

  // src/features/panel.js
  var ID = "tnova-panel";
  function mountPanel(state2, { onSettings }) {
    if (!document.body) return;
    let root = document.getElementById(ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ID;
      root.hidden = true;
      root.innerHTML = `
      <header>
        <strong>Twitch Nova</strong>
        <button type="button" data-tnova-close aria-label="Schlie\xDFen">\xD7</button>
      </header>

      <div class="tnova-section">
        <div class="tnova-label">Palette</div>
        <select data-key="theme">
          <option value="aurora">Aurora</option>
          <option value="midnight">Midnight</option>
          <option value="mono">Mono</option>
        </select>
      </div>

      <div class="tnova-section">
        <div class="tnova-label"><span>Akzent</span><span data-out="accent"></span></div>
        <input type="color" data-key="accent">
      </div>

      <div class="tnova-section">
        <div class="tnova-label"><span>Eckenradius</span><span data-out="radius">14 px</span></div>
        <input type="range" min="0" max="20" step="1" data-key="radius">
      </div>

      <div class="tnova-section">
        <label class="tnova-toggle"><input type="checkbox" data-key="glow"> Ambient-Glow</label>
      </div>

      <footer>
        <span><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd></span>
        <span data-out="version"></span>
      </footer>`;
      document.body.appendChild(root);
      const fab = document.createElement("button");
      fab.type = "button";
      fab.id = "tnova-fab";
      fab.textContent = "N";
      fab.title = "Twitch Nova (Alt+Shift+T)";
      fab.addEventListener("click", () => toggle());
      document.body.appendChild(fab);
      document.addEventListener("keydown", (e) => {
        if (e.altKey && e.shiftKey && e.code === "KeyT") {
          e.preventDefault();
          toggle();
        }
        if (e.key === "Escape" && !root.hidden) toggle(false);
      });
      root.querySelector("[data-tnova-close]").addEventListener("click", () => toggle(false));
      const sync = () => {
        const s = state2.settings;
        root.querySelector('[data-key="theme"]').value = s.theme;
        root.querySelector('[data-key="accent"]').value = s.accent;
        root.querySelector('[data-key="radius"]').value = String(s.radius);
        root.querySelector('[data-key="glow"]').checked = !!s.glow;
        root.querySelector('[data-out="radius"]').textContent = `${s.radius} px`;
        root.querySelector('[data-out="accent"]').textContent = s.accent.toUpperCase();
      };
      const write = (key, value) => {
        onSettings({ ...state2.settings, [key]: value });
        sync();
      };
      root.addEventListener("input", (e) => {
        const el = e.target;
        const key = el.dataset?.key;
        if (!key) return;
        if (el.type === "range") write(key, Number(el.value));
      });
      root.addEventListener("change", (e) => {
        const el = e.target;
        const key = el.dataset?.key;
        if (!key) return;
        const value = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
        write(key, value);
      });
      root.__sync = sync;
    }
    root.querySelector('[data-out="version"]').textContent = window.__tnova?.version ? `v${window.__tnova.version}` : "";
    root.__sync?.();
  }
  function toggle(force) {
    const root = document.getElementById(ID);
    if (!root) return;
    const next = force ?? root.hidden;
    root.hidden = !next;
  }

  // src/main.js
  var VERSION = true ? "2.1.0" : "dev";
  var STYLE_ID = "tnova-style";
  var HTML = document.documentElement;
  function injectStyle() {
    if (!HTML || document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [tokens_default, base_default, chat_default, player_default, panel_default, "html.tnova{--tnova-ready:1}"].join("\n");
    HTML.appendChild(style);
  }
  function applySettings(s) {
    const cl = HTML.classList;
    cl.add("tnova");
    cl.toggle("tnova--theme-aurora", s.theme === "aurora");
    cl.toggle("tnova--theme-midnight", s.theme === "midnight");
    cl.toggle("tnova--theme-mono", s.theme === "mono");
    cl.toggle("tnova--glow", !!s.glow);
    HTML.style.setProperty("--tnova-accent", s.accent);
    HTML.style.setProperty("--tnova-radius", `${s.radius}px`);
    HTML.dataset.tnovaTheme = s.theme;
  }
  var state = {
    settings: loadSettings(),
    route: routeFromPath()
  };
  injectStyle();
  applySettings(state.settings);
  function scan() {
    mountPanel(state, {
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
  function diag() {
    const player = document.querySelector('[data-a-target="video-player"]');
    const container = document.querySelector(".video-player__container");
    const chat = document.querySelector(".chat-shell");
    const out = {
      version: VERSION,
      route: routeFromPath(),
      styleInjected: !!document.getElementById(STYLE_ID),
      classes: [...HTML.classList].filter((c) => c.startsWith("tnova")),
      settings: state.settings,
      accent: HTML.style.getPropertyValue("--tnova-accent").trim(),
      radius: HTML.style.getPropertyValue("--tnova-radius").trim(),
      colorScheme: getComputedStyle(HTML).colorScheme,
      player: player ? {
        width: Math.round(player.getBoundingClientRect().width),
        height: Math.round(player.getBoundingClientRect().height),
        radius: container ? getComputedStyle(container).borderRadius : null,
        shadow: container ? getComputedStyle(container).boxShadow : null,
        padding: getComputedStyle(player.closest(".persistent-player")).padding
      } : null,
      chat: chat ? {
        radius: getComputedStyle(chat).borderRadius,
        background: getComputedStyle(chat).backgroundColor,
        height: Math.round(chat.getBoundingClientRect().height)
      } : null,
      panel: !!document.getElementById("tnova-panel"),
      fab: !!document.getElementById("tnova-fab")
    };
    console.table({
      version: out.version,
      theme: out.settings.theme,
      accent: out.accent,
      radius: out.radius,
      glow: out.settings.glow,
      playerH: out.player?.height ?? 0,
      chatH: out.chat?.height ?? 0
    });
    return out;
  }
  function boot() {
    HTML.dataset.tnovaRoute = state.route;
    scan();
    new MutationObserver(throttledScan).observe(document.body, { childList: true, subtree: true });
    window.__tnova = { state, scan, diag, version: VERSION };
    console.info(`[Twitch Nova] ${VERSION} aktiv \xB7 ${state.route} \xB7 Selbsttest: __tnova.diag()`);
  }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
})();
