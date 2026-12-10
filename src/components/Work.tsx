"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { domains, projects, type Domain, type Project } from "@/lib/content";
import { SectionHead } from "./SectionHead";

const ease = [0.25, 1, 0.5, 1] as const;

// Yellow corner brackets, like a region marked on a scan. Shown on hover/focus.
function Brackets() {
  const c = "absolute size-3 border-marker opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100";
  return (
    <span aria-hidden>
      <span className={`${c} left-3 top-3 border-l border-t`} />
      <span className={`${c} right-3 top-3 border-r border-t`} />
      <span className={`${c} bottom-3 left-3 border-b border-l`} />
      <span className={`${c} bottom-3 right-3 border-b border-r`} />
    </span>
  );
}

function Flow({ steps, small }: { steps: string[]; small?: boolean }) {
  return (
    <ol className={`flex flex-wrap items-center gap-y-2 ${small ? "text-xs" : "text-sm"}`}>
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className="rounded-md border border-line bg-ink/70 px-2 py-1 text-bone">{s}</span>
          {i < steps.length - 1 && (
            <svg aria-hidden width="22" height="8" viewBox="0 0 22 8" className="mx-1 text-dim">
              <path d="M1 4h18m-3-3 3 3-3 3" stroke="currentColor" fill="none" strokeWidth="1.2" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

function Card({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-panel p-6 transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-dim/50 hover:bg-panel-2 sm:p-8">
      <Brackets />
      <div className="mb-6 flex flex-col gap-1.5">
        <span className="display text-[2.1rem] font-semibold leading-none text-marker">{p.highlight.value}</span>
        <span className="text-sm text-dim">{p.highlight.label}</span>
      </div>
      <h3 className="font-display text-[1.45rem] font-semibold leading-tight tracking-tight">
        {p.title}
      </h3>
      <p className="mt-3 text-dim">{p.short}</p>
      <div className="mt-6">
        <Flow steps={p.flow} small />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
        <ul className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-ink/70 px-2.5 py-0.5 text-xs text-dim">
              {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => onOpen(p)}
          className="rounded-full border border-line px-4 py-2 text-sm font-medium text-bone transition-colors after:absolute after:inset-0 after:rounded-3xl after:content-[''] hover:border-bone"
        >
          Read case study
          <span className="sr-only">: {p.title}</span>
        </button>
      </div>
    </article>
  );
}

function Drawer({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!p) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [p, lenis, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            data-lenis-prevent
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.45, ease }}
            className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-panel"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-line bg-panel/90 px-6 py-4 backdrop-blur sm:px-8">
              <span className="text-sm text-dim">Case study</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded-full border border-line px-4 py-1.5 text-sm text-bone hover:border-bone"
              >
                Close
              </button>
            </div>

            <div className="flex flex-col gap-10 px-6 py-8 sm:px-8">
              <div>
                <div className="mb-6 flex flex-col gap-2">
                  <span className="display text-5xl font-semibold leading-none text-marker">
                    {p.highlight.value}
                  </span>
                  <span className="text-dim">{p.highlight.label}</span>
                </div>
                <h3
                  id="drawer-title"
                  className="font-display text-3xl font-semibold leading-tight tracking-tight"
                >
                  {p.title}
                </h3>
              </div>

              <div>
                <h4 className="mb-2 font-medium text-bone">The problem</h4>
                <p className="leading-relaxed text-dim">{p.problem}</p>
              </div>

              <div>
                <h4 className="mb-3 font-medium text-bone">How it works</h4>
                <Flow steps={p.flow} />
                <ol className="mt-5 space-y-4">
                  {p.approach.map((a, i) => (
                    <li key={i} className="flex gap-4 leading-relaxed text-dim">
                      <span className="mt-0.5 font-mono text-sm text-marker">{i + 1}</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-line bg-ink/60 p-5">
                <h4 className="mb-2 font-medium text-bone">Result</h4>
                <p className="leading-relaxed text-dim">{p.outcome}</p>
              </div>

              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-bone">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Domain | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const shown = projects.filter((p) => filter === "all" || p.domains.includes(filter));

  function openProject(p: Project) {
    lastTrigger.current = document.activeElement as HTMLElement;
    setOpen(p);
  }
  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-5 py-28 sm:px-10 md:py-36"
    >
      <SectionHead
        id="work"
        title="Selected work"
        intro="Four systems built for healthcare and voice AI teams. Open any of them for the problem, the architecture and the result."
      />

      <div role="group" aria-label="Filter projects by domain" className="mb-8 flex flex-wrap gap-2">
        {domains.map((d) => {
          const active = filter === d.id;
          const count =
            d.id === "all"
              ? projects.length
              : projects.filter((p) => p.domains.includes(d.id as Domain)).length;
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(d.id)}
              className={`relative isolate rounded-full border px-4 py-2 text-sm transition-colors ${
                active ? "border-bone text-ink" : "border-line text-dim hover:text-bone"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-bone"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {d.label} <span className={active ? "text-ink/60" : "text-dim/70"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout={!reduce} className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease }}
            >
              <Card p={p} onOpen={openProject} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Drawer p={open} onClose={close} />
    </section>
  );
}
