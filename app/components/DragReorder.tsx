"use client";

import { ArrowUp, ArrowDown, GripVertical } from "lucide-react";
import { moveItem } from "../lib/countdown";
import { Reorder } from "framer-motion";
import { useState } from "react";
import { useLightScheme } from "../lib/scheme";

const INITIAL = [
  { id: "1", label: "Drag to reorder", hue: 220 },
  { id: "2", label: "Spring physics", hue: 280 },
  { id: "3", label: "Smooth transitions", hue: 340 },
  { id: "4", label: "Layout animation", hue: 160 },
  { id: "5", label: "Gesture-driven", hue: 30 },
];

export default function DragReorder() {
  const [items, setItems] = useState(INITIAL);
  const light = useLightScheme();

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 gap-3">
      <p className="text-xs text-fg-30">
        Drag items or use the move buttons
      </p>
      <Reorder.Group
        axis="y"
        values={items}
        onReorder={setItems}
        className="flex flex-col gap-2 w-full max-w-[360px]"
      >
        {items.map((item, index) => (
          <Reorder.Item
            key={item.id}
            value={item}
            id={`reorder-${item.id}`}
            tabIndex={-1}
            aria-label={`Reorder ${item.label}`}
            className="flex items-center gap-2 px-2 py-2.5 rounded-lg bg-ink/[0.04] border border-ink/[0.06] cursor-grab active:cursor-grabbing select-none"
            whileDrag={{
              scale: 1.03,
              boxShadow: light
                ? "0 8px 30px rgba(24,24,27,0.15)"
                : "0 8px 30px rgba(0,0,0,0.3)",
              backgroundColor: light
                ? "rgba(24,24,27,0.06)"
                : "rgba(255,255,255,0.06)",
            }}
          >
            <div
              className="w-1.5 h-8 rounded-full shrink-0"
              style={{ backgroundColor: `hsl(${item.hue}, 70%, var(--tone-60))` }}
            />
            <span className="text-xs text-fg-70 min-w-0">{item.label}</span>
            <div className="ml-auto flex shrink-0">
              <button
                aria-label={`Move ${item.label} up`}
                disabled={index === 0}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setItems((previous) => moveItem(previous, index, -1));
                  requestAnimationFrame(()=>document.getElementById(`reorder-${item.id}`)?.focus());
                }}
              >
                <ArrowUp size={14} aria-hidden />
              </button>
              <button
                aria-label={`Move ${item.label} down`}
                disabled={index === items.length - 1}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setItems((previous) => moveItem(previous, index, 1));
                  requestAnimationFrame(()=>document.getElementById(`reorder-${item.id}`)?.focus());
                }}
              >
                <ArrowDown size={14} aria-hidden />
              </button>
              <GripVertical size={14} aria-hidden />
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
}
