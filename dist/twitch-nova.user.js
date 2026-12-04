// ==UserScript==
// @name         Twitch Nova
// @namespace    https://github.com/USER/twitch-nova
// @version      0.1.0
// @description  Moderner Look für twitch.tv: Theme, Player-Chrome und Chat — als Userscript.
// @author       gsens
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/USER/twitch-nova/main/dist/twitch-nova.user.js
// @downloadURL  https://raw.githubusercontent.com/USER/twitch-nova/main/dist/twitch-nova.user.js
// ==/UserScript==

(() => {
  // src/styles/tokens.css
  var tokens_default = '/* Design-Tokens. Alle Paletten setzen dieselben Variablen; Umschalten = Klassenwechsel. */\nhtml.tnova {\n  --tnova-bg: #0b0a12;\n  --tnova-bg-alt: #12111c;\n  --tnova-surface: #171624;\n  --tnova-surface-2: #1e1c2e;\n  --tnova-elevated: #232136;\n  --tnova-hover: rgb(255 255 255 / 0.06);\n  --tnova-text: #eef0f8;\n  --tnova-muted: #a2a6bd;\n  --tnova-border: rgb(255 255 255 / 0.08);\n  --tnova-accent: #7c5cff;\n  --tnova-accent-soft: color-mix(in srgb, var(--tnova-accent) 22%, transparent);\n  --tnova-radius: 12px;\n  --tnova-radius-sm: 8px;\n  --tnova-font: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;\n  --tnova-mono: "JetBrains Mono", ui-monospace, "Cascadia Mono", monospace;\n  --tnova-shadow: 0 18px 45px rgb(0 0 0 / 0.45);\n}\n\nhtml.tnova.tnova--theme-midnight {\n  --tnova-bg: #07080d;\n  --tnova-bg-alt: #0d0f16;\n  --tnova-surface: #111420;\n  --tnova-surface-2: #171b2b;\n  --tnova-elevated: #1d2234;\n  --tnova-text: #e8ecf6;\n  --tnova-muted: #8f97ad;\n}\n\nhtml.tnova.tnova--theme-mono {\n  --tnova-bg: #0a0a0a;\n  --tnova-bg-alt: #101010;\n  --tnova-surface: #161616;\n  --tnova-surface-2: #1c1c1c;\n  --tnova-elevated: #232323;\n  --tnova-text: #f2f2f2;\n  --tnova-muted: #9a9a9a;\n}\n\n/* Twitch-eigene Tokens \xFCberschreiben \u2014 das tr\xE4gt Hintergr\xFCnde, Text, Rahmen, Radien. */\nhtml.tnova {\n  --color-background-body: var(--tnova-bg) !important;\n  --color-background-base: var(--tnova-bg-alt) !important;\n  --color-background-alt: var(--tnova-surface) !important;\n  --color-background-alt-2: var(--tnova-surface-2) !important;\n  --color-background-chat: var(--tnova-bg) !important;\n  --color-background-chat-alt: var(--tnova-surface) !important;\n  --color-background-hover: var(--tnova-hover) !important;\n  --color-text-base: var(--tnova-text) !important;\n  --color-text-alt: var(--tnova-text) !important;\n  --color-text-alt-2: var(--tnova-muted) !important;\n  --color-border-base: var(--tnova-border) !important;\n  --border-radius-small: calc(var(--tnova-radius) * 0.55) !important;\n  --border-radius-medium: calc(var(--tnova-radius) * 0.75) !important;\n  --border-radius-large: var(--tnova-radius) !important;\n}\n';

  // src/styles/base.css
  var base_default = '/* Seiten-Chrome: Fl\xE4chen mit eingebackener Farbe, Scrollbars, Typo, Fokus. */\nhtml.tnova,\nhtml.tnova body {\n  background: var(--tnova-bg) !important;\n  color: var(--tnova-text);\n  font-family: var(--tnova-font);\n  -webkit-font-smoothing: antialiased;\n}\n\nhtml.tnova .top-nav__menu,\nhtml.tnova nav.top-nav {\n  background: color-mix(in srgb, var(--tnova-bg) 82%, transparent) !important;\n  backdrop-filter: blur(14px) saturate(140%);\n  border-bottom: 1px solid var(--tnova-border);\n}\n\nhtml.tnova .channel-root__info,\nhtml.tnova .channel-info-content,\nhtml.tnova .about-section__panel--content,\nhtml.tnova .community-highlight {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border);\n  border-radius: var(--tnova-radius);\n}\n\nhtml.tnova [data-test-selector="side-nav"] .side-nav-card__link:hover,\nhtml.tnova .side-nav-section a:hover {\n  background: var(--tnova-hover) !important;\n  border-radius: var(--tnova-radius-sm);\n}\n\n/* Kompakte Top-Nav */\nhtml.tnova.tnova--compact-nav nav.top-nav { height: 44px; }\nhtml.tnova.tnova--compact-nav .top-nav__menu { padding-top: 0 !important; padding-bottom: 0 !important; }\n\n/* Sidebar nur bei Hover. Best effort: Twitchs Layout ist flex-basiert;\n   wenn es hier klemmt, Setting `layout.sidebarHover` auf false stellen. */\nhtml.tnova.tnova--hover-sidebar [data-test-selector="side-nav"] {\n  width: 50px;\n  overflow: hidden;\n  transition: width 160ms ease;\n}\nhtml.tnova.tnova--hover-sidebar [data-test-selector="side-nav"]:hover { width: 240px; }\n\n/* Scrollbars: Firefox-Syntax + WebKit-Fallback. */\nhtml.tnova * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--tnova-surface-2) transparent;\n}\nhtml.tnova *::-webkit-scrollbar { width: 10px; height: 10px; }\nhtml.tnova *::-webkit-scrollbar-thumb {\n  background: var(--tnova-surface-2);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: content-box;\n}\n\n/* Sichtbarer, aber ruhiger Fokusring (Twitch setzt teils outline:none). */\nhtml.tnova :focus-visible {\n  outline: 2px solid var(--tnova-accent) !important;\n  outline-offset: 2px !important;\n}\n';

  // src/styles/chat.css
  var chat_default = '/* Chat: Rhythmus, Typo, Hover, Zust\xE4nde. Timestamps/Gruppen kommen aus Attributen. */\nhtml.tnova .chat-shell,\nhtml.tnova [data-test-selector="chat-room-component-layout"] {\n  background: linear-gradient(180deg, var(--tnova-bg-alt), var(--tnova-bg));\n  border-left: 1px solid var(--tnova-border);\n}\n\nhtml.tnova [data-a-target="chat-line-message"] {\n  padding: 3px 10px;\n  margin: 1px 6px;\n  border-radius: var(--tnova-radius-sm);\n  transition: background 120ms ease;\n  line-height: 1.45;\n}\n\nhtml.tnova [data-a-target="chat-line-message"]:hover {\n  background: var(--tnova-hover);\n}\n\nhtml.tnova .chat-line__username,\nhtml.tnova .chat-author__display-name {\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n\nhtml.tnova .chat-badge {\n  height: 16px;\n  width: 16px;\n  border-radius: 4px;\n  vertical-align: middle;\n}\n\nhtml.tnova [data-a-target="chat-line-message-body"] {\n  font-size: 13px;\n}\n\nhtml.tnova .mention-fragment,\nhtml.tnova [data-a-target="chat-message-mention"] {\n  background: var(--tnova-accent-soft);\n  color: var(--tnova-accent);\n  border-radius: 4px;\n  padding: 0 3px;\n  font-weight: 600;\n}\n\nhtml.tnova .chat-line__message--deleted-notice,\nhtml.tnova [data-a-target="chat-deleted-message-placeholder"] {\n  color: var(--tnova-muted);\n  font-style: italic;\n  opacity: 0.7;\n}\n\n/* Timestamps: nur wenn Settings es sagen (Klasse am html-Element). */\nhtml.tnova.tnova--ts [data-a-target="chat-line-message"][data-tnova-ts]::before {\n  content: attr(data-tnova-ts);\n  font: 500 10px/1 var(--tnova-mono);\n  color: var(--tnova-muted);\n  opacity: 0.55;\n  margin-right: 6px;\n  vertical-align: 1px;\n}\n\n/* Gruppierung: Folgezeilen gleicher Autoren enger, in Kompakt zus\xE4tzlich ohne Namen. */\nhtml.tnova.tnova--group [data-tnova-group="cont"] {\n  padding-top: 0;\n  margin-top: 0;\n}\nhtml.tnova.tnova--group.tnova--compact [data-tnova-group="cont"] .chat-line__username-container {\n  display: none;\n}\n\n/* Eingabezeile */\nhtml.tnova .chat-wysiwyg-input-box,\nhtml.tnova [data-test-selector="chat-input"] {\n  background: var(--tnova-surface) !important;\n  border: 1px solid var(--tnova-border) !important;\n  border-radius: calc(var(--tnova-radius) * 0.8) !important;\n}\nhtml.tnova [data-test-selector="chat-input"]:focus-within {\n  border-color: var(--tnova-accent) !important;\n  box-shadow: 0 0 0 3px var(--tnova-accent-soft);\n}\nhtml.tnova [data-a-target="chat-send-button"] {\n  border-radius: calc(var(--tnova-radius) * 0.6);\n  background: var(--tnova-accent) !important;\n}\n';

  // src/styles/player.css
  var player_default = '/* Player: Container, Controls-Bar, Buttons. Kein Replacement der Twitch-Controls. */\nhtml.tnova .video-player__container {\n  border-radius: var(--tnova-radius);\n  overflow: hidden;\n  background: #000;\n  box-shadow: var(--tnova-shadow);\n}\n\nhtml.tnova [data-a-target="video-player"] {\n  background: transparent !important;\n}\n\n/* Ambient-Glow: eigene Ebene hinter dem Player. Farbe kommt per CSS-Var aus JS.\n   Wichtig: Glow auf den Player-Wrapper (nicht auf den Container \u2014 der ist opak/schwarz). */\n/* Position NICHT anfassen: Twitch setzt .video-player selbst auf absolute/inset:0.\n   Ein eigenes position:relative kollabiert den Player auf H\xF6he 0. */\nhtml.tnova.tnova--glow [data-a-target="video-player"]::before {\n  content: "";\n  position: absolute;\n  inset: -14%;\n  z-index: 0;\n  background: var(--tnova-glow, transparent);\n  filter: blur(70px) saturate(150%);\n  opacity: 0.5;\n  pointer-events: none;\n  transition: background 900ms linear;\n}\nhtml.tnova.tnova--glow .video-player__container {\n  position: relative;\n  z-index: 1; /* Video liegt \xFCber der Glow-Ebene */\n}\n\n/* Controls-Bar */\nhtml.tnova [data-a-target="player-controls"] {\n  background: linear-gradient(180deg, rgb(8 8 14 / 0), rgb(8 8 14 / 0.86) 45%, rgb(6 6 12 / 0.97)) !important;\n  backdrop-filter: blur(10px);\n  border-top: 1px solid rgb(255 255 255 / 0.06);\n  padding: 4px 8px 6px;\n}\n\nhtml.tnova [data-a-target="player-controls"] button {\n  border-radius: 10px;\n  transition: background 120ms ease, transform 120ms ease;\n}\nhtml.tnova [data-a-target="player-controls"] button:hover {\n  background: rgb(255 255 255 / 0.12) !important;\n  transform: translateY(-1px);\n}\n\n/* Eigene Zusatzbuttons (Task 11 f\xFCgt sie ein) */\nhtml.tnova [data-tnova-btn] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 30px;\n  padding: 0 10px;\n  margin-left: 4px;\n  border-radius: 10px;\n  border: 1px solid var(--tnova-border);\n  background: rgb(255 255 255 / 0.06);\n  color: var(--tnova-text);\n  font: 600 11px/1 var(--tnova-font);\n  cursor: pointer;\n}\nhtml.tnova [data-tnova-btn]:hover {\n  background: var(--tnova-accent-soft);\n  border-color: var(--tnova-accent);\n  color: #fff;\n}\n';

  // src/styles/panel.css
  var panel_default = '#tnova-fab {\n  position: fixed;\n  right: 18px;\n  bottom: 18px;\n  z-index: 2147483000;\n  width: 40px;\n  height: 40px;\n  border-radius: 999px;\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.12));\n  background: var(--tnova-surface-2, #1e1c2e);\n  color: var(--tnova-text, #eef0f8);\n  font: 700 14px/1 var(--tnova-font, sans-serif);\n  cursor: pointer;\n  opacity: 0.35;\n  transition: opacity 150ms ease, transform 150ms ease;\n}\n#tnova-fab:hover { opacity: 1; transform: scale(1.06); }\n\n#tnova-panel {\n  position: fixed;\n  right: 18px;\n  bottom: 70px;\n  z-index: 2147483001;\n  width: 288px;\n  max-height: min(72vh, 480px);\n  overflow-y: auto;\n  padding: 14px;\n  border-radius: 14px;\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.1));\n  background: color-mix(in srgb, var(--tnova-surface, #171624) 92%, transparent);\n  backdrop-filter: blur(18px);\n  color: var(--tnova-text, #eef0f8);\n  font: 500 12px/1.4 var(--tnova-font, sans-serif);\n  box-shadow: 0 24px 60px rgb(0 0 0 / 0.5);\n}\n#tnova-panel[hidden] { display: none; }\n#tnova-panel header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n  font-size: 13px;\n}\n#tnova-panel header button {\n  background: none;\n  border: 0;\n  color: inherit;\n  font-size: 18px;\n  cursor: pointer;\n}\n#tnova-panel label {\n  display: grid;\n  gap: 4px;\n  margin-bottom: 10px;\n  color: var(--tnova-muted, #a2a6bd);\n}\n#tnova-panel label.row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--tnova-text, #eef0f8);\n}\n#tnova-panel select,\n#tnova-panel input[type="color"] {\n  width: 100%;\n  height: 30px;\n  border-radius: 8px;\n  border: 1px solid var(--tnova-border, rgb(255 255 255 / 0.1));\n  background: var(--tnova-surface-2, #1e1c2e);\n  color: inherit;\n}\n#tnova-panel footer {\n  margin-top: 6px;\n  color: var(--tnova-muted, #a2a6bd);\n  font-size: 10px;\n  text-align: right;\n}\n';

  // src/core/settings.js
  var STORAGE_KEY = "tnova.settings.v1";
  var DEFAULTS = {
    version: 1,
    enabled: true,
    theme: "aurora",
    // 'aurora' | 'midnight' | 'mono'
    accent: "#7c5cff",
    radius: 12,
    // px, 0..20
    chat: {
      timestamps: true,
      grouping: true,
      compact: false
    },
    player: {
      glow: true,
      speedControls: true,
      pipButton: true,
      rounded: true
    },
    layout: {
      compactNav: true,
      sidebarHover: true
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
  var TS_ATTR = "data-tnova-ts";
  var GROUP_ATTR = "data-tnova-group";
  function formatClock(date = /* @__PURE__ */ new Date()) {
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
  }
  function decorateChatLine(el, prev, opts = {}) {
    if (!el || typeof el.setAttribute !== "function") return el;
    if (el.hasAttribute(TS_ATTR)) return el;
    const user = el.getAttribute("data-a-user") || "";
    if (opts.timestamp) el.setAttribute(TS_ATTR, opts.timestamp);
    if (!opts.grouping) return el;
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
      anchor.appendChild(pipBtn);
    }
    return true;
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
      <label>Theme
        <select data-key="theme">
          <option value="aurora">Aurora</option>
          <option value="midnight">Midnight</option>
          <option value="mono">Mono</option>
        </select>
      </label>
      <label>Akzent <input type="color" data-key="accent"></label>
      <label>Radius <input type="range" min="0" max="20" step="1" data-key="radius"></label>
      <label class="row"><input type="checkbox" data-key="chat.timestamps"> Timestamps</label>
      <label class="row"><input type="checkbox" data-key="chat.grouping"> Autoren gruppieren</label>
      <label class="row"><input type="checkbox" data-key="chat.compact"> Kompakter Chat</label>
      <label class="row"><input type="checkbox" data-key="player.glow"> Ambient-Glow</label>
      <label class="row"><input type="checkbox" data-key="player.speedControls"> Speed-Button</label>
      <label class="row"><input type="checkbox" data-key="player.pipButton"> PiP-Button</label>
      <label class="row"><input type="checkbox" data-key="layout.sidebarHover"> Sidebar nur bei Hover</label>
      <footer>Alt + Shift + T</footer>`;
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
      });
      root.querySelector("[data-tnova-close]").addEventListener("click", () => toggle(false));
      const read = (key) => key.split(".").reduce((o, k) => o?.[k], state2.settings);
      const sync = () => {
        const s = state2.settings;
        root.querySelector('[data-key="theme"]').value = s.theme;
        root.querySelector('[data-key="accent"]').value = s.accent;
        root.querySelector('[data-key="radius"]').value = String(s.radius);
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
      root.addEventListener("change", (e) => {
        const el = e.target;
        const key = el.dataset?.key;
        if (!key) return;
        const value = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
        write(key, value);
      });
      root.__sync = sync;
    }
    root.__sync?.();
  }
  function toggle(force) {
    const root = document.getElementById(ID);
    if (!root) return;
    const next = force ?? root.hidden;
    root.hidden = !next;
  }

  // src/main.js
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
    cl.toggle("tnova--ts", !!s.chat.timestamps);
    cl.toggle("tnova--group", !!s.chat.grouping);
    cl.toggle("tnova--compact", !!s.chat.compact);
    cl.toggle("tnova--glow", !!s.player.glow);
    cl.toggle("tnova--compact-nav", !!s.layout.compactNav);
    cl.toggle("tnova--hover-sidebar", !!s.layout.sidebarHover);
    HTML.style.setProperty("--tnova-accent", s.accent);
    HTML.style.setProperty("--tnova-radius", `${s.radius}px`);
    HTML.dataset.tnovaTheme = s.theme;
  }
  var state = {
    settings: loadSettings(),
    seen: /* @__PURE__ */ new WeakSet(),
    glowStop: null,
    glowVideo: null,
    firstScan: true,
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
      const fresh = [];
      for (const el of lines) if (!state.seen.has(el)) fresh.push(el);
      if (fresh.length && fresh.length <= 40) {
        const ts = state.settings.chat.timestamps && !state.firstScan ? formatClock() : null;
        for (const el of fresh) {
          state.seen.add(el);
          const prev = el.previousElementSibling?.matches?.(S.at("chat-line-message")) ? el.previousElementSibling : null;
          decorateChatLine(el, prev, { timestamp: ts, grouping: state.settings.chat.grouping });
        }
      } else {
        for (const el of fresh) state.seen.add(el);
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
    state.firstScan = false;
    window.__tnovaScanMs = performance.now() - t0;
  }
  var throttledScan = throttle(scan, 250);
  function boot() {
    HTML.dataset.tnovaRoute = state.route;
    scan();
    const mo = new MutationObserver(throttledScan);
    mo.observe(document.body, { childList: true, subtree: true });
    window.__tnova = { state, scan, version: "0.1.0" };
    console.info("[Twitch Nova] aktiv", state.route);
  }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
})();
