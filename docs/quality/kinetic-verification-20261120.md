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

Baseline, re-scanned directly from committed source: five blocking icon findings and eight icon-data review candidates. Final guard: zero blocking findings and zero review candidates. Guard and its eight regression tests are included in normal lint/check scripts without exemptions.

Three meaningful regressions cover selected countdown duration, boundary/throttling behaviour and immutable bounded keyboard reorder. TypeScript, ESLint and the static production build pass. Dependency audit reports zero vulnerabilities with Next/ESLint config 16.4.6 and the existing Framer Motion major.

## Browser evidence

Pending exclusive browser handoff from the parent. No actual interaction, timing, focus or responsive screenshot claim is made yet.

## Limits

The automated countdown tests validate the shared elapsed-time logic; browser scheduling and rendered timing still need real checks. Filter changes reset a removed demo's local state. First-view deferral retains a demo once visited, so it is not a complete long-session animation budget. Pointer-specific visual effects retain their pointer affordances; this is not a complete assistive-technology audit of all 25 studies. No release or all-projects-complete claim is made.
