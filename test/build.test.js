import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

test('build erzeugt ein gültiges Userscript', () => {
  execFileSync('node', ['build.mjs'], { stdio: 'pipe' });
  const out = readFileSync('dist/twitch-nova.user.js', 'utf8');
  assert.match(out, /^\/\/ ==UserScript==/);
  assert.match(out, /\/\/ @match\s+https:\/\/www\.twitch\.tv\/\*/);
  assert.match(out, /\/\/ @run-at\s+document-start/);
  assert.match(out, /\/\/ @grant\s+none/);
  assert.ok(!out.includes('@import'), 'CSS muss inline sein');
  assert.ok(out.length > 1000, 'Bundle darf nicht leer sein');
});

// Regression: Twitch positioniert .video-player selbst (absolute/inset:0).
// Ein eigenes position:relative|static auf dem Element lässt den Player auf Höhe 0 kollabieren.
test('Player-Position wird nicht überschrieben', () => {
  const css = readFileSync('src/styles/player.css', 'utf8');
  const offender = /\[data-a-target="video-player"\]\s*\{[^}]*position:\s*(relative|static)/.test(css);
  assert.equal(offender, false, 'kein position:relative/static auf [data-a-target="video-player"]');
});
