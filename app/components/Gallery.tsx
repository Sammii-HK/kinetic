"use client";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Activity, Search, SlidersHorizontal } from "lucide-react";
import DemoCard from "./DemoCard";
import type { DemoCategory } from "../lib/catalogue";
type Item = {
  id: string;
  title: string;
  description: string;
  category: DemoCategory;
  preview: React.ReactNode;
};
export default function Gallery({ items }: { items: Item[] }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [reduce, setReduce] = useState(false);
  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const shown = items.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <MotionConfig reducedMotion={reduce ? "always" : "user"}>
      <div className="min-h-screen bg-zinc-950 text-white" data-reduce={reduce}>
        <a
          href="#studies"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-50 bg-zinc-800 p-3 rounded-lg"
        >
          Skip to motion studies
        </a>
        <header className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-8">
          <div className="flex items-center gap-2 text-indigo-300 text-xs uppercase tracking-[.2em]">
            <Activity size={16} aria-hidden />
            The motion workshop
          </div>
          <h1 className="mt-5 text-5xl sm:text-6xl font-semibold tracking-tight">
            Kinetic<span className="text-indigo-300">.</span>
          </h1>
          <p className="mt-4 text-white/55 text-base max-w-xl leading-relaxed">
            Small studies in movement, with room to play. Pull a spring,
            rearrange a layout, or find the timing that feels right.
          </p>
          <div className="flex flex-wrap gap-5 mt-6 text-xs text-white/40">
            <span>{items.length} interactive studies</span>
            <span>Pointer and keyboard controls</span>
            <span>Framer Motion</span>
          </div>
        </header>
        <nav
          aria-label="Find motion studies"
          className="max-w-6xl mx-auto px-5 sm:px-8 pb-8"
        >
          <div className="border border-white/10 bg-white/[.025] rounded-2xl p-4 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center flex-1 min-w-[180px] gap-3 border border-white/10 rounded-xl px-3">
                <Search size={17} className="text-white/40" aria-hidden />
                <span className="sr-only">Search studies</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find a movement or interaction"
                  className="bg-transparent flex-1 min-w-0 text-sm outline-none"
                />
              </label>
              <button
                aria-pressed={reduce}
                onClick={() => setReduce((value) => !value)}
                className="flex items-center gap-2 rounded-xl px-3 border border-white/10 text-xs text-white/65"
              >
                <SlidersHorizontal size={15} aria-hidden />
                {reduce ? "Movement reduced" : "Reduce movement"}
              </button>
            </div>
            <div
              role="group"
              aria-label="Study category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((value) => (
                <button
                  key={value}
                  aria-pressed={category === value}
                  onClick={() => setCategory(value)}
                  className={`px-4 rounded-full text-xs ${category === value ? "bg-indigo-300 text-zinc-950" : "bg-white/5 text-white/50 hover:bg-white/10"}`}
                >
                  {value}
                </button>
              ))}
            </div>
            <p className="text-xs text-white/35">
              Follows your system’s reduced-motion setting. Movement controls
              keep the examples available.
            </p>
          </div>
        </nav>
        <main
          id="studies"
          className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 scroll-mt-6"
        >
          <p role="status" className="text-xs text-white/40 mb-5">
            {shown.length} {shown.length === 1 ? "study" : "studies"} shown
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {shown.map((item) => (
              <DemoCard
                key={item.id}
                id={item.id}
                title={item.title}
                description={item.description}
              >
                {item.preview}
              </DemoCard>
            ))}
          </div>
          {!shown.length && (
            <div className="rounded-2xl border border-white/10 p-8 text-white/55">
              <p>No studies match that search.</p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-4 text-sm text-indigo-300"
              >
                Show all studies
              </button>
            </div>
          )}
        </main>
        <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-white/10 text-white/35 text-xs">
          Kinetic. Motion studies you can try, tune and revisit.
        </footer>
      </div>
    </MotionConfig>
  );
}
