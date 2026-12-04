// Panel: eigenes DOM unter <body>, keine Berührung von Twitchs React-Bäumen.
const ID = 'tnova-panel';

const ROWS = [
  ['chat.grouping', 'Chat gruppieren'],
  ['chat.compact', 'Kompakt (ohne Namen)'],
  ['player.glow', 'Ambient-Glow'],
  ['player.speedControls', 'Speed-Button'],
  ['player.pipButton', 'PiP-Button'],
];

export function mountPanel(state, { onSettings }) {
  if (!document.body) return;
  let root = document.getElementById(ID);

  if (!root) {
    root = document.createElement('div');
    root.id = ID;
    root.hidden = true;
    root.innerHTML = `
      <header>
        <strong>Twitch Nova</strong>
        <button type="button" data-tnova-close aria-label="Schließen">×</button>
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
        ${ROWS.map(([key, label]) => `<label class="tnova-toggle"><input type="checkbox" data-key="${key}"> ${label}</label>`).join('')}
      </div>

      <footer>
        <span>Einstellungen <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd></span>
        <span data-out="version"></span>
      </footer>`;
    document.body.appendChild(root);

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'tnova-fab';
    fab.textContent = 'N';
    fab.title = 'Twitch Nova (Alt+Shift+T)';
    fab.addEventListener('click', () => toggle());
    document.body.appendChild(fab);

    document.addEventListener('keydown', (e) => {
      if (e.altKey && e.shiftKey && e.code === 'KeyT') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'Escape' && !root.hidden) toggle(false);
    });
    root.querySelector('[data-tnova-close]').addEventListener('click', () => toggle(false));

    const read = (key) => key.split('.').reduce((o, k) => o?.[k], state.settings);

    const sync = () => {
      const s = state.settings;
      root.querySelector('[data-key="theme"]').value = s.theme;
      root.querySelector('[data-key="accent"]').value = s.accent;
      root.querySelector('[data-key="radius"]').value = String(s.radius);
      root.querySelector('[data-out="radius"]').textContent = `${s.radius} px`;
      for (const el of root.querySelectorAll('input[type="checkbox"]')) {
        el.checked = !!read(el.dataset.key);
      }
    };

    const write = (key, value) => {
      const next = structuredClone(state.settings);
      const parts = key.split('.');
      let obj = next;
      for (const p of parts.slice(0, -1)) obj = obj[p];
      obj[parts.at(-1)] = value;
      onSettings(next);
      sync();
    };

    // 'input' für Slider/Farbe (live), 'change' für Select/Checkbox
    root.addEventListener('input', (e) => {
      const el = e.target;
      const key = el.dataset?.key;
      if (!key) return;
      if (el.type === 'range') write(key, Number(el.value));
    });
    root.addEventListener('change', (e) => {
      const el = e.target;
      const key = el.dataset?.key;
      if (!key) return;
      const value = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
      write(key, value);
    });

    root.__sync = sync;
  }

  root.querySelector('[data-out="version"]').textContent = `v${window.__tnova?.version ?? ''}`;
  root.__sync?.();
}

function toggle(force) {
  const root = document.getElementById(ID);
  if (!root) return;
  const next = force ?? root.hidden;
  root.hidden = !next;
}

export function openPanel() {
  toggle(true);
}
