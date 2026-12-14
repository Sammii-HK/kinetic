<div align="center">

# Kinetic

**25 small studies in movement that you can pull, flick, drag and tune, built with Framer Motion.**

[Open the live demo](https://kinetic-pied.vercel.app) · [Watch the tour](docs/media/tour.mp4) · [Contributing](CONTRIBUTING.md) · [MIT licence](LICENSE)

<a href="https://kinetic-pied.vercel.app"><img src="docs/media/hero.gif" alt="Six Kinetic studies side by side: a spring, shuffling tiles, a morphing shape, swipeable cards, a magnifying dock and bouncing balls" width="100%" /></a>

</div>

Kinetic is a single-page gallery of motion patterns: spring physics, layout animation, gestures, SVG paths, scroll effects and timers. Each study is one React component you can try in the browser and then read, so you can see how a movement feels before you borrow the technique. There is no account, backend or configuration.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/media/gallery-light.png">
  <img alt="The Kinetic gallery with its search box, category filters and first two studies" src="docs/media/gallery-dark.png">
</picture>

## Contents

- [The gallery](#the-gallery)
- [The studies](#the-studies)
- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Accessibility and known limits](#accessibility-and-known-limits)
- [Contributing](#contributing)
- [Licence](#licence)

## The gallery

Search the studies, filter them by category, or use the link icon on a card to share it directly. A preview mounts only as you approach it. The page follows your system's light or dark setting and its reduced-motion setting, and has its own **Reduce movement** button.

![Searching for spring, filtering by category and switching on reduced movement](docs/media/gallery.gif)

## The studies

Every clip below was recorded from a local production build. Click one to try it live. The [video tour](docs/media/tour.mp4) runs through all 25.

### Physics

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#spring-physics"><img src="docs/media/spring-physics.gif" alt="A ball on a dashed spring line being pulled away from its anchor and springing back" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#spring-physics">Spring physics</a></strong><br />Pull the ball and let go. Sliders set stiffness, damping and mass.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#gravity-balls"><img src="docs/media/gravity-balls.gif" alt="Coloured balls dropping, bouncing and squashing on the floor of the stage" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#gravity-balls">Gravity balls</a></strong><br />Drop balls that bounce with squash and stretch. The bounce is a keyframe sequence, not a simulation.
    </td>
  </tr>
</table>

### Interactions

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#gesture-cards"><img src="docs/media/gesture-cards.gif" alt="Cards being dragged and flicked off a stack, then reset" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#gesture-cards">Gesture cards</a></strong><br />Swipe or flick a card away; distance or velocity decides.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#magnetic-hover"><img src="docs/media/magnetic-hover.gif" alt="Four buttons drifting towards the pointer as it passes" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#magnetic-hover">Magnetic hover</a></strong><br />Buttons lean towards the pointer on a spring.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#drag-to-reorder"><img src="docs/media/drag-to-reorder.gif" alt="A list row being dragged to a new position, then moved with arrow buttons" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#drag-to-reorder">Drag to reorder</a></strong><br />Drag a row, or use the move buttons.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#3d-flip-cards"><img src="docs/media/3d-flip-cards.gif" alt="Three cards flipping over to show their backs and flipping back" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#3d-flip-cards">3D flip cards</a></strong><br />Perspective flips with a spring.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#animated-tabs"><img src="docs/media/animated-tabs.gif" alt="A tab highlight sliding between Spring, Tween, Inertia and Keyframes" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#animated-tabs">Animated tabs</a></strong><br />One indicator slides between tabs with <code>layoutId</code>.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#accordion"><img src="docs/media/accordion.gif" alt="Accordion sections opening one after another" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#accordion">Accordion</a></strong><br />Sections spring open and closed.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#cursor-trail"><img src="docs/media/cursor-trail.gif" alt="A rainbow trail of dots following the pointer in a figure of eight" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#cursor-trail">Cursor trail</a></strong><br />Twelve dots follow the pointer, each on a softer spring.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#floating-dock"><img src="docs/media/floating-dock.gif" alt="Dock icons magnifying as the pointer sweeps across them" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#floating-dock">Floating dock</a></strong><br />Icons grow and lift as the pointer approaches.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#spotlight-card"><img src="docs/media/spotlight-card.gif" alt="A faint blue spotlight moving across three cards" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#spotlight-card">Spotlight card</a></strong><br />A soft radial gradient follows the pointer across each card.
    </td>
  </tr>
</table>

### Visuals

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#layout-shuffle"><img src="docs/media/layout-shuffle.gif" alt="Coloured tiles shuffling, then one tile expanding and closing" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#layout-shuffle">Layout shuffle</a></strong><br />Tiles find their new places, and one expands from the grid.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#stagger-reveal"><img src="docs/media/stagger-reveal.gif" alt="A list re-entering with scale, slide and blur patterns" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#stagger-reveal">Stagger reveal</a></strong><br />Four entrance patterns for the same list.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#morphing-shapes"><img src="docs/media/morphing-shapes.gif" alt="A shape morphing from circle to star, blob, hexagon and diamond" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#morphing-shapes">Morphing shapes</a></strong><br />SVG paths with matching commands, so any shape can become any other.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#path-drawing"><img src="docs/media/path-drawing.gif" alt="A heart, a spiral and a wave drawing themselves" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#path-drawing">Path drawing</a></strong><br />Strokes draw themselves using <code>pathLength</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#particle-burst"><img src="docs/media/particle-burst.gif" alt="Bursts of coloured particles appearing where the pointer clicks" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#particle-burst">Particle burst</a></strong><br />Click anywhere for a scatter of particles.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#text-scramble"><img src="docs/media/text-scramble.gif" alt="Words resolving letter by letter from random characters" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#text-scramble">Text scramble</a></strong><br />Random glyphs resolve into a word.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#infinite-marquee"><img src="docs/media/infinite-marquee.gif" alt="Three rows of labels scrolling in opposite directions" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#infinite-marquee">Infinite marquee</a></strong><br />Three looping rows in alternating directions, with three speeds.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#animated-border"><img src="docs/media/animated-border.gif" alt="A gradient border rotating while its colours change" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#animated-border">Animated border</a></strong><br />A rotating conic gradient with colour and speed controls.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#scroll-parallax"><img src="docs/media/scroll-parallax.gif" alt="Layers of shapes and text moving at different speeds while scrolling" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#scroll-parallax">Scroll parallax</a></strong><br />Layers move at different rates using <code>useScroll</code>.
    </td>
  </tr>
</table>

### Timing

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#elastic-counter"><img src="docs/media/elastic-counter.gif" alt="A number counting up and down between preset values" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#elastic-counter">Elastic counter</a></strong><br />Numbers spring between values.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#countdown-ring"><img src="docs/media/countdown-ring.gif" alt="A ring draining through a five second countdown" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#countdown-ring">Countdown ring</a></strong><br />Timed from elapsed time, so a throttled tab does not slow it down.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#progress-steps"><img src="docs/media/progress-steps.gif" alt="A progress bar advancing through four steps and back" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#progress-steps">Progress steps</a></strong><br />A four step bar that fills and ticks off.
    </td>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#typewriter"><img src="docs/media/typewriter.gif" alt="A phrase being typed out with a blinking cursor" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#typewriter">Typewriter</a></strong><br />Types and deletes a set of phrases, with a pause button.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kinetic-pied.vercel.app/#notification-stack"><img src="docs/media/notification-stack.gif" alt="Sample notifications stacking and being dismissed" width="100%" /></a>
      <br /><strong><a href="https://kinetic-pied.vercel.app/#notification-stack">Notification stack</a></strong><br />Sample toasts stack, then dismiss on click or after three seconds.
    </td>
  </tr>
</table>

## Quick start

You need [Node.js](https://nodejs.org) 23.6 or newer (the tests load TypeScript directly) and [pnpm](https://pnpm.io). Running the app alone needs Node.js 20.9 or newer.

```bash
git clone https://github.com/Sammii-HK/kinetic.git
cd kinetic
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

| Command | Does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Lint, then make a production build |
| `pnpm start` | Serve the production build |
| `pnpm test` | Icon lint, then unit tests |
| `pnpm lint` | ESLint and the Lucide icon guard |
| `pnpm typecheck` | `tsc --noEmit` |

## How it works

[`app/lib/catalogue.ts`](app/lib/catalogue.ts) lists each study's id, title, description and category. [`app/page.tsx`](app/page.tsx) pairs that list, **by position**, with an array of preview components and hands the result to the gallery. [`Gallery`](app/components/Gallery.tsx) handles search, filtering and the reduced movement setting through Framer Motion's `MotionConfig`; [`DemoCard`](app/components/DemoCard.tsx) mounts a preview once it is within 200px of the viewport.

A few techniques worth reading:

| Technique | Where |
| --- | --- |
| Spring-driven motion values (`useMotionValue`, `useSpring`) | `SpringPlayground`, `MagneticHover`, `FloatingDock` |
| Shared layout transitions (`layoutId`) | `LayoutShuffle`, `AnimatedTabs` |
| Drag gestures and velocity thresholds | `GestureCards` |
| Path interpolation: every shape is nine cubic segments | [`app/lib/shapes.ts`](app/lib/shapes.ts) |
| A countdown derived from elapsed time | [`app/lib/countdown.ts`](app/lib/countdown.ts) |
| Scroll-linked transforms inside a container | `ScrollParallax` |

**Built with** Next.js 16 (App Router), React 19, Framer Motion 12, Tailwind CSS 4, TypeScript and Lucide icons.

## Project structure

```text
app/
  page.tsx        pairs the catalogue with the preview components
  layout.tsx      document shell and metadata
  globals.css     light and dark colour tokens, focus and motion rules
  components/     Gallery, DemoCard and one component per study
  lib/            catalogue, countdown and reorder helpers, shapes, colour scheme hook
tests/            countdown, reorder and shape tests
scripts/          Lucide icon guard and its tests
docs/media/       README images and video
```

## Accessibility and known limits

- Controls are real buttons, tabs and inputs with visible focus. The spring ball takes arrow keys and Enter, and reordering has move buttons.
- Magnetic hover, cursor trail and spotlight card respond to a mouse or other hovering pointer only.
- **Reduce movement** relies on Framer Motion's reduced motion behaviour, which targets transform and layout animations. It does not stop everything: the typewriter, for example, keeps typing (it has its own pause button).
- In the floating dock, magnification can stop lining up with the pointer after searching or filtering moves the card. Resizing the window corrects it.
- The tests cover the countdown, list reordering, shape paths and the icon guard. There are no component or browser tests.

## Contributing

Bug reports and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get set up.

## Licence

[MIT](LICENSE) © 2026 Sammii Kellow.

The licence covers this project's own code. Dependencies keep their own licences. The Next.js and Vercel logos in `public/` and the Vercel mark in `app/favicon.ico` come from the Create Next App template; they are trademarks of Vercel and are not covered. Framer Motion is a separate project; Kinetic is not affiliated with it.
