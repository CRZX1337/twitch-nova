# Twitch Nova

Ein Userscript, das twitch.tv aufgeräumter und moderner aussehen lässt: eigene Farbpalette, ruhigeres Seiten-Chrome, ein aufgeräumter Player mit Ambient-Glow und ein Chat mit Timestamps und Gruppierung. Läuft in **Firefox** (Tampermonkey oder Violentmonkey), ohne Signierung und ohne Store.

## Installation

1. [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) oder [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/) installieren.
2. `dist/twitch-nova.user.js` öffnen — Tampermonkey bietet die Installation an. Alternativ: Dashboard → „+“ → Inhalt der Datei einfügen → Speichern.
3. twitch.tv neu laden. Unten rechts erscheint ein kleiner „N“-Knopf.

> **Auto-Update:** `@updateURL`/`@downloadURL` im Header zeigen auf `github.com/USER/twitch-nova`. Nach dem Anlegen eines eigenen Repos `USER` in `build.mjs` ersetzen und neu bauen — sonst schlägt nur die Update-Prüfung fehl, das Skript läuft trotzdem.

![Vorschau](docs/preview.png)

**Tastenkürzel:** `Alt + Shift + T` öffnet/schließt das Einstellungs-Panel.

## Was es macht

| Bereich | Änderung |
|---|---|
| Theme | Drei Paletten (Aurora, Midnight, Mono), freie Akzentfarbe, Radius-Regler — umgesetzt über Twitchs eigene CSS-Tokens |
| Chrome | Top-Nav mit Blur und flacherer Höhe, Karten mit Rahmen, ruhige Scrollbars, sichtbarer Fokusring |
| Chat | Zeilen-Rhythmus, Badges in einheitlicher Größe, Hover-Fläche, Mention-Highlight, gelöschte Nachrichten gedimmt, aufgeräumte Eingabezeile |
| Chat-Extras | Timestamps (nur für neu eintreffende Zeilen), Gruppierung aufeinanderfolgender Nachrichten desselben Autors, optional kompakt ohne Wiederholung des Namens |
| Player | Abgerundete Ecken + Schatten, Control-Bar mit Blur, Ambient-Glow aus den Videofarben, Speed-Button (0,5×–2×), PiP-Button |

**Bewusst nicht enthalten:** Werbeblockierung, Twitch-API-Zugriffe, Automatisierung, Datensammlung. Das Skript ändert ausschließlich Darstellung und fügt zwei eigene Player-Buttons hinzu.

## Einstellungen

Gespeichert in `localStorage` unter `tnova.settings.v1` (pro Twitch-Origin). Das Panel schreibt sofort, ein Reload ist nicht nötig.

| Schlüssel | Default | Wirkung |
|---|---|---|
| `theme` | `aurora` | Palette: `aurora`, `midnight`, `mono` |
| `accent` | `#7c5cff` | Akzentfarbe (Buttons, Fokus, Mentions) |
| `radius` | `12` | Eckenradius in px (0–20) |
| `chat.timestamps` | `true` | Uhrzeit links vor jeder neuen Zeile |
| `chat.grouping` | `true` | Folgezeilen gleicher Autoren enger |
| `chat.compact` | `false` | In Folgezeilen den Namen ausblenden |
| `player.glow` | `true` | Ambient-Glow aus Videofarben |
| `player.speedControls` | `true` | Speed-Button in der Control-Bar |
| `player.pipButton` | `true` | Picture-in-Picture-Button |
| `layout.compactNav` | `true` | Top-Nav flacher |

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
