# Selektor-Vertrag

Verifiziert am **04.12.2026** gegen `https://www.twitch.tv/bastighg` mit Firefox 161.
Alles hier ist live geprüft (`querySelectorAll().length > 0`). Alles andere ist „best effort".

## Chat

| Zweck | Selektor | Anmerkung |
|---|---|---|
| Nachricht | `[data-a-target="chat-line-message"]` | Klasse `chat-line__message`, Attribut `data-a-user` |
| Scrollbereich | `[data-a-target="chat-scroller"]` | `overflow-y: auto` |
| Zeilenliste | `[data-test-selector="chat-scrollable-area__message-container"]` | |
| Chat-Shell | `.chat-shell`, `[data-test-selector="chat-room-component-layout"]` | |
| Header | `[data-test-selector="chat-room-header-label"]` | |
| Nachrichtentext | `[data-a-target="chat-line-message-body"]` → `.text-fragment` / `[data-a-target="chat-message-text"]` | |
| Username | `.chat-author__display-name[data-a-target="chat-message-username"]` | Inline-`color` = Userfarbe |
| Badge | `[data-a-target="chat-badge"] img.chat-badge` | |
| Mention | `.mention-fragment`, `[data-a-target="chat-message-mention"]` | |
| Gelöscht | `.chat-line__message--deleted-notice`, `[data-a-target="chat-deleted-message-placeholder"]` | |
| Eingabe | `[data-test-selector="chat-input"]`, `.chat-wysiwyg-input-box` | |
| Senden | `[data-a-target="chat-send-button"]` | |

## Player

| Zweck | Selektor | Anmerkung |
|---|---|---|
| Wrapper | `[data-a-target="video-player"]` (`.video-player`) | **bereits `position: absolute`** — Position nicht überschreiben, sonst kollabiert der Player auf Höhe 0 |
| Video | `.video-player__container video` | nicht im Shadow-DOM |
| Container | `.video-player__container` | |
| Controls | `[data-a-target="player-controls"]` | `data-a-visible="true|false"`, `position: absolute` |
| Buttons | `[data-a-target="player-play-pause-button"]`, `player-mute-unmute-button`, `player-volume-slider`, `player-settings-button`, `player-fullscreen-button` | 10 Buttons insgesamt |
| Layout | `.persistent-player`, `.video-player__overlay` | |

## Seiten-Chrome

`nav.top-nav`, `.top-nav__menu`, `[data-test-selector="side-nav"]`, `[data-a-target="side-nav-bar-collapsed"]`, `.channel-root`, `.channel-root__info`, `.channel-info-content`, `.root-scrollable`.
Theme-Zustand: `body.dark-theme`, `html.tw-root--theme-dark`.

## Nicht verwenden

`Layout-sc-*`, `InjectLayout-*`, `Sc*`, `ButtonIconFigure-*` — das sind gehashte CSS-Modul-Klassen, die sich mit jedem Deploy ändern.

## Re-Check (Konsole auf einem Live-Kanal)

```js
console.table({
  chatLines: document.querySelectorAll('[data-a-target="chat-line-message"]').length,
  chatScroller: document.querySelectorAll('[data-a-target="chat-scroller"]').length,
  chatInput: document.querySelectorAll('[data-test-selector="chat-input"]').length,
  player: document.querySelectorAll('[data-a-target="video-player"]').length,
  controls: document.querySelectorAll('[data-a-target="player-controls"]').length,
  video: document.querySelectorAll('.video-player__container video').length,
  nav: document.querySelectorAll('nav.top-nav').length,
});
```

Erwartung auf einer Kanal-Seite: `chatScroller`, `player`, `controls`, `video`, `nav` jeweils ≥ 1, `chatLines` > 0.

Zusätzlich prüfen, dass der Player Höhe hat (der historische Regressionstest):

```js
Math.round(document.querySelector('[data-a-target="video-player"]').getBoundingClientRect().height)
```

Erwartung: > 200. `0` heißt: eine CSS-Regel überschreibt die Position/Größe des Players.

## Twitch-CSP

`curl -sS -D - -o /dev/null https://www.twitch.tv/ | grep -i content-security` → keine Ausgabe.
Deshalb funktioniert das injizierte `<style>`; würde Twitch eine CSP mit `style-src` ohne `'unsafe-inline'` einführen, müsste man auf eine Extension mit `content_scripts.css` wechseln.
