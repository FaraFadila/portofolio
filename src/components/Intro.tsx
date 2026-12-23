import { profile } from "../data";
import { useInView, useTypewriter } from "../hooks";
import faraLaptop from "../assets/fara-laptop.webp";
import { Reveal } from "./ui";

const headline = ["I design and build user-focused web & mobile apps."];

export default function Intro() {
  const [ref, inView] = useInView<HTMLHeadingElement>(0.4);
  const { text, done } = useTypewriter(headline, { start: inView, loop: false, speed: 45 });

  return (
    <section
      id="intro"
      className="bg-light relative z-10 -mt-px flex min-h-[calc(100svh-5rem)] scroll-mt-20 flex-col justify-center rounded-t-[2.5rem] px-6 pt-28 pb-24 shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.5)] md:px-12 md:pt-36 md:pb-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-night/25">
            <img src={faraLaptop} alt={`${profile.name} working on a laptop`} className="h-full w-full object-cover object-[50%_35%]" loading="lazy" />
          </div>
          <span className="font-script absolute -top-8 right-2 rotate-[-6deg] text-5xl text-pink-deep md:-right-6 md:text-6xl">
            Fara Fadila
          </span>
          <TabletMockup />
        </Reveal>

        <div>
          <h1 ref={ref} className="font-display min-h-[3.6em] text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-bold tracking-tight text-ink dark:text-white">
            <span className={done ? "" : "caret"}>{text}</span>
            <span className="sr-only">{headline[0]}</span>
          </h1>
          <Reveal delay={200}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70 dark:text-white/70 sm:text-justify md:text-lg">{profile.bio}</p>
            <p className="mt-4 text-sm font-medium text-ink/60 dark:text-white/55">
              {profile.education.major} · {profile.education.schoolShort} · {profile.education.period}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Tilted tablet overlapping the photo. Screen is a simple dashboard drawing until project screenshots arrive. */
function TabletMockup() {
  return (
    <div
      aria-hidden="true"
      className="absolute -bottom-10 -left-4 w-[50%] rotate-[7deg] rounded-[1.4rem] shadow-2xl shadow-night/30 md:-left-12"
    >
      <div className="aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-[#f7f4fb] p-3">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-pink" />
          <span className="h-1.5 w-12 rounded-full bg-ink/15" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["bg-pink/60", "bg-lavender", "bg-peach/80"].map((c) => (
            <div key={c} className={`h-7 rounded-md ${c}`} />
          ))}
        </div>
        <div className="mt-2 flex h-[45%] items-end gap-1.5 rounded-md bg-white p-2">
          {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-lavender" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
