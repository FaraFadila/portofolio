import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../data";
import { prefersReducedMotion } from "../hooks";
import { Icon, Reveal } from "./ui";

const accentBg: Record<Project["accent"], string> = {
  pink: "from-[#f8c9dc] to-[#e98fb4]",
  lavender: "from-[#ddd2f6] to-[#a894de]",
  peach: "from-[#fbd3b8] to-[#ef9c6c]",
};

export default function Work() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  // Coverflow: tilt and shrink cards by their distance from the centre of the track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = prefersReducedMotion();
    let raf = 0;
    const update = () => {
      raf = 0;
      setEdge({
        start: track.scrollLeft < 8,
        end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
      });
      if (reduced) return;
      const mid = track.scrollLeft + track.clientWidth / 2;
      for (const card of Array.from(track.children) as HTMLElement[]) {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.max(-1.6, Math.min(1.6, (center - mid) / card.offsetWidth));
        card.style.transform = `perspective(1200px) rotateY(${-d * 16}deg) scale(${1 - Math.abs(d) * 0.07})`;
        card.style.opacity = String(1 - Math.abs(d) * 0.18);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (track && card) track.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="work" className="bg-light relative flex min-h-svh flex-col justify-center py-24 md:py-28">
      <div className="px-6 text-center md:px-12">
        <Reveal as="h2" className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-bold tracking-tight text-ink dark:text-white">
          Selected work
        </Reveal>
        <Reveal as="p" delay={150} className="mx-auto mt-4 max-w-xl text-ink/60 dark:text-white/55">
          Mobile apps, web platforms, admin dashboards and an AI project.
        </Reveal>
      </div>

      <Reveal delay={250} className="relative mt-14">
        <div
          ref={trackRef}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.5rem,calc(50vw-11rem))] pb-6 md:px-[calc(50vw-14rem)]"
        >
          {projects.map((p) => (
            <article key={p.slug} className="w-[22rem] max-w-[80vw] shrink-0 snap-center transition-[opacity] md:w-[28rem]">
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink dark:focus-visible:outline-pink"
              >
                <div
                  className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-gradient-to-br shadow-xl shadow-night/20 ${accentBg[p.accent]}`}
                >
                  {p.screens ? (
                    p.device === "browser" ? (
                      <BrowserStack screens={p.screens} />
                    ) : (
                      <PhoneFan screens={p.screens} />
                    )
                  ) : (
                    /* Placeholder until project screenshots are added */
                    <div className="text-center text-ink/80">
                      <p className="text-xs font-semibold tracking-[0.25em] uppercase">{p.category}</p>
                      <p className="font-display mt-2 px-6 text-2xl leading-tight font-bold md:text-3xl">{p.name}</p>
                    </div>
                  )}
                  <span className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white/80 text-ink transition group-hover:scale-110 group-hover:bg-white">
                    <Icon name="arrow" />
                  </span>
                </div>
                <div className="mt-4 px-1">
                  <p className="font-semibold text-ink dark:text-white">
                    {p.category}: {p.name}
                  </p>
                  <p className="text-sm text-ink/55 dark:text-white/50">
                    {p.role} · {p.year}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Floating arrows, vertically centred on the card images */}
        <CarouselArrow dir={-1} disabled={edge.start} onClick={() => scrollBy(-1)} />
        <CarouselArrow dir={1} disabled={edge.end} onClick={() => scrollBy(1)} />
      </Reveal>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** Three phones fanned out on the card: the middle one in front, tops visible. */
function PhoneFan({ screens }: { screens: NonNullable<Project["screens"]> }) {
  const [left, mid, right] = [screens[0], screens[1] ?? screens[0], screens[3] ?? screens[2] ?? screens[0]];
  const phone = "absolute top-[14%] w-[30%] overflow-hidden rounded-[1rem] border-[3px] border-ink bg-ink shadow-xl shadow-night/30 transition duration-500";
  const img = "block aspect-[9/17] w-full rounded-[0.8rem] object-cover object-top";
  return (
    <div aria-hidden className="absolute inset-0">
      <div className={`${phone} left-[10%] -rotate-[8deg] group-hover:-translate-x-2 group-hover:-rotate-[11deg]`}>
        <img src={left.src} alt="" loading="lazy" className={img} />
      </div>
      <div className={`${phone} right-[10%] rotate-[8deg] group-hover:translate-x-2 group-hover:rotate-[11deg]`}>
        <img src={right.src} alt="" loading="lazy" className={img} />
      </div>
      <div className={`${phone} top-[8%] left-1/2 z-10 -translate-x-1/2 group-hover:-translate-y-1.5`}>
        <img src={mid.src} alt="" loading="lazy" className={img} />
      </div>
    </div>
  );
}

/** Screenshots in phone frames, all visible at once; long screens scroll inside their frame. */
function ScreenGallery({ screens }: { screens: NonNullable<Project["screens"]> }) {
  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-3 md:gap-4">
      {screens.map((s) => (
        <li key={s.src} className="basis-[calc(50%-0.375rem)] sm:basis-[calc(25%-0.5625rem)] md:basis-[calc(25%-0.75rem)]">
          <div className="no-scrollbar aspect-[9/18] overflow-y-auto overscroll-contain rounded-[1.2rem] border-[3px] border-ink bg-ink shadow-lg shadow-night/20" tabIndex={0} aria-label={s.alt}>
            <img src={s.src} alt={s.alt} loading="lazy" className="block w-full rounded-[1rem]" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A web screenshot as a rounded window, without browser chrome. */
function BrowserFrame({ src, alt, className = "", natural = false }: { src: string; alt: string; className?: string; natural?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl shadow-xl shadow-night/30 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`block w-full ${natural ? "" : "aspect-[1888/888] object-cover object-top"}`} />
    </div>
  );
}

/** Two browser windows on the card: one behind, one in front. */
function BrowserStack({ screens }: { screens: NonNullable<Project["screens"]> }) {
  const back = screens[1] ?? screens[0];
  return (
    <div aria-hidden className="absolute inset-0">
      <BrowserFrame src={back.src} alt="" className="absolute top-[12%] right-[6%] w-[70%] rotate-[4deg] opacity-90 transition duration-500 group-hover:translate-x-1.5 group-hover:rotate-[6deg]" />
      <BrowserFrame src={screens[0].src} alt="" className="absolute top-[34%] left-[6%] z-10 w-[76%] -rotate-[3deg] transition duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-[4deg]" />
    </div>
  );
}

/** Web screenshots in browser frames, two per row on wider screens. */
function BrowserGallery({ screens }: { screens: NonNullable<Project["screens"]> }) {
  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-3 md:gap-4">
      {screens.map((s) => (
        <li key={s.src} className="basis-full sm:basis-[calc(50%-0.375rem)] md:basis-[calc(50%-0.5rem)]">
          <BrowserFrame src={s.src} alt={s.alt} natural className="shadow-lg shadow-night/20" />
        </li>
      ))}
    </ul>
  );
}

function CarouselArrow({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 1 ? "Next project" : "Previous project"}
      className={`absolute top-[calc(min(22rem,80vw)*0.375)] z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/70 text-ink shadow-lg shadow-night/15 backdrop-blur-md transition hover:scale-110 hover:bg-white disabled:pointer-events-none disabled:opacity-0 md:top-[10.5rem] md:size-14 ${
        dir === 1 ? "right-3 md:right-10" : "left-3 md:left-10"
      }`}
    >
      <Icon name={dir === 1 ? "right" : "left"} size={22} />
    </button>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="no-scrollbar m-auto max-h-[88vh] w-[min(42rem,92vw)] overflow-y-auto overscroll-contain rounded-3xl bg-[#fbf5f8] p-0 text-ink shadow-2xl dark:bg-[#251e38] dark:text-white"
    >
      {project && (
        <div className="p-6 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-pink-deep uppercase">{project.category}</p>
              <h3 className="font-display mt-2 text-2xl leading-tight font-bold md:text-3xl">{project.name}</h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/5 hover:bg-ink/10 dark:bg-white/10 dark:hover:bg-white/15">
              <Icon name="close" />
            </button>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-ink/50 dark:text-white/50">Role</dt>
              <dd className="font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="text-ink/50 dark:text-white/50">Year</dt>
              <dd className="font-medium">{project.year}</dd>
            </div>
          </dl>
          {project.screens &&
            (project.device === "browser" ? <BrowserGallery screens={project.screens} /> : <ScreenGallery screens={project.screens} />)}
          <p className="mt-6 leading-relaxed text-ink/75 sm:text-justify dark:text-white/75">{project.description}</p>
          {project.tech && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full bg-lavender/50 px-3 py-1 text-xs font-medium dark:bg-lavender/20">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">
            {project.link ? (
              <a
                href={project.link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-night-2 dark:bg-pink dark:text-ink dark:hover:bg-blush"
              >
                {project.link.label} <Icon name="arrow" size={16} />
              </a>
            ) : (
              <span className="text-sm text-ink/50 dark:text-white/50">Repository coming soon</span>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
