import { Reveal } from "./Reveal";

export function SectionHead({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
      <h2 id={`${id}-title`} className="display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold">
        {title}
      </h2>
      {intro && <p className="max-w-[44ch] text-dim md:text-right">{intro}</p>}
    </Reveal>
  );
}
