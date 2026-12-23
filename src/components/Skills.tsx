import { skills, stats, tools } from "../data";
import { useCountUp, useInView } from "../hooks";
import { AccentChip, Reveal } from "./ui";

export function Skills() {
  return (
    <section id="skills" className="bg-dark relative px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" className="mb-10 text-xs tracking-[0.3em] text-white/50 uppercase">
          What I do
        </Reveal>
        <ul className="divide-y divide-white/10">
          {skills.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 140} className="flex items-center gap-4 py-6 md:gap-8 md:py-8">
              <AccentChip accent={s.accent} icon={s.icon} size="lg" />
              <span className="font-display text-[clamp(2.2rem,7vw,5.5rem)] leading-none font-bold tracking-tight">{s.title}</span>
              <span className="ml-auto max-w-[11rem] text-right text-xs text-white/60 md:max-w-xs md:text-sm">
                <span className="block font-medium text-white/85">{s.area}</span>
                {s.tools}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Stats() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  return (
    <section className="bg-light relative">
      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 px-6 py-24 md:grid-cols-4 md:px-12 md:py-28">
        {stats.map((s, i) => (
          <Stat key={s.label} {...s} start={inView} delay={i * 120} />
        ))}
      </div>
      <Marquee />
    </section>
  );
}

function Stat({ value, label, suffix, from = 0, start, delay }: (typeof stats)[number] & { start: boolean; delay: number }) {
  const n = useCountUp(value, start, from);
  return (
    <div className={`reveal ${start ? "is-in" : ""}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      <p className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none font-bold tracking-tight text-ink tabular-nums dark:text-white">
        {n}
        {suffix}
      </p>
      <p className="mt-3 text-sm text-ink/60 dark:text-white/55">{label}</p>
    </div>
  );
}

function Marquee() {
  const row = [...tools, ...tools];
  return (
    <div className="overflow-hidden bg-ink py-5 text-white dark:bg-black/35" aria-label={`Tools: ${tools.join(", ")}`}>
      <div className="marquee-track flex w-max items-center" aria-hidden="true">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="font-display flex items-center text-lg font-semibold md:text-2xl">
            <span className="px-6 md:px-8">{t}</span>
            <span className="size-1.5 rounded-full bg-pink" />
          </span>
        ))}
      </div>
    </div>
  );
}
