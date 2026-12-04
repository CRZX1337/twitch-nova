// Twitch ist eine SPA: Pfad-Parsing statt Seiten-Reload.
const CHANNEL = /^\/[A-Za-z0-9_]{3,25}\/?$/;

export function routeFromPath(pathname = location.pathname) {
  const p = pathname || '/';
  if (/^\/(directory|search)(\/|$)/.test(p)) return 'directory';
  if (/^\/videos\/\d+/.test(p)) return 'vod';
  if (/^\/[A-Za-z0-9_]{3,25}\/clip\//.test(p)) return 'clip';
  if (CHANNEL.test(p)) return 'channel';
  return 'other';
}
