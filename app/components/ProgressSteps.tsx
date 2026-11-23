"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useLightScheme } from "../lib/scheme";

const STEPS = ["Details", "Config", "Review", "Deploy"];

const IDLE = {
  dark: {
    fill: "rgba(255,255,255,0.04)",
    border: "rgba(255,255,255,0.1)",
    number: "rgba(255,255,255,0.3)",
    label: "rgba(255,255,255,0.25)",
    reached: "rgba(255,255,255,0.7)",
  },
  light: {
    fill: "rgba(24,24,27,0.04)",
    border: "rgba(139,139,148,1)",
    number: "rgba(103,103,111,1)",
    label: "rgba(103,103,111,1)",
    reached: "rgba(63,63,70,1)",
  },
};

export default function ProgressSteps() {
  const [current, setCurrent] = useState(0);
  const idle = IDLE[useLightScheme() ? "light" : "dark"];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 p-4">
      <div className="flex items-center gap-0 w-full max-w-[280px]">
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="relative flex flex-col items-center">
              <motion.div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border-2 z-10"
                animate={{
                  backgroundColor: i <= current ? "rgba(59,130,246,1)" : idle.fill,
                  borderColor: i <= current ? "rgba(59,130,246,1)" : idle.border,
                  color: i <= current ? "#fff" : idle.number,
                  scale: i === current ? 1.15 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {i < current ? <Check size={15} aria-label="Complete"/> : i + 1}
              </motion.div>
              <motion.span
                className="absolute -bottom-5 text-[10px] whitespace-nowrap"
                animate={{
                  color: i <= current ? idle.reached : idle.label,
                }}
              >
                {step}
              </motion.span>
            </div>

            {i < STEPS.length - 1 && (
              <div className="flex-1 h-0.5 bg-ink/[0.06] mx-1 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-blue-500"
                  animate={{ width: i < current ? "100%" : "0%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="text-xs px-3 py-1.5 rounded-full bg-ink/10 hover:bg-ink/15 transition-colors text-fg-70 disabled:opacity-30"
        >
          Back
        </button>
        <button
          onClick={() => setCurrent((c) => Math.min(STEPS.length - 1, c + 1))}
          disabled={current === STEPS.length - 1}
          className="text-xs px-3 py-1.5 rounded-full bg-blue-500/80 hover:bg-blue-500 light:bg-blue-600 light:hover:bg-blue-700 transition-colors text-white disabled:opacity-30"
        >
          Next
        </button>
        <button
          onClick={() => setCurrent(0)}
          className="text-xs px-3 py-1.5 rounded-full bg-ink/5 hover:bg-ink/10 transition-colors text-fg-40"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
