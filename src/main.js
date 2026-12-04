// Twitch Nova — Einstieg: CSS sofort, Theme aus der Akzentfarbe, Sektion in Twitchs
// Chat-Einstellungen, ein Scan-Loop für den Rest.
import tokensCss from './styles/tokens.css';
import baseCss from './styles/base.css';
import chatCss from './styles/chat.css';
import playerCss from './styles/player.css';
import settingsCss from './styles/settings.css';

import { loadSettings, saveSettings } from './core/settings.js';
import { deriveTheme } from './core/theme.js';
import { throttle } from './core/dom.js';
import { routeFromPath } from './core/router.js';
import { mountSettingsSection, openChatSettings } from './features/settingsSection.js';

/* global __TNOVA_VERSION__ */
const VERSION = typeof __TNOVA_VERSION__ !== 'undefined' ? __TNOVA_VERSION__ : 'dev';
const STYLE_ID = 'tnova-style';
const HTML = document.documentElement;

/* ---------- 1. CSS + Theme so früh wie möglich ---------- */
function injectStyle() {
  if (!HTML || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = [tokensCss, baseCss, chatCss, playerCss, settingsCss, 'html.tnova{--tnova-ready:1}'].join('\n');
  HTML.appendChild(style);
}

function applySettings(s) {
  const t = deriveTheme(s.accent);
  HTML.classList.add('tnova');
  HTML.classList.toggle('tnova--glow', !!s.glow);

  // Flächen aus dem Akzent-Farbton, Akzent und Radius direkt.
  HTML.style.setProperty('--tnova-bg', t.bg);
  HTML.style.setProperty('--tnova-bg-alt', t.bgAlt);
  HTML.style.setProperty('--tnova-surface', t.surface);
  HTML.style.setProperty('--tnova-surface-2', t.surface2);
  HTML.style.setProperty('--tnova-elevated', t.elevated);
  HTML.style.setProperty('--tnova-border', t.border);
  HTML.style.setProperty('--tnova-muted', t.muted);
  HTML.style.setProperty('--tnova-accent', s.accent);
  HTML.style.setProperty('--tnova-accent-soft', t.accentSoft);
  HTML.style.setProperty('--tnova-radius', `${s.radius}px`);
  HTML.dataset.tnovaHue = String(t.hue);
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
  mountSettingsSection(state, {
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

/* ---------- 4. Vollbild: Rahmen, Radius und Glow haben dort nichts zu suchen ---------- */
function syncFullscreen() {
  const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  HTML.classList.toggle('tnova--fullscreen', fs);
}

document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('webkitfullscreenchange', syncFullscreen);

/* ---------- 5. Hotkey: Twitchs Chat-Einstellungen öffnen (unsere Sektion liegt darin) ---------- */
document.addEventListener('keydown', (e) => {
  if (e.altKey && e.shiftKey && e.code === 'KeyT') {
    e.preventDefault();
    openChatSettings();
  }
});

/* ---------- 5. Selbsttest ---------- */
function diag() {
  const player = document.querySelector('[data-a-target="video-player"]');
  const container = document.querySelector('.video-player__container');
  const chat = document.querySelector('.chat-shell');
  const balloon = document.querySelector('[data-a-target="chat-settings-balloon"]');
  const t = deriveTheme(state.settings.accent);
  const out = {
    version: VERSION,
    route: routeFromPath(),
    styleInjected: !!document.getElementById(STYLE_ID),
    classes: [...HTML.classList].filter((c) => c.startsWith('tnova')),
    settings: state.settings,
    derived: t,
    vars: {
      bg: getComputedStyle(HTML).getPropertyValue('--tnova-bg').trim(),
      surface: getComputedStyle(HTML).getPropertyValue('--tnova-surface').trim(),
      border: getComputedStyle(HTML).getPropertyValue('--tnova-border').trim(),
      accent: getComputedStyle(HTML).getPropertyValue('--tnova-accent').trim(),
      radius: getComputedStyle(HTML).getPropertyValue('--tnova-radius').trim(),
    },
    colorScheme: getComputedStyle(HTML).colorScheme,
    player: player
      ? {
          width: Math.round(player.getBoundingClientRect().width),
          height: Math.round(player.getBoundingClientRect().height),
          radius: container ? getComputedStyle(container).borderRadius : null,
          padding: getComputedStyle(player.closest('.persistent-player')).padding,
        }
      : null,
    chat: chat ? { radius: getComputedStyle(chat).borderRadius, bg: getComputedStyle(chat).backgroundColor } : null,
    fullscreen: HTML.classList.contains('tnova--fullscreen'),
    chatSettingsOpen: !!balloon,
    sectionMounted: !!document.querySelector('[data-tnova-settings]'),
  };
  console.table({
    version: out.version,
    hue: out.derived.hue,
    bg: out.vars.bg,
    accent: out.vars.accent,
    radius: out.vars.radius,
    glow: out.settings.glow,
    playerH: out.player?.height ?? 0,
    sectionMounted: out.sectionMounted,
  });
  return out;
}

/* ---------- 6. Boot ---------- */
function boot() {
  HTML.dataset.tnovaRoute = state.route;
  syncFullscreen();
  scan();
  new MutationObserver(throttledScan).observe(document.body, { childList: true, subtree: true });
  window.__tnova = { state, scan, diag, version: VERSION };
  console.info(`[Twitch Nova] ${VERSION} aktiv · ${state.route} · Selbsttest: __tnova.diag()`);
}

if (document.body) boot();
else document.addEventListener('DOMContentLoaded', boot, { once: true });
