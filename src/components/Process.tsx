import { workflow } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-6xl px-5 py-28 sm:px-10 md:py-36"
    >
      <SectionHead
        id="process"
        title="From raw data to production"
        intro="Most of my work starts with data nobody has cleaned and an API nobody has documented. This is how I get from there to a running system."
      />

      <ol className="relative grid gap-4 md:grid-cols-4">
        <span
          aria-hidden
          className="absolute left-0 right-0 top-[27px] hidden h-px bg-line md:block"
        />
        {workflow.map((w, i) => (
          <Reveal
            as="li"
            key={w.title}
            index={i}
            className="relative flex h-full flex-col gap-4 rounded-3xl border border-line bg-panel p-6"
          >
              <span className="grid size-[30px] place-items-center rounded-full border border-marker bg-ink font-mono text-sm text-marker">
                {i + 1}
              </span>
              <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">
                {w.title}
              </h3>
              <p className="text-dim">{w.body}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-16 grid gap-8 border-t border-line pt-12 md:grid-cols-[1fr_1.5fr]">
        <h3 className="font-display text-2xl font-semibold tracking-tight">About me</h3>
        <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed text-dim">
          <p>
            I&apos;m a software engineer who works where AI meets ordinary infrastructure. A
            model that reads a referral letter is only useful if the result is validated,
            stored, and attached to the right patient, so I build the whole path, not just the
            model call.
          </p>
          <p>
            Most of my recent work is in healthcare: clinical document extraction, EMR
            automation, voice agents and medical imaging. I&apos;m looking for software and AI
            engineering roles where that end-to-end approach is useful.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
