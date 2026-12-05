# TypeForge - High-Performance Multi-Mode Typing Game

## Project Overview
TypeForge is a premium, zero-dependency, single-file typing application (`index.html` & `Typeforge-Multi-Mode-Typing.html`) engineered for speed, visual excellence, and complete offline capability.

## Architectural Objectives
1. **Zero External Dependencies**: 100% self-contained in standard single HTML file. No external frameworks (React/Tailwind runtime), no CDN JS libraries, no external media assets.
2. **Ultra-Fast & Lightweight Engine**: Direct DOM & HTML5 Canvas manipulation achieving 60fps animations and sub-1ms keypress latency.
3. **Premium Cyberpunk Glassmorphism UI**: Curated dark theme (`#06070d`), neon cyan (`#22d3ee`) and violet (`#8b5cf6`) accents, glassmorphic backdrop filters, custom scrollbars, and interactive micro-animations.

---

## Included Game Modes

| Mode | Identifier | Description | Controls & Modifiers |
|---|---|---|---|
| **Practice** | `practice` | Easy, Medium, and Hard paragraphs | Difficulty toggle (Easy/Med/Hard), Live WPM |
| **Time Attack** | `timeattack` | High-intensity sprint | 15s / 30s / 60s sprint duration timer |
| **Falling Words** | `falling` | Arcade style falling words | 3 Lives (♥), level progression, speed scaling, word explosions |
| **Code Sprint** | `code` | Real syntax snippets | JS, Python, React, HTML/CSS, C++ languages |
| **Quote Rush** | `quote` | Famous quotes & wisdom | Quotes with author signatures |
| **Custom** | `custom` | Custom user text | Text editor modal, multiline support |
| **Ghost Race (Bonus)** | `ghost` | Side-by-side pace race | AI Ghost bot (40 / 60 / 80 / 100 / 120 WPM) or Personal Best ghost |
| **Blind Typing (Bonus)** | `blind` | Stealth muscle-memory test | Text masked with dots `•` until submitted |

---

## Core Engine Features

1. **Character-Level Typing Engine**:
   - Precise character rendering: Correct (`emerald`), Incorrect (`red`), Pending (`subtle gray`).
   - Blinking neon cursor with smooth positional translation.
   - Smooth auto-scrolling line buffer for long paragraphs.
   - Live progress bar indicator.

2. **Metrics & Performance Tracking**:
   - Real-time **WPM** (Words Per Minute: `(correct_chars / 5) / (time_in_mins)`).
   - Real-time **Accuracy %** (`correct_chars / total_typed_chars * 100`).
   - Real-time **CPM** (Characters Per Minute) and Raw WPM.
   - High-precision timing using `performance.now()`.

3. **Results Modal & Interactive Analytics**:
   - High-DPI HTML5 Canvas line graph showing WPM progression over time with cubic bezier curves and neon gradient fill.
   - Session breakdown: Net WPM, Raw WPM, Accuracy %, Errors count, Time taken.
   - High score persistence per mode & difficulty using browser `localStorage`.
   - **Confetti Engine**: Fullscreen canvas particle physics system triggering on Personal Best (PB).

4. **Visual & Audio Feedback Systems**:
   - **Interactive Virtual Keyboard**: QWERTY keyboard layout highlighting pressed keys, error flashes, spacebar, shift keys.
   - **Web Audio API Synthesizer**: Custom sound synth generating mechanical key clicks, error buzz, level-up sound, and victory fanfare (with sound toggle button).
   - **Caps Lock Warning**: Real-time warning badge when Caps Lock modifier key is active.
   - **Strict Mode Toggle**: Option to prevent proceeding past incorrect characters.

5. **Keyboard Hotkeys & Controls**:
   - `Tab + Enter` or `Cmd/Ctrl + Enter`: Instant session restart.
   - `Esc`: Close modals.
   - Automatic input refocusing on typing keypress.

---

## Verification & Build Plan
- Validate functionality of all 8 game modes in Chrome/Safari/Firefox engine.
- Verify sound synth toggle, local storage persistence, responsive keyboard UI, and canvas confetti.
- Deliver as a single pure vanilla HTML download (`Typeforge-Multi-Mode-Typing.html` and `index.html`).
