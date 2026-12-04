// Panel: eigenes DOM unter <body>, keine Berührung von Twitchs React-Bäumen.
const ID = 'tnova-panel';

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

    const sync = () => {
      const s = state.settings;
      root.querySelector('[data-key="theme"]').value = s.theme;
      root.querySelector('[data-key="accent"]').value = s.accent;
      root.querySelector('[data-key="radius"]').value = String(s.radius);
      root.querySelector('[data-key="glow"]').checked = !!s.glow;
      root.querySelector('[data-out="radius"]').textContent = `${s.radius} px`;
      root.querySelector('[data-out="accent"]').textContent = s.accent.toUpperCase();
    };

    const write = (key, value) => {
      onSettings({ ...state.settings, [key]: value });
      sync();
    };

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

  root.querySelector('[data-out="version"]').textContent = window.__tnova?.version ? `v${window.__tnova.version}` : '';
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
