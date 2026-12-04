// Einstellungen andocken: keine schwebende Blase mehr, sondern eine Sektion
// unten in Twitchs eigenen Chat-Einstellungen.

const BALLOON = '[data-a-target="chat-settings-balloon"]';
const MARK = 'data-tnova-settings';

export function mountSettingsSection(state, { onSettings }) {
  const balloon = document.querySelector(BALLOON);
  if (!balloon) return false;

  if (balloon.querySelector(`[${MARK}]`)) return true; // schon da

  const popover = balloon.querySelector('.chat-settings__popover') ?? balloon;
  // In Twitchs eigenen Scroll-Bereich, sonst wird die Sektion unten abgeschnitten,
  // sobald weitere Erweiterungen (z. B. BetterTTV) eigene Einträge hinzufügen.
  const list = popover.querySelector('.scrollable-area') ?? popover;
  const box = document.createElement('div');
  box.setAttribute(MARK, '');
  box.className = 'tnova-settings';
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

  // Klicks im eigenen Block nicht nach draußen blubbern — Twitch schließt
  // das Popover sonst per Outside-Click.
  for (const type of ['click', 'pointerdown', 'mousedown', 'keydown', 'input', 'change']) {
    box.addEventListener(type, (e) => e.stopPropagation());
  }

  const sync = () => {
    box.querySelector('[data-key="accent"]').value = state.settings.accent;
    box.querySelector('[data-key="radius"]').value = String(state.settings.radius);
    box.querySelector('[data-key="glow"]').checked = !!state.settings.glow;
    box.querySelector('[data-out="radius"]').textContent = `${state.settings.radius} px`;
  };

  const write = (key, value) => {
    onSettings({ ...state.settings, [key]: value });
    sync();
  };

  box.addEventListener('input', (e) => {
    const key = e.target.dataset?.key;
    if (key === 'radius') write('radius', Number(e.target.value));
  });
  box.addEventListener('change', (e) => {
    const key = e.target.dataset?.key;
    if (!key) return;
    const el = e.target;
    write(key, el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value);
  });

  list.prepend(box);
  sync();
  return true;
}

/** Öffnet Twitchs Chat-Einstellungen (Hotkey) — unsere Sektion ist darin. */
export function openChatSettings() {
  if (document.querySelector(BALLOON)) return true;
  const cog = document.querySelector('[data-a-target="chat-settings"]');
  if (!cog) return false;
  cog.click();
  return true;
}
