"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

const PHRASES = [
  "Spring physics make everything feel alive.",
  "Gesture-driven interfaces feel natural.",
  "Layout animations handle the hard parts.",
  "Framer Motion makes React move.",
];

export default function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const phrase = PHRASES[phraseIndex];

  const tick = useCallback(() => {
    if (!deleting) {
      if (charIndex < phrase.length) {
        setCharIndex((c) => c + 1);
      } else {
        setDeleting(true);
        return;
      }
    } else {
      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIndex((p) => (p + 1) % PHRASES.length);
      }
    }
  }, [charIndex, deleting, phrase.length]);

  useEffect(() => {
    if (paused) return;
    const speed =
      !deleting && charIndex === phrase.length
        ? 1500
        : deleting
          ? 30
          : 50 + Math.random() * 40;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, deleting, paused, charIndex, phrase.length]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6">
      <div className="text-lg font-mono text-fg-80 min-h-[56px] max-w-[280px] text-center">
        {phrase.slice(0, charIndex)}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 0.6,
            repeatType: "reverse",
          }}
          className="inline-block w-[2px] h-5 bg-blue-400 light:bg-blue-600 ml-0.5 align-middle"
        />
      </div>

      <button
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        className="text-xs text-fg-60 px-3 rounded-full bg-ink/5"
      >
        {paused ? "Resume typing" : "Pause typing"}
      </button>
      <div className="flex gap-1.5">
        {PHRASES.map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full transition-colors"
            style={{
              backgroundColor:
                i === phraseIndex
                  ? "rgba(59,130,246,0.8)"
                  : "var(--dot-idle)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
