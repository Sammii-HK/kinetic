import Gallery from "./components/Gallery";
import { DEMOS } from "./lib/catalogue";
import SpringPlayground from "./components/SpringPlayground";
import LayoutShuffle from "./components/LayoutShuffle";
import GestureCards from "./components/GestureCards";
import StaggerReveal from "./components/StaggerReveal";
import MorphingShapes from "./components/MorphingShapes";
import ScrollParallax from "./components/ScrollParallax";
import PathDrawing from "./components/PathDrawing";
import MagneticHover from "./components/MagneticHover";
import DragReorder from "./components/DragReorder";
import FlipCard from "./components/FlipCard";
import ElasticCounter from "./components/ElasticCounter";
import AnimatedTabs from "./components/AnimatedTabs";
import CountdownRing from "./components/CountdownRing";
import ParticleBurst from "./components/ParticleBurst";
import Accordion from "./components/Accordion";
import TextScramble from "./components/TextScramble";
import CursorTrail from "./components/CursorTrail";
import ProgressSteps from "./components/ProgressSteps";
import FloatingDock from "./components/FloatingDock";
import Typewriter from "./components/Typewriter";
import NotificationStack from "./components/NotificationStack";
import SpotlightCard from "./components/SpotlightCard";
import InfiniteMarquee from "./components/InfiniteMarquee";
import GravityBalls from "./components/GravityBalls";
import AnimatedBorder from "./components/AnimatedBorder";

const previews = [
  <SpringPlayground key="spring-physics" />,
  <LayoutShuffle key="layout-shuffle" />,
  <GestureCards key="gesture-cards" />,
  <StaggerReveal key="stagger-reveal" />,
  <MorphingShapes key="morphing-shapes" />,
  <PathDrawing key="path-drawing" />,
  <MagneticHover key="magnetic-hover" />,
  <DragReorder key="drag-to-reorder" />,
  <FlipCard key="3d-flip-cards" />,
  <ElasticCounter key="elastic-counter" />,
  <AnimatedTabs key="animated-tabs" />,
  <CountdownRing key="countdown-ring" />,
  <ParticleBurst key="particle-burst" />,
  <Accordion key="accordion" />,
  <TextScramble key="text-scramble" />,
  <CursorTrail key="cursor-trail" />,
  <ProgressSteps key="progress-steps" />,
  <FloatingDock key="floating-dock" />,
  <Typewriter key="typewriter" />,
  <NotificationStack key="notification-stack" />,
  <SpotlightCard key="spotlight-card" />,
  <InfiniteMarquee key="infinite-marquee" />,
  <GravityBalls key="gravity-balls" />,
  <AnimatedBorder key="animated-border" />,
  <ScrollParallax key="scroll-parallax" />,
];

export default function Home() {
  return (
    <Gallery
      items={DEMOS.map((demo, index) => ({
        ...demo,
        preview: previews[index],
      }))}
    />
  );
}
