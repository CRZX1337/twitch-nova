// Baut dist/twitch-nova.user.js: Userscript-Header + gebündeltes JS + inline CSS.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const pkg = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));
const watch = process.argv.includes('--watch');

const REPO = 'CRZX1337/twitch-nova';
const BASE = `https://github.com/${REPO}`;
const RAW = `https://raw.githubusercontent.com/${REPO}/main/dist/twitch-nova.user.js`;

const banner = `// ==UserScript==
// @name         Twitch Nova
// @namespace    ${BASE}
// @version      ${pkg.version}
// @description  ${pkg.description}
// @author       CRZX1337
// @homepageURL  ${BASE}
// @supportURL   ${BASE}/issues
// @icon         https://raw.githubusercontent.com/${REPO}/main/docs/icon.svg
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    ${RAW}
// @downloadURL  ${RAW}
// ==/UserScript==
`;

const options = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['firefox115'],
  outfile: 'dist/twitch-nova.user.js',
  banner: { js: banner },
  define: { __TNOVA_VERSION__: JSON.stringify(pkg.version) },
  loader: { '.css': 'text' }, // CSS als String importieren
  legalComments: 'none',
  logLevel: 'info',
};

if (watch) {
  const { context } = await import('esbuild');
  const ctx = await context(options);
  await ctx.watch();
  console.log('[build] watch aktiv');
} else {
  await mkdir('dist', { recursive: true });
  await build(options);
  const size = (await readFile('dist/twitch-nova.user.js')).length;
  console.log(`[build] dist/twitch-nova.user.js (${(size / 1024).toFixed(1)} kB)`);
}
