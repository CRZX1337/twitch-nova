// Twitch Nova — Einstieg. Reihenfolge: CSS sofort, Features nach dem Mount, ein Observer für alles.
import tokensCss from './styles/tokens.css';
import baseCss from './styles/base.css';
import chatCss from './styles/chat.css';
import playerCss from './styles/player.css';
import panelCss from './styles/panel.css';

import { loadSettings, saveSettings } from './core/settings.js';
import { S, throttle } from './core/dom.js';
import { routeFromPath } from './core/router.js';
import { decorateChatLine, formatClock } from './features/chat.js';
import { mountPlayerExtras, startGlow } from './features/player.js';
import { mountPanel } from './features/panel.js';

const STYLE_ID = 'tnova-style';
const HTML = document.documentElement;

/* ---------- 1. CSS + Settings so früh wie möglich ---------- */
function injectStyle() {
  if (!HTML || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = [tokensCss, baseCss, chatCss, playerCss, panelCss, 'html.tnova{--tnova-ready:1}'].join('\n');
  HTML.appendChild(style);
}

function applySettings(s) {
  const cl = HTML.classList;
  cl.add('tnova');
  cl.toggle('tnova--theme-aurora', s.theme === 'aurora');
  cl.toggle('tnova--theme-midnight', s.theme === 'midnight');
  cl.toggle('tnova--theme-mono', s.theme === 'mono');
  cl.toggle('tnova--ts', !!s.chat.timestamps);
  cl.toggle('tnova--group', !!s.chat.grouping);
  cl.toggle('tnova--compact', !!s.chat.compact);
  cl.toggle('tnova--glow', !!s.player.glow);
  cl.toggle('tnova--compact-nav', !!s.layout.compactNav);
  cl.toggle('tnova--hover-sidebar', !!s.layout.sidebarHover);
  HTML.style.setProperty('--tnova-accent', s.accent);
  HTML.style.setProperty('--tnova-radius', `${s.radius}px`);
  HTML.dataset.tnovaTheme = s.theme;
}

/* ---------- 2. Laufzeit-Zustand ---------- */
const state = {
  settings: loadSettings(),
  seen: new WeakSet(),
  glowStop: null,
  glowVideo: null,
  firstScan: true,
  route: routeFromPath(),
};

injectStyle();
applySettings(state.settings);

/* ---------- 3. Scan: idempotent, ein Durchlauf für alle Features ---------- */
function scan() {
  const t0 = performance.now();
  const video = document.querySelector('.video-player__container video');
  const controls = document.querySelector('[data-a-target="player-controls"]');

  if (video && controls) {
    mountPlayerExtras(video, controls, {
      speed: state.settings.player.speedControls,
      pip: state.settings.player.pipButton,
    });
  }

  // Glow an das aktuelle <video> binden: Twitch ist eine SPA, beim Kanalwechsel
  // wird das video-Element ersetzt — dann Loop stoppen und neu starten.
  if (video && state.settings.player.glow && state.glowVideo !== video) {
    state.glowStop?.();
    const host = video.closest('.video-player');
    if (host) {
      state.glowStop = startGlow(video, host);
      state.glowVideo = video;
    }
  }

  const chatRoot = document.querySelector(S.at('chat-scroller'));
  if (chatRoot) {
    const lines = chatRoot.querySelectorAll(S.at('chat-line-message'));
    const fresh = [];
    for (const el of lines) if (!state.seen.has(el)) fresh.push(el);

    if (fresh.length && fresh.length <= 40) {
      // Nur neue Zeilen bekommen eine Uhrzeit; Historie bleibt ohne Stempel.
      // Beim allerersten Durchlauf ist alles Historie: keine erfundene Uhrzeit.
      const ts = state.settings.chat.timestamps && !state.firstScan ? formatClock() : null;
      for (const el of fresh) {
        state.seen.add(el);
        const prev = el.previousElementSibling?.matches?.(S.at('chat-line-message')) ? el.previousElementSibling : null;
        decorateChatLine(el, prev, { timestamp: ts, grouping: state.settings.chat.grouping });
      }
    } else {
      for (const el of fresh) state.seen.add(el); // Burst: nicht dekorieren, nur merken
    }
  }

  mountPanel(state, {
    onSettings: (next) => {
      state.settings = saveSettings(next);
      applySettings(state.settings);
    },
  });

  const route = routeFromPath();
  if (route !== state.route) {
    state.route = route;
    HTML.dataset.tnovaRoute = route;
  }

  state.firstScan = false;
  window.__tnovaScanMs = performance.now() - t0;
}

const throttledScan = throttle(scan, 250);

/* ---------- 4. Boot ---------- */
function boot() {
  HTML.dataset.tnovaRoute = state.route;
  scan();
  const mo = new MutationObserver(throttledScan);
  mo.observe(document.body, { childList: true, subtree: true });
  window.__tnova = { state, scan, version: '0.1.0' }; // Debug-Handle
  console.info('[Twitch Nova] aktiv', state.route);
}

if (document.body) boot();
else document.addEventListener('DOMContentLoaded', boot, { once: true });
