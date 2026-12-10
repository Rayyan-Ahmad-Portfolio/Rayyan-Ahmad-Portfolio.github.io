"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { Magnetic } from "./Magnetic";

// The hero is styled like a medical image viewer: a faint grid, readouts in
// the corners, and a crosshair that follows the pointer on desktop.

const ease = [0.25, 1, 0.5, 1] as const;

function useLocalTime() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const time = useLocalTime();
  const [pointer, setPointer] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.3 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.3 });
  const boxX = useTransform(x, (v) => v - 14);
  const boxY = useTransform(y, (v) => v - 14);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    mx.set(px);
    my.set(py);
    setCoords({ x: Math.round(px), y: Math.round(py) });
    if (!pointer) setPointer(true);
  }

  const words = site.name.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setPointer(false)}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-14 pt-32 sm:px-10 sm:pb-16"
    >
      <div aria-hidden className="viewer-grid absolute inset-0 -z-10" />

      {/* Crosshair */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
          animate={{ opacity: pointer ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-px bg-marker/25" />
          <motion.div style={{ x }} className="absolute inset-y-0 left-0 w-px bg-marker/25" />
          <motion.div
            style={{ x: boxX, y: boxY }}
            className="absolute left-0 top-0 size-7 rounded-[3px] border border-marker"
          />
        </motion.div>
      )}

      {/* Corner readouts */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-5 top-24 hidden text-right font-mono text-[11px] leading-5 text-dim sm:right-10 sm:block"
      >
        <div>{site.location}</div>
        <div>PKT {time || "--:--"}</div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 right-5 hidden font-mono text-[11px] text-dim md:right-10 md:block"
      >
        x {String(coords.x).padStart(4, "0")} · y {String(coords.y).padStart(4, "0")}
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.05 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/80 py-1.5 pl-3 pr-4 text-sm text-bone"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-marker opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-marker" />
          </span>
          {site.status}
        </motion.p>

        <h1 className="display text-[clamp(3.6rem,13.5vw,12.5rem)] font-bold">
          <span className="sr-only">{site.name}</span>
          <span aria-hidden className="flex flex-wrap gap-x-[0.22em]">
            {words.map((word, wi) => (
              <span key={word} className="inline-flex overflow-hidden pb-[0.06em]">
                {word.split("").map((ch, ci) => (
                  <motion.span
                    key={ci}
                    className="inline-block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      ease,
                      delay: 0.15 + wi * 0.12 + ci * 0.03,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.7 }}
            className="max-w-[34ch] text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug text-bone"
          >
            I build AI systems that read medical documents, handle voice calls, analyse
            scans and run software for you, and I make them hold up in production.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.82 }}
            className="flex flex-col gap-6 md:items-end"
          >
            <p className="max-w-[40ch] text-dim md:text-right">
              Software engineer working across LLM pipelines, FastAPI backends, medical
              computer vision and RPA automation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex h-12 items-center rounded-full bg-bone px-6 font-medium text-ink transition-colors hover:bg-marker"
                >
                  View projects
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center rounded-full border border-line px-6 font-medium text-bone transition-colors hover:border-bone"
                >
                  Get in touch
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
