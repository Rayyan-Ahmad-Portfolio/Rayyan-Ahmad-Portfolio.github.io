"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { pipeline, stack } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function Chips({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tools.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line bg-ink/60 px-3 py-1 text-sm text-bone"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

// One document's path through the extraction system. A marker steps through
// the stages while the tile is on screen.
function Pipeline() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % pipeline.length), 1100);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <ol
      ref={ref}
      aria-label="How a document moves through the extraction pipeline"
      className="grid gap-2 sm:grid-cols-5"
    >
      {pipeline.map((p, i) => {
        const on = !reduce && i === step;
        const done = !reduce && i < step;
        return (
          <li
            key={p.tool}
            className="relative rounded-xl border border-line bg-ink/70 p-3 transition-colors duration-300"
            style={on ? { borderColor: "var(--color-marker)" } : undefined}
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className={`size-1.5 rounded-full transition-colors duration-300 ${
                  on ? "bg-marker" : done ? "bg-bone/60" : "bg-line"
                }`}
              />
              <span className="text-sm font-medium text-bone">{p.tool}</span>
            </div>
            <p className="mt-1 text-[13px] leading-snug text-dim">{p.does}</p>
            {on && (
              <motion.span
                layoutId="pipe-glow"
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-xl bg-marker/[0.06]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function Stack() {
  const [ai, backend, vision, automation] = stack;

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="mx-auto max-w-6xl px-5 py-28 sm:px-10 md:py-36"
    >
      <SectionHead
        id="stack"
        title="What I build with"
        intro="Grouped by the kind of problem each tool solves, with one real pipeline showing how they connect."
      />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4 md:row-span-2" index={0}>
          <article className="flex h-full flex-col gap-8 rounded-3xl border border-line bg-panel p-6 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{ai.title}</h3>
              <p className="mt-2 max-w-[52ch] text-dim">{ai.summary}</p>
            </div>
            <div className="mt-auto">
              <p className="mb-3 text-sm text-dim">In production, one document takes this path:</p>
              <Pipeline />
            </div>
            <Chips tools={ai.tools} />
          </article>
        </Reveal>

        {[backend, automation].map((s, i) => (
          <Reveal key={s.id} className="md:col-span-2" index={i + 1}>
            <article className="flex h-full flex-col gap-5 rounded-3xl border border-line bg-panel p-6">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-dim">{s.summary}</p>
              </div>
              <div className="mt-auto">
                <Chips tools={s.tools} />
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal className="md:col-span-6" index={3}>
          <article className="grid gap-6 rounded-3xl border border-line bg-panel p-6 sm:p-8 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {vision.title}
              </h3>
              <p className="mt-2 max-w-[44ch] text-dim">{vision.summary}</p>
            </div>
            <Chips tools={vision.tools} />
          </article>
        </Reveal>
      </div>
    </section>
  );
}
