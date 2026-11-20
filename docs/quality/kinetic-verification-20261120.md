# Kinetic local product verification, 20 November 2026

Unreleased isolated branch `codex/kinetic-product-polish` in `/Users/sammii/development-worktrees/kinetic-product-polish`. Main checkout was clean when inspected and was left untouched. Environment files were excluded. This is a local animation tool with no backend/provider/database workflow invoked.

## Grounded repairs

The previous countdown changed its displayed 5/10/30-second starting number but always sprang the progress value straight to zero. Its duration controls did not control elapsed time. It now derives progress from monotonic elapsed time, catches up after throttled callbacks and resets when duration changes. The ring and numeric display share that progress.

The 25 actual studies now have search, category controls, empty-state recovery and named permanent section links. Previews initialise on first approach instead of starting every animation immediately. System reduced-motion preferences are passed to MotionConfig, with an optional further reduction setting. This does not claim that every JavaScript timing or opacity effect is paused.

- Spring parameters have accessible labels, and the ball supports arrow-key pulls and Enter/Space release.
- Swipe cards have a dismiss button and an announced remaining count. Drag-reorder rows have labelled move buttons with bounded movement. Flip cards are real pressed-state buttons with the hidden face removed from the accessibility tree.
- Tabs use selected states, relationships and arrow/Home/End focus movement. Accordion controls expose expanded state and panel relationships.
- The dock uses named Lucide controls, keyboard focus/selection and a contained horizontal scroll region. Flip/gesture card sizes and control grouping accommodate narrower stages.
- Timer cleanup prevents scramble, typewriter, toast and particle callbacks outliving their demonstration. Typewriter has a pause control. Notification messages are explicitly local samples rather than real activity.
- Typed arrows, counters, check marks, drag grips, dock emoji and the toast close glyph now use Lucide. SVG paths used for diagrams and visual demonstrations remain actual content.
- Focus rings and 44px minimum control heights are shared. Fonts use system stacks, so the production build does not require a Google Fonts request.

## Source and automated evidence

Baseline, re-scanned directly from committed source: five blocking icon findings and eight icon-data review candidates. Final guard: zero blocking findings and zero review candidates. Guard and its eleven regression tests are included in normal lint/check scripts without exemptions.

Fourteen tests pass: eleven shared icon-guard regressions plus three meaningful control regressions covering selected countdown duration, boundary/throttling behaviour and immutable bounded keyboard reorder. TypeScript, ESLint and the static production build pass. Dependency audit reports zero vulnerabilities with Next/ESLint config 16.4.6 and the existing Framer Motion major.

## Actual browser evidence

Production preview on `127.0.0.1:4822`, confirmed title Kinetic before proof. Only an independent agent tab was used. Other reserved preview ports and portfolio tab were left untouched.

- Desktop viewport 1144px and phone viewport 390px have no horizontal page overflow. Search for countdown, dock, reorder, 3D flip and animated tabs each found the intended study. Offscreen examples remained labelled as deferred rather than rendered as empty demos.
- A real five-second countdown showed Running3 with Start disabled at 2.105 seconds, then Stopped0 with Start enabled at 5.260 seconds. This verifies rendered timing as well as the pure elapsed-time regression.
- Enter flipped the first phone card to its back face and exposed pressed=true. The front disappeared from the accessibility tree. ArrowRight moved tab selection and focus from Spring to Tween.
- Enter on the move-up control moved Spring physics ahead of Drag to reorder. The first check exposed lost focus when its up control became disabled. The final build preserves focus on the moved row, confirmed as Reorder Spring physics.
- Keyboard selection of Settings in the phone dock exposed right-edge clipping after magnification. The final build centres focused controls in a correctly sized scroll region with room at its end. Final Settings right edge 325.5px stays inside the stage right edge 345px, with page width 390px.
- Viewport reset and confirmed 1144px, then browser handed back to the portfolio agent. Other tabs were not claimed or modified.

Actual local, unreleased screenshots in `.codex-artifacts`, excluded from code commits:

- `kinetic-desktop-gallery.jpg`: actual 1144px gallery with spring and layout studies.
- `kinetic-phone-gallery.jpg`: actual 390px discovery controls and gallery.
- `kinetic-phone-dock.jpg`: final 390px dock after selecting Settings by keyboard.
- `kinetic-phone-reorder.jpg`: final 390px reordered list with focus retained on the moved row.

These are local tool states, not deployed screenshots.

## Limits

The countdown was sampled for a five-second run; longer background-tab behaviour and every duration/interaction combination were not exhaustively timed. Filter changes reset a removed demo's local state. First-view deferral retains a demo once visited, so it is not a complete long-session animation budget. Pointer-specific visual effects retain their pointer affordances; this is not a complete assistive-technology audit of all 25 studies. No release or all-projects-complete claim is made.

Guard-only follow-up: inline HTML scripts/styles are classified as source rather than visible text; 11 shared regressions plus three controls tests pass. Source gate and types pass without repeating unchanged UI or production build checks.

Settled screenshot correction: the first reorder capture was taken mid-transition and was withheld from public assets. `kinetic-phone-reorder-settled.jpg` replaces it as the visual receipt. At 390 px, row top/bottom pairs were 315/381,389/455,463/529,537/603,611/677, confirming 8 px gaps without overlap while focus remained Reorder Spring physics. The original file was retained rather than deleted. No product source changed during this recapture.
