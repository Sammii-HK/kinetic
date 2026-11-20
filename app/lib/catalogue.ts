export const DEMOS = [
  {
    id: "spring-physics",
    title: "Spring Physics",
    description:
      "Pull and release a spring with the pointer or arrow keys. Tune stiffness, damping and mass.",
    category: "Physics",
  },
  {
    id: "layout-shuffle",
    title: "Layout Shuffle",
    description:
      "Shared layout animations with automatic interpolation between positions.",
    category: "Visuals",
  },
  {
    id: "gesture-cards",
    title: "Gesture Cards",
    description:
      "Swipe to dismiss, or use the keyboard-accessible dismiss button.",
    category: "Interactions",
  },
  {
    id: "stagger-reveal",
    title: "Stagger Reveal",
    description:
      "Choose an entrance pattern and replay its staggered transition.",
    category: "Visuals",
  },
  {
    id: "morphing-shapes",
    title: "Morphing Shapes",
    description:
      "SVG path morphing with spring-based transitions between geometric forms.",
    category: "Visuals",
  },
  {
    id: "path-drawing",
    title: "Path Drawing",
    description:
      "SVG stroke animation using pathLength for a draw-on reveal effect.",
    category: "Visuals",
  },
  {
    id: "magnetic-hover",
    title: "Magnetic Hover",
    description:
      "Buttons that follow your cursor within a magnetic radius using spring physics.",
    category: "Interactions",
  },
  {
    id: "drag-to-reorder",
    title: "Drag to Reorder",
    description: "Reorder a list with direct dragging or named move controls.",
    category: "Interactions",
  },
  {
    id: "3d-flip-cards",
    title: "3D Flip Cards",
    description:
      "Perspective-based card flip with spring transitions on click.",
    category: "Interactions",
  },
  {
    id: "elastic-counter",
    title: "Elastic Counter",
    description:
      "Numbers that spring between values with physics-based interpolation.",
    category: "Timing",
  },
  {
    id: "animated-tabs",
    title: "Animated Tabs",
    description:
      "Sliding tab indicator using shared layoutId for seamless transitions.",
    category: "Interactions",
  },
  {
    id: "countdown-ring",
    title: "Countdown Ring",
    description:
      "A real elapsed-time countdown with 5, 10 and 30-second durations.",
    category: "Timing",
  },
  {
    id: "particle-burst",
    title: "Particle Burst",
    description:
      "Trigger a burst of randomly scattered animated particles.",
    category: "Visuals",
  },
  {
    id: "accordion",
    title: "Accordion",
    description:
      "Collapsible sections with spring-animated height transitions.",
    category: "Interactions",
  },
  {
    id: "text-scramble",
    title: "Text Scramble",
    description:
      "Characters scramble through random glyphs before resolving into the target word.",
    category: "Visuals",
  },
  {
    id: "cursor-trail",
    title: "Cursor Trail",
    description:
      "A pointer trail with progressively softer springs.",
    category: "Interactions",
  },
  {
    id: "progress-steps",
    title: "Progress Steps",
    description:
      "Multi-step progress bar with spring-animated transitions between stages.",
    category: "Timing",
  },
  {
    id: "floating-dock",
    title: "Floating Dock",
    description:
      "macOS-style dock with proximity-based scale using spring physics.",
    category: "Interactions",
  },
  {
    id: "typewriter",
    title: "Typewriter",
    description:
      "Text appears character by character with variable speed and a blinking cursor.",
    category: "Timing",
  },
  {
    id: "notification-stack",
    title: "Notification Stack",
    description:
      "Toast notifications that stack, animate in, and auto-dismiss with layout transitions.",
    category: "Timing",
  },
  {
    id: "spotlight-card",
    title: "Spotlight Card",
    description:
      "A radial gradient that follows your cursor across the card surface.",
    category: "Interactions",
  },
  {
    id: "infinite-marquee",
    title: "Infinite Marquee",
    description:
      "Looping rows in alternating directions, with three speed choices.",
    category: "Visuals",
  },
  {
    id: "gravity-balls",
    title: "Gravity Balls",
    description:
      "Balls that drop and bounce with squash and stretch on impact.",
    category: "Physics",
  },
  {
    id: "animated-border",
    title: "Animated Border",
    description:
      "Rotating conic gradient border with colour and speed controls.",
    category: "Visuals",
  },
  {
    id: "scroll-parallax",
    title: "Scroll Parallax",
    description:
      "Multi-layer parallax driven by scroll position using useScroll and useTransform.",
    category: "Visuals",
  },
] as const;
export type DemoCategory = (typeof DEMOS)[number]["category"];
