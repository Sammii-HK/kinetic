"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  hue: number;
}

let nextId = 0;

export default function ParticleBurst() {
  const [particles, setParticles] = useState<Particle[]>([]);

  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
    },
    [],
  );
  const burst = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
    const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;
    const count = 12 + Math.floor(Math.random() * 8);
    const baseHue = Math.random() * 360;

    const newParticles: Particle[] = Array.from({ length: count }, () => ({
      id: nextId++,
      x,
      y,
      angle: Math.random() * Math.PI * 2,
      distance: 40 + Math.random() * 80,
      size: 3 + Math.random() * 6,
      hue: baseHue + Math.random() * 60 - 30,
    }));

    setParticles((prev) => [...prev, ...newParticles]);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id)),
      );
    }, 800);
    timers.current.add(timer);
  }, []);

  return (
    <button
      aria-label="Create particle burst"
      className="w-full h-full relative overflow-hidden cursor-crosshair"
      onClick={burst}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-xs text-fg-30">
          Click anywhere or press Enter for particles
        </p>
      </div>

      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: `hsl(${p.hue}, 80%, var(--tone-65))`,
            }}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1.5, 0],
              x: Math.cos(p.angle) * p.distance,
              y: Math.sin(p.angle) * p.distance,
              opacity: [1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </button>
  );
}
