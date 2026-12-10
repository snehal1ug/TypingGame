# TypeForge — Multi-Mode Typing Game

A premium, zero-dependency, single-file typing application built with pure vanilla HTML, CSS, and JavaScript. No frameworks, no build-time runtime libraries, no network calls. Works fully offline.

![Modes](https://img.shields.io/badge/modes-9-brightgreen) ![Deps](https://img.shields.io/badge/dependencies-0-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎮 Play now

**https://snehal1ug.github.io/TypingGame/**

No install needed — opens straight in the browser, works offline after first load.

![TypeForge Practice mode](docs/screenshot-practice.png)

## Try it

Open `Typeforge-Multi-Mode-Typing.html` (or `index.html`) in any modern browser. No install, no server, no internet required.

## Game modes

| Mode | Description |
|---|---|
| **Practice** | Easy / Medium / Hard paragraphs with topic selection |
| **Time Attack** | 15s / 30s / 60s high-intensity sprints |
| **Falling Words** | Arcade mode: 10 lives, stage progression, speed scaling, word destruction |
| **Code Sprint** | Real syntax snippets: JS, Python, React, HTML/CSS, C++ |
| **Quote Rush** | Famous quotes with author signatures |
| **Custom** | Paste your own text, multiline supported |
| **Ghost Race** | Side-by-side race vs an AI bot (40–120 WPM) or your personal best |
| **Blind Typing** | Text masked with dots until you submit |
| **IELTS Academy** | Exam prep with IELTS + PTE modules and stage progression |

## Core engine

- Character-level typing with live per-character highlighting (correct / incorrect / pending) and a blinking neon cursor
- Real-time **WPM**, **CPM**, **Raw WPM**, and **Accuracy %** using high-precision `performance.now()` timing
- High-DPI HTML5 Canvas WPM progression chart in the results modal
- Interactive QWERTY virtual keyboard with press and error feedback
- Web Audio API synthesizer: key clicks, error buzz, level-up, and victory fanfare (toggleable)
- Round-trip progress bar and smooth auto-scrolling line buffer
- Strict mode (block proceeding past mistakes), Caps Lock warning
- High scores persisted per mode and difficulty via `localStorage`; confetti celebration on personal bests
- Keyboard controls: `Esc` pause/close, `Enter` continue, `Space + S` restart

## Development

The canonical source lives in `src/typeforge.html` and imports pure game logic from `src/typeforge-core.js`. Generated deliverables (`index.html` and `Typeforge-Multi-Mode-Typing.html`) inline that module for a self-contained download.

```bash
npm install     # no deps, but sets up scripts
npm test        # dependency-free logic regression tests (node:test)
npm run check   # static checks + verifies generated files match source (no writes)
npm run build   # regenerate both deliverables from source
npm run validate# tests + non-writing source/output checks
```

CI runs `npm run validate` on Node.js 22 via GitHub Actions.

## Accessibility

- ARIA labels and `aria-pressed` state on icon and pause buttons
- Labelled hidden typing input
- Keyboard-operable mode tabs and controls

## Project layout

```
src/typeforge.html          Canonical single-file source
src/typeforge-core.js       Pure logic module (metrics, timing, falling words, progress)
index.html                  Generated standalone deliverable
Typeforge-Multi-Mode-Typing.html  Generated standalone deliverable
test/core.test.js           Unit tests
build.mjs                   Build + parity checker
.github/workflows/validate.yml    CI
```

## Verification

All 9 modes are covered by a live Playwright browser smoke test (Chrome): mode switching, live typing metrics, falling-word destruction, ghost/bot pace tracking, blind-typing masking, and academy stage completion with persisted progress.
