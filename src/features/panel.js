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
    });
    root.querySelector('[data-tnova-close]').addEventListener('click', () => toggle(false));

    const read = (key) => key.split('.').reduce((o, k) => o?.[k], state.settings);
    const sync = () => {
      const s = state.settings;
      root.querySelector('[data-key="theme"]').value = s.theme;
      root.querySelector('[data-key="accent"]').value = s.accent;
      root.querySelector('[data-key="radius"]').value = String(s.radius);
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

    root.addEventListener('change', (e) => {
      const el = e.target;
      const key = el.dataset?.key;
      if (!key) return;
      const value = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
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

export function openPanel() {
  toggle(true);
}
