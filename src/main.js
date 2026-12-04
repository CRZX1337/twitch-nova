// Twitch Nova — Einstieg: CSS sofort, Features nach dem Mount, ein Scan-Loop für alles.
import tokensCss from './styles/tokens.css';
import baseCss from './styles/base.css';
import chatCss from './styles/chat.css';
import playerCss from './styles/player.css';
import panelCss from './styles/panel.css';

import { loadSettings, saveSettings } from './core/settings.js';
import { S, throttle } from './core/dom.js';
import { routeFromPath } from './core/router.js';
import { decorateChatLine } from './features/chat.js';
import { mountPlayerExtras, startGlow } from './features/player.js';
import { mountPanel } from './features/panel.js';

/* global __TNOVA_VERSION__ */
const VERSION = typeof __TNOVA_VERSION__ !== 'undefined' ? __TNOVA_VERSION__ : 'dev';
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
  cl.toggle('tnova--group', !!s.chat.grouping);
  cl.toggle('tnova--compact', !!s.chat.compact);
  cl.toggle('tnova--glow', !!s.player.glow);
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
    for (const el of lines) {
      if (state.seen.has(el)) continue;
      state.seen.add(el);
      const prev = el.previousElementSibling?.matches?.(S.at('chat-line-message')) ? el.previousElementSibling : null;
      decorateChatLine(el, prev, { grouping: state.settings.chat.grouping });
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

  window.__tnovaScanMs = performance.now() - t0;
}

const throttledScan = throttle(scan, 250);

/* ---------- 4. Selbsttest ---------- */
function diag() {
  const q = (s) => document.querySelectorAll(s).length;
  const video = document.querySelector('.video-player__container video');
  const player = document.querySelector('[data-a-target="video-player"]');
  const chat = document.querySelector(S.at('chat-scroller'));
  const out = {
    version: VERSION,
    route: routeFromPath(),
    styleInjected: !!document.getElementById(STYLE_ID),
    classes: [...HTML.classList].filter((c) => c.startsWith('tnova')),
    settings: state.settings,
    accentApplied: HTML.style.getPropertyValue('--tnova-accent').trim(),
    radiusApplied: HTML.style.getPropertyValue('--tnova-radius').trim(),
    colorScheme: getComputedStyle(HTML).colorScheme,
    player: player ? {
      height: Math.round(player.getBoundingClientRect().height),
      width: Math.round(player.getBoundingClientRect().width),
      radius: getComputedStyle(document.querySelector('.video-player__container')).borderRadius,
      glow: player.style.getPropertyValue('--tnova-glow').trim() || null,
      buttons: [...document.querySelectorAll('[data-tnova-btn]')].map((b) => b.textContent),
      controls: !!document.querySelector('[data-a-target="player-controls"]'),
    } : null,
    chat: {
      present: !!chat,
      lines: q('[data-a-target="chat-line-message"]'),
      grouped: q('[data-tnova-group]'),
      shellRadius: document.querySelector('.chat-shell') ? getComputedStyle(document.querySelector('.chat-shell')).borderRadius : null,
    },
    panel: !!document.getElementById('tnova-panel'),
    fab: !!document.getElementById('tnova-fab'),
    scanMs: Math.round((window.__tnovaScanMs || 0) * 100) / 100,
  };
  console.table({
    version: out.version,
    style: out.styleInjected,
    playerHeight: out.player?.height ?? 0,
    buttons: out.player?.buttons?.join(','),
    chatLines: out.chat.lines,
    grouped: out.chat.grouped,
    scanMs: out.scanMs,
  });
  return out;
}

/* ---------- 5. Boot ---------- */
function boot() {
  HTML.dataset.tnovaRoute = state.route;
  scan();
  const mo = new MutationObserver(throttledScan);
  mo.observe(document.body, { childList: true, subtree: true });
  window.__tnova = { state, scan, diag, version: VERSION };
  console.info(`[Twitch Nova] ${VERSION} aktiv · ${state.route} · Selbsttest: __tnova.diag()`);
}

if (document.body) boot();
else document.addEventListener('DOMContentLoaded', boot, { once: true });
