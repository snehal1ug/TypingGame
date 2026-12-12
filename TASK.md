# TypeForge Task Tracker

## Now (in progress)

- No active implementation task. **N3 is next.**

## Done

- [x] **Hosted release freshness (Dec 12, 2026):** page navigations now use the
      network before the service-worker cache, preventing a prior Pages release from
      masking newly deployed game logic. Offline navigation still falls back to the
      cached shell, and controller changes reload only outside active typing sessions
      (never for the first installation). Bumped the app shell to `typeforge-v7` and
      regenerated both HTML files. Verified with a deliberately stale cached document:
      online navigation recovered the current IELTS-unlocked release, offline reload
      retained it, and only the v7 cache remained.

- [x] **IELTS Academy level selection (Dec 12, 2026):** IELTS stages 1–9 are now
      freely selectable while PTE retains sequential progression. The shared academy
      gate now permits every IELTS band, so each existing button handler updates the
      active stage and loads that band's passage instead of returning a lock notice.
      Session resets also clear transient pressed-key styling immediately. Rebuilt
      both HTML files and bumped the app-shell cache to `typeforge-v6`. Verified the
      target download directly in Chromium with real clicks on all nine levels:
      correct active highlight and stage passage, preserved IELTS Academy selection,
      unobstructed hit targets, and clean input/cursor/WPM/accuracy/timer/key resets.
      PTE stage 2 remained locked in its regression check; zero page errors.

- [x] **Mode selector overflow and alignment (Dec 12, 2026):** the nine-mode row now
      shares the typing arena's centered 920 px boundary, with fixed-size pills,
      native touch scrolling, hidden scrollbars, directional edge fades, and desktop
      chevrons. Vertical wheel input scrolls horizontally only when the row can move
      in that direction; chevron, resize, selection, and keyboard-focus paths update
      the overflow state and reveal the active/focused pill. Regenerated both HTML
      deliverables and bumped the app-shell cache to `typeforge-v5`. Verified the
      generated `index.html` in Chromium: initial right affordance, dynamic boundary
      states, chevron and wheel deltas, eight ArrowRight steps to PTE Academy, real
      touch swipes to the final pill, exact arena alignment at 1280/375 px, and zero
      page errors.

- [x] **Header branding overlap (Dec 12, 2026):** the TF logo keeps a fixed 34 px
      flex basis; TypeForge has its own cyan/violet 3D card and the IELTS + PTE
      subtitle has a separate violet glass card. All three are direct top-left brand
      elements, with no shared text-card wrapper; non-shrinking cards wrap without
      colliding, and narrow layouts reduce nonessential header content. Regenerated
      both standalone HTML files and bumped the app-shell cache to `typeforge-v4`.
      Verified the downloadable `Typeforge-Multi-Mode-Typing.html` directly through
      `file://` in Chromium at 1440, 1024, 768, 375, and 320 px: distinct logo/title/
      subtitle bounds, visible independent card styling, contained header bounds,
      and no page errors.

- [x] **N2. Installable PWA (Dec 12, 2026):** separate root `manifest.webmanifest`,
      `sw.js`, and 192/512/maskable icons; theme-color and Apple touch-icon metas.
      Hosted copies register the service worker, while the downloadable single HTML
      continues to work directly from `file://`. Verified with `npm run validate`
      (12 tests plus syntax/safety/output-parity checks) and Chromium: manifest and
      all icons loaded at their declared sizes, `typeforge-v1` controlled the page,
      and an offline reload rendered all nine modes with no page errors.

- [x] **N1 Session history (Dec 11, 2026, commit `9e3bf8d`):** last 20 sessions in
      `localStorage` (`typeforge_history`), violet trend sparkline (last 10 runs in the
      current mode) + delta hint in the results modal. Core helpers unit-tested (12 pass),
      verified live in browser.

- [x] **T1-T5 (Dec 10, 2026): OG/Twitter metas, mobile notice, rebuild, browser check,
      committed + pushed as `004ee5d`.** Verified: zero console errors; banner hidden on
      desktop, shown on a fresh mobile-sized load, dismiss works.
- [x] Inline SVG data-URI favicon (kills the 404 console error)
- [x] MIT `LICENSE` file (repo was public with no license: all rights reserved by default)
- [x] README screenshot at `docs/screenshot-practice.png`
- [x] GitHub Pages deploy job chained behind `npm run validate` in
      `.github/workflows/validate.yml`, so a failing push never goes live

## Next up (proposed, not started)

- [ ] **N3. Named custom passage library** — replace the single
      `typeforge_custom_text` blob with a saved, named list.
- [ ] **N4. Cross-browser smoke test** — Safari and Firefox, focused on
      `backdrop-filter` and Web Audio autoplay policy (Chrome-only tested so far).
- [ ] **N5. Share result** — copy-to-clipboard result card (mode, WPM, accuracy).
- [ ] **N6. Accessibility pass** — screen-reader announcements for progress and errors
      around the hidden-input typing pattern.

## Architecture notes

- **Browser entrypoint:** root `index.html` is the deployable standalone app;
  `Typeforge-Multi-Mode-Typing.html` is a byte-identical downloadable copy. Both are
  generated and contain inline HTML, CSS, and JavaScript with no runtime dependencies.
- **Canonical source:** `src/typeforge.html` owns the DOM, state, rendering, events,
  audio, animation, and storage wiring. Its module script imports pure metrics,
  timing, falling-word, history, and academy-progress helpers from
  `src/typeforge-core.js`.
- **Build path:** `npm run build` runs `build.mjs`, strips the core import/export
  syntax, inlines the core, and regenerates both root HTML files. `npm run check`
  validates syntax/safety rules and generated-output parity without writing files.
- **Startup:** the script caches DOM references, initializes the virtual keyboard,
  loads history and academy progress, restores the exam module, builds mode controls,
  then calls `resetSession()` to choose content and focus the input.
- **Main typing loop:** hidden-input edits start a `performance.now()` timer, update
  `state.typedInput`, render per-character correctness, recompute metrics/progress,
  and finish when the target length is reached. The 100 ms timer also records WPM
  samples, advances the ghost bot, and enforces Time Attack expiry.
- **Special engines:** Falling Words uses `requestAnimationFrame`, exact-word matches,
  lives, and cadence-driven speed/spawn stages. Academy converts accuracy, speed, and
  errors into a mark; 70+ clears and persists a stage. Other modes primarily vary
  content, masking, duration, or opponent progress.
- **Persistence:** guarded `localStorage` stores per-module/mode/option best scores,
  the 20-run history, custom text, mute preference, exam module, and academy stages.
- **Offline path:** hosted pages register `sw.js`, which pre-caches the shell and uses
  cache-first responses with background refreshes. Direct file downloads skip service
  worker registration and remain self-contained.

## Notes

- Canonical source: `src/typeforge.html`. Root `index.html` and
  `Typeforge-Multi-Mode-Typing.html` are generated; never hand-edit them.
- `npm test` (core logic) and `npm run check` (non-writing source checks) must pass
  before any commit that touches the source.
