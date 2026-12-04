// Player-Helfer: Speed-Zyklus, Glow-Sampler, Zusatzbuttons.
export const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export function nextSpeed(current) {
  const i = SPEEDS.findIndex((s) => Math.abs(s - current) < 0.01);
  return SPEEDS[(i + 1) % SPEEDS.length] ?? SPEEDS[2];
}

export function formatSpeed(speed) {
  return `${Number(speed).toFixed(2).replace(/\.?0+$/, '')}×`;
}

export function glowColor(pixels) {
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

// Ambient-Glow: 24x14-Frame, 4 fps, nur wenn sichtbar und am Laufen.
export function startGlow(video, host, { fps = 4 } = {}) {
  if (!video || !host) return () => {};
  const canvas = document.createElement('canvas');
  canvas.width = 24;
  canvas.height = 14;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let raf = 0;
  let last = 0;
  let stopped = false;

  const stop = () => {
    stopped = true;
    cancelAnimationFrame(raf);
    host.style.removeProperty('--tnova-glow');
  };

  const tick = (ts) => {
    if (stopped) return;
    raf = requestAnimationFrame(tick);
    if (document.hidden || video.paused) return;
    if (ts - last < 1000 / fps) return;
    last = ts;
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const color = glowColor(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
      if (color) host.style.setProperty('--tnova-glow', color);
    } catch {
      stop(); // z. B. Taint in exotischen Fällen
    }
  };

  raf = requestAnimationFrame(tick);
  return stop;
}

// Fügt Speed- und PiP-Button in die Control-Bar ein (idempotent).
export function mountPlayerExtras(video, controls, opts = {}) {
  if (!video || !controls) return false;
  if (controls.querySelector('[data-tnova-btn="speed"]')) return true;

  const anchor =
    controls.querySelector('[data-a-target="player-settings-button"]')?.parentElement?.parentElement ??
    controls.lastElementChild;
  if (!anchor) return false;

  const make = (id, label, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.tnovaBtn = id;
    b.textContent = label;
    b.title = label;
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick(b);
    });
    return b;
  };

  if (opts.speed) {
    const speedBtn = make('speed', formatSpeed(video.playbackRate || 1), (btn) => {
      video.playbackRate = nextSpeed(video.playbackRate || 1);
      btn.textContent = formatSpeed(video.playbackRate);
    });
    // Wenn Twitch selbst die Rate ändert (Settings-Menü), Label nachziehen.
    video.addEventListener('ratechange', () => {
      speedBtn.textContent = formatSpeed(video.playbackRate);
    });
    anchor.appendChild(speedBtn);
  }

  if (opts.pip) {
    const pipBtn = make('pip', 'PiP', async () => {
      try {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else await video.requestPictureInPicture();
      } catch (err) {
        console.warn('[Twitch Nova] PiP nicht möglich', err);
      }
    });
    video.addEventListener('enterpictureinpicture', () => { pipBtn.dataset.active = '1'; });
    video.addEventListener('leavepictureinpicture', () => { delete pipBtn.dataset.active; });
    anchor.appendChild(pipBtn);
  }

  return true;
}
