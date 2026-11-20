"use client";
import { Link } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function DemoCard({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const viewed = useInView(ref, { once: true, margin: "200px" });
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-6 min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col gap-4"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 id={`${id}-title`} className="text-lg font-medium text-white">
            {title}
          </h2>
          <a
            href={`#${id}`}
            aria-label={`Link to ${title}`}
            className="min-h-11 min-w-11 inline-flex items-center justify-center text-white/30 hover:text-white"
          >
            <Link size={15} aria-hidden />
          </a>
        </div>
        <p className="text-sm text-white/50">{description}</p>
      </div>
      <div
        ref={ref}
        className="demo-stage flex-1 flex items-center justify-center min-h-[360px] h-[360px] sm:h-[340px] rounded-xl bg-white/[0.02] overflow-hidden relative"
      >
        {viewed ? (
          children
        ) : (
          <p className="text-xs text-white/30 p-4">
            Preview loads as you approach.
          </p>
        )}
      </div>
    </section>
  );
}
