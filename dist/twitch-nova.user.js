// ==UserScript==
// @name         Twitch Nova
// @namespace    https://github.com/CRZX1337/twitch-nova
// @version      2.0.0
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
  var chat_default = '/* Chat: eigene Karte, ruhige Zeilen, klare Zust\xE4nde. */\n\nhtml.tnova .chat-shell {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: var(--tnova-radius) !important;\n  overflow: hidden;\n  margin-top: var(--tnova-gap);\n  margin-bottom: var(--tnova-gap);\n  height: calc(100% - var(--tnova-gap) * 2) !important;\n}\n\nhtml.tnova [data-test-selector="chat-room-component-layout"] {\n  background: transparent !important;\n  border: 0 !important;\n}\n\n/* Kopfzeile mit Trennlinie */\nhtml.tnova .chat-room__header,\nhtml.tnova [data-test-selector="chat-room-header-label"] {\n  border-bottom: 1px solid var(--tnova-border);\n}\nhtml.tnova [data-test-selector="chat-room-header-label"] {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n\n/* Zeilen */\nhtml.tnova .chat-scrollable-area__message-container { padding: 6px 8px; }\n\nhtml.tnova [data-a-target="chat-line-message"] {\n  padding: 4px 8px;\n  margin: 0;\n  border-radius: var(--tnova-radius-sm);\n  line-height: 1.5;\n  transition: background 100ms ease;\n}\n\nhtml.tnova [data-a-target="chat-line-message"]:hover {\n  background: var(--tnova-hover);\n}\n\nhtml.tnova .chat-line__username,\nhtml.tnova .chat-author__display-name {\n  font-weight: 600;\n  letter-spacing: 0.005em;\n}\n\nhtml.tnova .chat-badge {\n  height: 16px;\n  width: 16px;\n  border-radius: 3px;\n  vertical-align: middle;\n}\n\nhtml.tnova [data-a-target="chat-line-message-body"] { font-size: 13px; }\n\nhtml.tnova [data-a-target="chat-line-message-body"] .text-fragment { line-height: 1.5; }\n\n/* Mentions */\nhtml.tnova .mention-fragment,\nhtml.tnova [data-a-target="chat-message-mention"] {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-accent);\n  border-radius: 5px;\n  padding: 0 4px;\n  font-weight: 600;\n}\n\n/* Gel\xF6schte Nachrichten */\nhtml.tnova .chat-line__message--deleted-notice,\nhtml.tnova [data-a-target="chat-deleted-message-placeholder"] {\n  color: var(--tnova-muted);\n  font-style: italic;\n  opacity: 0.7;\n}\n\n/* Gruppierung: Folgezeilen gleicher Autoren enger; in Kompakt ohne Namen */\nhtml.tnova.tnova--group [data-tnova-group="cont"] { padding-top: 1px; }\nhtml.tnova.tnova--group.tnova--compact [data-tnova-group="cont"] .chat-line__username-container {\n  display: none;\n}\n\n/* Eingabe */\nhtml.tnova .chat-wysiwyg-input-box {\n  background: var(--tnova-surface-2) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: 12px !important;\n  transition: border-color 120ms ease, box-shadow 120ms ease;\n}\n\nhtml.tnova .chat-wysiwyg-input-box:focus-within {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft);\n}\n\nhtml.tnova [data-test-selector="chat-input"] { color: var(--tnova-text) !important; }\n\nhtml.tnova [data-a-target="chat-send-button"] {\n  border-radius: 10px !important;\n  background: var(--tnova-accent) !important;\n  color: #fff !important;\n  font-weight: 600;\n}\nhtml.tnova [data-a-target="chat-send-button"]:hover {\n  filter: brightness(1.08);\n}\n';

  // src/styles/player.css
  var player_default = '/* Player: eigener Rahmen mit Luft zum Nav/Seitenrand, Control-Bar, Zusatzbuttons.\n   Twitch positioniert .video-player selbst (absolute/inset:0) \u2014 Position nie \xFCberschreiben,\n   sonst kollabiert der Player auf H\xF6he 0. Einger\xFCckt wird \xFCber padding am Wrapper:\n   Twitch messen die Breite daran und rechnen das 16:9-Verh\xE4ltnis neu. */\n\nhtml.tnova .persistent-player {\n  padding: var(--tnova-gap) var(--tnova-gap) calc(var(--tnova-gap) - 4px) var(--tnova-gap) !important;\n  box-sizing: border-box !important;\n  background: transparent !important;\n}\n\nhtml.tnova .video-player__container {\n  border-radius: var(--tnova-radius) !important;\n  border: 1px solid var(--tnova-border);\n  overflow: hidden;\n  background: #000;\n}\n\nhtml.tnova [data-a-target="video-player"] { background: transparent !important; }\n\n/* Ambient-Glow als Box-Shadow: folgt den abgerundeten Ecken und wird nicht beschnitten. */\nhtml.tnova.tnova--glow .video-player__container {\n  box-shadow:\n    0 0 0 1px var(--tnova-border),\n    0 0 60px -12px var(--tnova-glow, transparent),\n    0 26px 60px -34px rgb(0 0 0 / 0.9);\n  transition: box-shadow 900ms linear;\n}\n\n/* Control-Bar: ruhiger Verlauf, keine harte Kante */\nhtml.tnova [data-a-target="player-controls"] {\n  background: linear-gradient(\n    180deg,\n    rgb(8 8 14 / 0) 0%,\n    rgb(8 8 14 / 0.72) 42%,\n    rgb(8 8 14 / 0.96) 100%\n  ) !important;\n  backdrop-filter: blur(8px);\n  padding: 6px 10px 8px !important;\n  border-top: 0;\n}\n\nhtml.tnova [data-a-target="player-controls"] button {\n  border-radius: 8px;\n  transition: background 120ms ease;\n}\nhtml.tnova [data-a-target="player-controls"] button:hover {\n  background: rgb(255 255 255 / 0.14) !important;\n}\n\n/* Volumen-/Seek-Slider im Akzent */\nhtml.tnova [data-a-target="player-controls"] [role="slider"] [data-test-selector="tw-range__fill-value-selector"],\nhtml.tnova .volume-slider__slider-container [data-test-selector="tw-range__fill-value-selector"] {\n  background: var(--tnova-accent) !important;\n}\n\n/* Eigene Zusatzbuttons (speed, pip) */\nhtml.tnova [data-tnova-btn] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  height: 28px;\n  padding: 0 9px;\n  margin-left: 2px;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  background: rgb(255 255 255 / 0.08);\n  color: var(--tnova-text);\n  font: 600 11px/1 var(--tnova-font);\n  letter-spacing: 0.02em;\n  cursor: pointer;\n  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;\n}\nhtml.tnova [data-tnova-btn]:hover {\n  background: var(--tnova-accent-soft);\n  border-color: var(--tnova-accent);\n  color: #fff;\n}\nhtml.tnova [data-tnova-btn]:active { transform: translateY(1px); }\n';

  // src/styles/panel.css
  var panel_default = '/* Einstellungs-Panel: eigener Layer \xFCber der Seite, 8px-Raster. */\n\n#tnova-fab {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 2147483000;\n  width: 38px;\n  height: 38px;\n  border-radius: 999px;\n  border: 1px solid var(--tnova-border-strong, rgb(255 255 255 / 0.14));\n  background: var(--tnova-surface-2, #1d1a29);\n  color: var(--tnova-text, #f1f0f7);\n  font: 700 13px/1 var(--tnova-font, sans-serif);\n  cursor: pointer;\n  opacity: 0.4;\n  transition: opacity 150ms ease, transform 150ms ease, border-color 150ms ease;\n}\n#tnova-fab:hover {\n  opacity: 1;\n  transform: scale(1.05);\n  border-color: var(--tnova-accent, #8b5cf6);\n}\n\n#tnova-panel {\n  position: fixed;\n  right: 16px;\n  bottom: 64px;\n  z-index: 2147483001;\n  width: 280px;\n  max-height: min(72vh, 470px);\n  overflow-y: auto;\n  padding: 16px;\n  border-radius: 16px;\n  border: 1px solid var(--tnova-border-strong, rgb(255 255 255 / 0.12));\n  background: color-mix(in srgb, var(--tnova-surface, #16141f) 94%, transparent);\n  backdrop-filter: blur(20px) saturate(140%);\n  color: var(--tnova-text, #f1f0f7);\n  font: 500 12px/1.45 var(--tnova-font, sans-serif);\n  box-shadow: 0 24px 60px rgb(0 0 0 / 0.55);\n  scrollbar-width: thin;\n}\n#tnova-panel[hidden] { display: none; }\n\n#tnova-panel header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n}\n#tnova-panel header strong { font-size: 13px; letter-spacing: 0.01em; }\n#tnova-panel header button {\n  width: 24px;\n  height: 24px;\n  display: grid;\n  place-items: center;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 16px;\n  line-height: 1;\n  cursor: pointer;\n}\n#tnova-panel header button:hover {\n  background: var(--tnova-hover, rgb(255 255 255 / 0.06));\n  color: var(--tnova-text, #f1f0f7);\n}\n\n#tnova-panel .tnova-section {\n  margin: 0 0 12px;\n  padding: 0 0 12px;\n  border-bottom: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n}\n#tnova-panel .tnova-section:last-of-type { border-bottom: 0; padding-bottom: 0; }\n\n#tnova-panel .tnova-label {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 6px;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\n#tnova-panel select,\n#tnova-panel input[type="color"] {\n  width: 100%;\n  height: 32px;\n  border-radius: 9px;\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n  background: var(--tnova-surface-2, #1d1a29);\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n}\n#tnova-panel select { padding: 0 8px; }\n#tnova-panel input[type="color"] { padding: 3px; }\n\n#tnova-panel input[type="range"] {\n  width: 100%;\n  height: 4px;\n  accent-color: var(--tnova-accent, #8b5cf6);\n  cursor: pointer;\n}\n\n#tnova-panel .tnova-toggle {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 5px 0;\n  color: var(--tnova-text, #f1f0f7);\n  cursor: pointer;\n}\n#tnova-panel .tnova-toggle input {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--tnova-accent, #8b5cf6);\n  cursor: pointer;\n}\n\n#tnova-panel footer {\n  margin-top: 10px;\n  color: var(--tnova-muted, #9c9ab0);\n  font-size: 10px;\n  display: flex;\n  justify-content: space-between;\n}\n#tnova-panel footer kbd {\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.07));\n  border-radius: 4px;\n  padding: 0 4px;\n  font: inherit;\n}\n';

  // src/core/settings.js
  var STORAGE_KEY = "tnova.settings.v2";
  var DEFAULTS = {
    version: 2,
    theme: "aurora",
    // 'aurora' | 'midnight' | 'mono'
    accent: "#8b5cf6",
    radius: 14,
    // px, 0..20
    chat: {
      grouping: true,
      compact: false
    },
    player: {
      glow: true,
      speedControls: true,
      pipButton: true
    }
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
      return raw ? mergeSettings(DEFAULTS, JSON.parse(raw)) : structuredClone(DEFAULTS);
    } catch {
      return structuredClone(DEFAULTS);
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
  var S = {
    at: (name) => `[data-a-target="${name}"]`,
    ts: (name) => `[data-test-selector="${name}"]`
  };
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

  // src/features/chat.js
  var GROUP_ATTR = "data-tnova-group";
  function decorateChatLine(el, prev, opts = {}) {
    if (!el || typeof el.setAttribute !== "function") return el;
    if (!opts.grouping) return el;
    if (el.hasAttribute(GROUP_ATTR)) return el;
    const user = el.getAttribute("data-a-user") || "";
    const same = !!prev && !!user && prev.getAttribute("data-a-user") === user;
    el.setAttribute(GROUP_ATTR, same ? "cont" : "first");
    return el;
  }

  // src/features/player.js
  var SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  function nextSpeed(current) {
    const i = SPEEDS.findIndex((s) => Math.abs(s - current) < 0.01);
    return SPEEDS[(i + 1) % SPEEDS.length] ?? SPEEDS[2];
  }
  function formatSpeed(speed) {
    return `${Number(speed).toFixed(2).replace(/\.?0+$/, "")}\xD7`;
  }
  function glowColor(pixels) {
    if (!pixels || pixels.length < 4) return null;
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      r += pixels[i];
      g += pixels[i + 1];
      b += pixels[i + 2];
      n++;
    }
    return `rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})`;
  }
  function startGlow(video, host, { fps = 4 } = {}) {
    if (!video || !host) return () => {
    };
    const canvas = document.createElement("canvas");
    canvas.width = 24;
    canvas.height = 14;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let raf = 0;
    let last = 0;
    let stopped = false;
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      host.style.removeProperty("--tnova-glow");
    };
    const tick = (ts) => {
      if (stopped) return;
      raf = requestAnimationFrame(tick);
      if (document.hidden || video.paused) return;
      if (ts - last < 1e3 / fps) return;
      last = ts;
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const color = glowColor(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
        if (color) host.style.setProperty("--tnova-glow", color);
      } catch {
        stop();
      }
    };
    raf = requestAnimationFrame(tick);
    return stop;
  }
  function mountPlayerExtras(video, controls, opts = {}) {
    if (!video || !controls) return false;
    if (controls.querySelector('[data-tnova-btn="speed"]')) return true;
    const anchor = controls.querySelector('[data-a-target="player-settings-button"]')?.parentElement?.parentElement ?? controls.lastElementChild;
    if (!anchor) return false;
    const make = (id, label, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.tnovaBtn = id;
      b.textContent = label;
      b.title = label;
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick(b);
      });
      return b;
    };
    if (opts.speed) {
      const speedBtn = make("speed", formatSpeed(video.playbackRate || 1), (btn) => {
        video.playbackRate = nextSpeed(video.playbackRate || 1);
        btn.textContent = formatSpeed(video.playbackRate);
      });
      video.addEventListener("ratechange", () => {
        speedBtn.textContent = formatSpeed(video.playbackRate);
      });
      anchor.appendChild(speedBtn);
    }
    if (opts.pip) {
      const pipBtn = make("pip", "PiP", async () => {
        try {
          if (document.pictureInPictureElement) await document.exitPictureInPicture();
          else await video.requestPictureInPicture();
        } catch (err) {
          console.warn("[Twitch Nova] PiP nicht m\xF6glich", err);
        }
      });
      video.addEventListener("enterpictureinpicture", () => {
        pipBtn.dataset.active = "1";
      });
      video.addEventListener("leavepictureinpicture", () => {
        delete pipBtn.dataset.active;
      });
      anchor.appendChild(pipBtn);
    }
    return true;
  }

  // src/features/panel.js
  var ID = "tnova-panel";
  var ROWS = [
    ["chat.grouping", "Chat gruppieren"],
    ["chat.compact", "Kompakt (ohne Namen)"],
    ["player.glow", "Ambient-Glow"],
    ["player.speedControls", "Speed-Button"],
    ["player.pipButton", "PiP-Button"]
  ];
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
        <div class="tnova-label"><span>Akzent</span></div>
        <input type="color" data-key="accent">
      </div>

      <div class="tnova-section">
        <div class="tnova-label"><span>Eckenradius</span><span data-out="radius">14 px</span></div>
        <input type="range" min="0" max="20" step="1" data-key="radius">
      </div>

      <div class="tnova-section">
        ${ROWS.map(([key, label]) => `<label class="tnova-toggle"><input type="checkbox" data-key="${key}"> ${label}</label>`).join("")}
      </div>

      <footer>
        <span>Einstellungen <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd></span>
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
      const read = (key) => key.split(".").reduce((o, k) => o?.[k], state2.settings);
      const sync = () => {
        const s = state2.settings;
        root.querySelector('[data-key="theme"]').value = s.theme;
        root.querySelector('[data-key="accent"]').value = s.accent;
        root.querySelector('[data-key="radius"]').value = String(s.radius);
        root.querySelector('[data-out="radius"]').textContent = `${s.radius} px`;
        for (const el of root.querySelectorAll('input[type="checkbox"]')) {
          el.checked = !!read(el.dataset.key);
        }
      };
      const write = (key, value) => {
        const next = structuredClone(state2.settings);
        const parts = key.split(".");
        let obj = next;
        for (const p of parts.slice(0, -1)) obj = obj[p];
        obj[parts.at(-1)] = value;
        onSettings(next);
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
    root.querySelector('[data-out="version"]').textContent = `v${window.__tnova?.version ?? ""}`;
    root.__sync?.();
  }
  function toggle(force) {
    const root = document.getElementById(ID);
    if (!root) return;
    const next = force ?? root.hidden;
    root.hidden = !next;
  }

  // src/main.js
  var VERSION = true ? "2.0.0" : "dev";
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
    cl.toggle("tnova--group", !!s.chat.grouping);
    cl.toggle("tnova--compact", !!s.chat.compact);
    cl.toggle("tnova--glow", !!s.player.glow);
    HTML.style.setProperty("--tnova-accent", s.accent);
    HTML.style.setProperty("--tnova-radius", `${s.radius}px`);
    HTML.dataset.tnovaTheme = s.theme;
  }
  var state = {
    settings: loadSettings(),
    seen: /* @__PURE__ */ new WeakSet(),
    glowStop: null,
    glowVideo: null,
    route: routeFromPath()
  };
  injectStyle();
  applySettings(state.settings);
  function scan() {
    const t0 = performance.now();
    const video = document.querySelector(".video-player__container video");
    const controls = document.querySelector('[data-a-target="player-controls"]');
    if (video && controls) {
      mountPlayerExtras(video, controls, {
        speed: state.settings.player.speedControls,
        pip: state.settings.player.pipButton
      });
    }
    if (video && state.settings.player.glow && state.glowVideo !== video) {
      state.glowStop?.();
      const host = video.closest(".video-player");
      if (host) {
        state.glowStop = startGlow(video, host);
        state.glowVideo = video;
      }
    }
    const chatRoot = document.querySelector(S.at("chat-scroller"));
    if (chatRoot) {
      const lines = chatRoot.querySelectorAll(S.at("chat-line-message"));
      for (const el of lines) {
        if (state.seen.has(el)) continue;
        state.seen.add(el);
        const prev = el.previousElementSibling?.matches?.(S.at("chat-line-message")) ? el.previousElementSibling : null;
        decorateChatLine(el, prev, { grouping: state.settings.chat.grouping });
      }
    }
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
    window.__tnovaScanMs = performance.now() - t0;
  }
  var throttledScan = throttle(scan, 250);
  function diag() {
    const q = (s) => document.querySelectorAll(s).length;
    const video = document.querySelector(".video-player__container video");
    const player = document.querySelector('[data-a-target="video-player"]');
    const chat = document.querySelector(S.at("chat-scroller"));
    const out = {
      version: VERSION,
      route: routeFromPath(),
      styleInjected: !!document.getElementById(STYLE_ID),
      classes: [...HTML.classList].filter((c) => c.startsWith("tnova")),
      settings: state.settings,
      accentApplied: HTML.style.getPropertyValue("--tnova-accent").trim(),
      radiusApplied: HTML.style.getPropertyValue("--tnova-radius").trim(),
      colorScheme: getComputedStyle(HTML).colorScheme,
      player: player ? {
        height: Math.round(player.getBoundingClientRect().height),
        width: Math.round(player.getBoundingClientRect().width),
        radius: getComputedStyle(document.querySelector(".video-player__container")).borderRadius,
        glow: player.style.getPropertyValue("--tnova-glow").trim() || null,
        buttons: [...document.querySelectorAll("[data-tnova-btn]")].map((b) => b.textContent),
        controls: !!document.querySelector('[data-a-target="player-controls"]')
      } : null,
      chat: {
        present: !!chat,
        lines: q('[data-a-target="chat-line-message"]'),
        grouped: q("[data-tnova-group]"),
        shellRadius: document.querySelector(".chat-shell") ? getComputedStyle(document.querySelector(".chat-shell")).borderRadius : null
      },
      panel: !!document.getElementById("tnova-panel"),
      fab: !!document.getElementById("tnova-fab"),
      scanMs: Math.round((window.__tnovaScanMs || 0) * 100) / 100
    };
    console.table({
      version: out.version,
      style: out.styleInjected,
      playerHeight: out.player?.height ?? 0,
      buttons: out.player?.buttons?.join(","),
      chatLines: out.chat.lines,
      grouped: out.chat.grouped,
      scanMs: out.scanMs
    });
    return out;
  }
  function boot() {
    HTML.dataset.tnovaRoute = state.route;
    scan();
    const mo = new MutationObserver(throttledScan);
    mo.observe(document.body, { childList: true, subtree: true });
    window.__tnova = { state, scan, diag, version: VERSION };
    console.info(`[Twitch Nova] ${VERSION} aktiv \xB7 ${state.route} \xB7 Selbsttest: __tnova.diag()`);
  }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
})();
