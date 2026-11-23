"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SHAPES } from "../lib/shapes";

export default function MorphingShapes() {
  const [shape, setShape] = useState("Circle");
  const current = SHAPES[shape];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-4">
      <svg viewBox="0 0 200 200" className="w-48 h-48">
        <motion.path
          d={current.path}
          fill={current.colour}
          initial={false}
          animate={{
            d: current.path,
            fill: current.colour,
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
            mass: 1.2,
          }}
          style={{ filter: `drop-shadow(0 0 20px ${current.colour}40)` }}
        />
      </svg>

      <div className="flex gap-2 flex-wrap justify-center">
        {Object.keys(SHAPES).map((s) => (
          <button
            key={s}
            onClick={() => setShape(s)}
            className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
              shape === s
                ? "bg-ink/20 text-ink"
                : "bg-ink/5 text-fg-40 hover:bg-ink/10"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
