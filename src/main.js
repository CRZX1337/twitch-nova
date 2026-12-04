// Twitch Nova — Einstieg: CSS sofort, Panel nach dem Mount, ein Scan-Loop für den Rest.
import tokensCss from './styles/tokens.css';
import baseCss from './styles/base.css';
import chatCss from './styles/chat.css';
import playerCss from './styles/player.css';
import panelCss from './styles/panel.css';

import { loadSettings, saveSettings } from './core/settings.js';
import { throttle } from './core/dom.js';
import { routeFromPath } from './core/router.js';
import { mountPanel } from './features/panel.js';

/* global __TNOVA_VERSION__ */
const VERSION = typeof __TNOVA_VERSION__ !== 'undefined' ? __TNOVA_VERSION__ : 'dev';
const STYLE_ID = 'tnova-style';
const HTML = document.documentElement;

/* ---------- 1. CSS + Einstellungen so früh wie möglich ---------- */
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
  cl.toggle('tnova--glow', !!s.glow);
  HTML.style.setProperty('--tnova-accent', s.accent);
  HTML.style.setProperty('--tnova-radius', `${s.radius}px`);
  HTML.dataset.tnovaTheme = s.theme;
}

/* ---------- 2. Zustand ---------- */
const state = {
  settings: loadSettings(),
  route: routeFromPath(),
};

injectStyle();
applySettings(state.settings);

/* ---------- 3. Scan ---------- */
function scan() {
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
}

const throttledScan = throttle(scan, 300);

/* ---------- 4. Selbsttest ---------- */
function diag() {
  const player = document.querySelector('[data-a-target="video-player"]');
  const container = document.querySelector('.video-player__container');
  const chat = document.querySelector('.chat-shell');
  const out = {
    version: VERSION,
    route: routeFromPath(),
    styleInjected: !!document.getElementById(STYLE_ID),
    classes: [...HTML.classList].filter((c) => c.startsWith('tnova')),
    settings: state.settings,
    accent: HTML.style.getPropertyValue('--tnova-accent').trim(),
    radius: HTML.style.getPropertyValue('--tnova-radius').trim(),
    colorScheme: getComputedStyle(HTML).colorScheme,
    player: player
      ? {
          width: Math.round(player.getBoundingClientRect().width),
          height: Math.round(player.getBoundingClientRect().height),
          radius: container ? getComputedStyle(container).borderRadius : null,
          shadow: container ? getComputedStyle(container).boxShadow : null,
          padding: getComputedStyle(player.closest('.persistent-player')).padding,
        }
      : null,
    chat: chat
      ? {
          radius: getComputedStyle(chat).borderRadius,
          background: getComputedStyle(chat).backgroundColor,
          height: Math.round(chat.getBoundingClientRect().height),
        }
      : null,
    panel: !!document.getElementById('tnova-panel'),
    fab: !!document.getElementById('tnova-fab'),
  };
  console.table({
    version: out.version,
    theme: out.settings.theme,
    accent: out.accent,
    radius: out.radius,
    glow: out.settings.glow,
    playerH: out.player?.height ?? 0,
    chatH: out.chat?.height ?? 0,
  });
  return out;
}

/* ---------- 5. Boot ---------- */
function boot() {
  HTML.dataset.tnovaRoute = state.route;
  scan();
  new MutationObserver(throttledScan).observe(document.body, { childList: true, subtree: true });
  window.__tnova = { state, scan, diag, version: VERSION };
  console.info(`[Twitch Nova] ${VERSION} aktiv · ${state.route} · Selbsttest: __tnova.diag()`);
}

if (document.body) boot();
else document.addEventListener('DOMContentLoaded', boot, { once: true });
