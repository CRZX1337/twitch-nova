# Twitch Nova

[![build](https://github.com/CRZX1337/twitch-nova/actions/workflows/build.yml/badge.svg)](https://github.com/CRZX1337/twitch-nova/actions/workflows/build.yml)
[![install](https://img.shields.io/badge/install-userscript-8b5cf6)](https://raw.githubusercontent.com/CRZX1337/twitch-nova/main/dist/twitch-nova.user.js)
[![version](https://img.shields.io/github/package-json/v/CRZX1337/twitch-nova)](package.json)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Ein Userscript, das twitch.tv aufgeräumter und moderner aussehen lässt: eigene Farbpalette, ruhigeres Seiten-Chrome, ein aufgeräumter Player mit Ambient-Glow und ein Chat mit Timestamps und Gruppierung. Läuft in **Firefox** (Tampermonkey oder Violentmonkey), ohne Signierung und ohne Store.

## Installation

1. [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) oder [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/) installieren.
2. **[twitch-nova.user.js installieren](https://raw.githubusercontent.com/CRZX1337/twitch-nova/main/dist/twitch-nova.user.js)** — Tampermonkey zeigt den Installationsdialog. Alternativ die Datei `dist/twitch-nova.user.js` aus diesem Repo öffnen.
3. twitch.tv neu laden. Unten rechts erscheint ein kleiner „N“-Knopf.

### Auto-Update

Der Header enthält `@updateURL` und `@downloadURL` auf
`raw.githubusercontent.com/CRZX1337/twitch-nova/main/dist/twitch-nova.user.js`.
Tampermonkey prüft das automatisch (Standard: täglich) und aktualisiert, sobald `@version` steigt.

- **Wichtig:** Damit ein Update ankommt, muss `version` in `package.json` erhöht werden. Kurzform: `npm version patch` (oder `minor` / `major`), dann bauen und pushen.
- Jeder Push auf `main`, der `src/` betrifft, lässt GitHub Actions (`npm test` + `npm run build`) das `dist/` neu bauen und committen — die installierte Kopie bleibt so auf dem Stand der Quellen.
- Wer eine bestimmte Version will: `https://raw.githubusercontent.com/CRZX1337/twitch-nova/v1.0.0/dist/twitch-nova.user.js`.

![Vorschau](docs/preview.png)

**Tastenkürzel:** `Alt + Shift + T` öffnet/schließt das Einstellungs-Panel.

## Was es macht

| Bereich | Änderung |
|---|---|
| Layout | Echter Rand um den Player (12 px zu Nav, Sidebar und Chat) — Twitch klebt ihn sonst bündig an alle Kanten. Chat wird zur eigenen Karte mit 14 px Radius. |
| Theme | **Aus der Akzentfarbe abgeleitet**: Flächen, Rahmen und Sekundärtext bekommen den Farbton des Akzents (HSL), Tiefe bleibt dunkel. Ein Regler für Radius, kein Paletten-Dropdown mehr. |
| Chrome | Top-Nav mit Blur und Haarlinie, Suchfeld als Pill, Sidebar-Hover, Karten mit Rahmen, dunkle Formularelemente (`color-scheme: dark`), ruhige Scrollbars, sichtbarer Fokusring |
| Chat | Eigene Karte, Zeilen-Padding 4/8 px, Hover-Fläche, Mentions im Akzent, gelöschte Nachrichten gedimmt, Eingabe mit Fokusring, Send-Button im Akzent |
| Popover | Twitchs eigene Menüs (Chat-Einstellungen, Player-Menü, Kontextmenüs) bekommen unsere Fläche, 12 px Radius und Akzent für aktive Einträge |
| Player | 14 px Radius + Haarlinie, Ambient-Glow (Licht aus der Akzentfarbe im Rahmen), Control-Bar mit Blur und runden Buttons |

**Bewusst nicht enthalten:** Werbeblockierung, Twitch-API-Zugriffe, Automatisierung, Datensammlung und eigene Chat-Features (Timestamps, Gruppierung, Kompakt) sowie eigene Player-Buttons — Twitch kann das selbst, doppelte Bedienelemente verwirren nur.

## Ambient-Glow: warum aus der Akzentfarbe

Die Videofarben lassen sich **in Firefox nicht auslesen**: Twitch liefert den Stream über MSE von einem fremden Host, der Canvas ist damit getaintet und `getImageData()` wirft `SecurityError`. Ein Farb-Sampling wäre dort tot. Der Glow ist deshalb ein reiner CSS-Layer im 12-px-Rahmen um den Player (`radial-gradient` mit der Akzentfarbe) — funktioniert überall, kostet keinen Frame und reagiert auf die Akzentfarbe.

## Einstellungen

**Wo:** unten rechts im Chat auf das Zahnrad (Chat-Einstellungen) — ganz unten im Popover steht die Sektion „Twitch Nova“. Kein schwebender Button mehr. `Alt`+`Shift`+`T` öffnet dasselbe Popover.

Gespeichert in `localStorage` unter `tnova.settings.v4` (pro Twitch-Origin). Änderungen greifen sofort.

| Schlüssel | Default | Wirkung |
|---|---|---|
| `accent` | `#8b5cf6` | Akzentfarbe — bestimmt auch den Farbton aller Flächen |
| `radius` | `14` | Eckenradius in px (0–20) für Player, Chat, Karten |
| `glow` | `true` | Ambient-Glow im Rahmen um den Player |

## Selbsttest

Wenn etwas nicht greift, in der Konsole auf twitch.tv:

```js
__tnova.diag()
```

Gibt Version, aktive Klassen, Player-Größe/-Radius/-Padding, Chat-Radius, gespeicherte Settings und `color-scheme` aus — plus eine Kurzfassung als Konsolen-Tabelle.

## Entwicklung

```bash
npm install
npm test            # 17 Tests (node --test + jsdom)
npm run build       # dist/twitch-nova.user.js
npm run watch       # baut bei jeder Änderung neu
npm run verify      # test + build + syntax check
```

Nach dem Build die Datei in Tampermonkey neu einfügen (oder den Inhalt im Editor ersetzen). Quellen liegen in `src/`, nie `dist/` direkt bearbeiten.

```
src/
  main.js              Einstieg: CSS injizieren, Einstellungen anwenden, ein Scan-Loop
  core/settings.js     Defaults + toleranter Merge + Persistenz
  core/router.js       SPA-Routen (channel/vod/clip/directory)
  core/dom.js          throttle, once, Selektor-Helfer
  features/chat.js     Attribute für Timestamps/Gruppierung
  features/player.js   Speed-Zyklus, Glow-Loop, Zusatzbuttons
  features/panel.js    Einstellungs-Panel
  styles/*.css         Tokens, Chrome, Chat, Player, Panel
```

### Wie es funktioniert

1. Beim `document-start` wird ein `<style>` mit allen CSS-Dateien eingehängt und `<html>` bekommt die Klasse `tnova` plus Theme-/Feature-Klassen.
2. Der Look kommt fast vollständig aus CSS: Twitchs eigene Variablen (`--color-background-*`, `--border-radius-*`) werden überschrieben.
3. Ein gedrosselter `MutationObserver` (250 ms) erledigt den Rest: Buttons einhängen, Glow starten, Chatzeilen mit Attributen versehen. Alles idempotent, damit Kanalwechsel in der SPA sauber durchlaufen.
4. Chat-Timestamps sind **Attribute**, keine eingefügten Knoten — CSS rendert sie über `::before`. Dadurch überlebt die Dekoration React-Renderings.

## Wenn etwas kaputt aussieht

Twitch ändert sein DOM regelmäßig. Der verifizierte Selektor-Vertrag steht in [`docs/SELECTORS.md`](docs/SELECTORS.md) — dort auch das Snippet, mit dem man die Hooks in der Konsole prüft.

Schnelltest in der Konsole:

```js
window.__tnovaScanMs          // Dauer des letzten Scans in ms (< 10 ist gut)
document.querySelectorAll('[data-tnova-btn]').length   // 2 auf Kanal-Seiten
```

## Lizenz

MIT.
