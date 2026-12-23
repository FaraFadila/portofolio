import { useEffect, useState } from "react";
import { heroPhrases, heroWords, profile, skills } from "../data";
import { prefersReducedMotion, useTypewriter } from "../hooks";
import fara from "../assets/fara.webp";
import { AccentChip } from "./ui";

// Corner placement for the four big words (top-left, top-right, bottom-left, bottom-right).
const wordPos = [
  "bottom-[34%] left-[6%] md:bottom-auto md:top-[20%] md:left-[4%]",
  "bottom-[27%] right-[6%] md:bottom-auto md:top-[26%] md:right-[4%]",
  "bottom-[20%] left-[6%] md:bottom-[30%] md:left-[5%]",
  "bottom-[13%] right-[6%] md:bottom-[24%] md:right-[5%]",
];

export default function Hero() {
  const { text } = useTypewriter(heroPhrases);

  return (
    <section id="top" className="bg-dark sticky top-0 h-svh min-h-[560px] overflow-hidden">
      {heroWords.map((w, i) => (
        <span
          key={w}
          className={`hero-word font-display absolute text-[clamp(1.6rem,8vw,2.6rem)] md:text-[clamp(2.5rem,4.2vw,4.4rem)] leading-none font-extrabold tracking-tight text-white/95 uppercase select-none ${wordPos[i]}`}
          style={{ "--delay": `${1300 + i * 140}ms` } as React.CSSProperties}
        >
          {w}
        </span>
      ))}

      <IdCard />

      <p className="absolute bottom-6 left-[5%] text-sm text-white/70 md:text-base" aria-live="polite">
        <span className="caret">{text}</span>
      </p>
      <a href="#intro" className="absolute right-[5%] bottom-6 hidden text-xs md:block tracking-[0.25em] text-white/50 uppercase hover:text-white">
        Scroll ↓
      </a>
    </section>
  );
}

function IdCard() {
  const [flipped, setFlipped] = useState(false);
  const [paused, setPaused] = useState(false);

  // Auto flip every few seconds, like the reference. Hover/focus pauses it.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => setFlipped((f) => !f), 3400);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="lanyard absolute top-0 left-1/2 -ml-[115px] flex w-[230px] flex-col items-center md:-ml-[160px] md:w-[320px]">
      {/* strap + clip */}
      <div className="strap h-[12svh] w-5 md:h-[19vh] md:w-6" />
      <div className="-mt-1 h-5 w-10 rounded-b-md border-2 border-white/60 bg-white/20 backdrop-blur" />
      <div className="-mt-1 h-2 w-16 rounded-full bg-white/50" />

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label={flipped ? "Show front of ID card" : "Show back of ID card"}
        className="card-3d mt-1 block h-[min(330px,42svh)] w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink md:h-[min(460px,62vh)]"
      >
        <div className={`card-inner relative h-full w-full ${flipped ? "is-flipped" : ""}`}>
          {/* Front */}
          <div className="card-face absolute inset-0 flex flex-col rounded-2xl border border-white/50 bg-[#fbf5f8] p-3 md:p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between text-[9px] font-semibold tracking-widest text-ink/50 uppercase md:text-[11px]">
              <span>{profile.education.schoolShort} · Informatics</span>
              <span className="size-2 rounded-full bg-pink-deep" />
            </div>
            <div className="relative mt-2 flex-1 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_30%,#f8c9dc,#f2a7c3)]">
              <img
                src={fara}
                alt={profile.name}
                className="absolute inset-0 h-full w-full scale-[1.55] object-cover object-[50%_18%] [transform-origin:50%_15%]"
              />
            </div>
            <div className="mt-2 flex items-end justify-between gap-2">
              <div>
                <p className="font-display text-2xl leading-none font-extrabold text-ink md:text-4xl">FARA</p>
                <p className="mt-1 text-[10px] leading-tight text-ink/60 md:text-xs">{profile.role}</p>
              </div>
              <span className="barcode mb-0.5 h-6 w-14 shrink-0 md:h-8 md:w-[4.5rem]" />
            </div>
            <span className="mt-2 self-start rounded-full bg-lavender/50 px-2 py-0.5 text-[9px] font-medium text-ink/70 md:px-2.5 md:text-[11px]">
              {profile.education.period}
            </span>
          </div>

          {/* Back */}
          <div className="card-face card-back absolute inset-0 flex flex-col rounded-2xl border border-white/50 bg-[#f6f2fb] p-4 md:p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <p className="text-xs font-semibold text-ink/70 md:text-sm">What I do</p>
            <ul className="mt-3 space-y-3 md:mt-4 md:space-y-4">
              {skills.map((s) => (
                <li key={s.title} className="flex items-start gap-2">
                  <AccentChip accent={s.accent} icon={s.icon} size="sm" />
                  <div>
                    <p className="text-[12px] font-semibold text-ink md:text-sm">{s.area}</p>
                    <p className="text-[10px] text-ink/55 md:text-xs">{s.tools}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="font-script mt-auto text-xl text-pink-deep md:text-3xl">Fara Fadila</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[9px] text-ink/50 md:text-[11px]">{profile.education.schoolShort} · {profile.education.period}</span>
              <span className="barcode h-5 w-14 md:h-7 md:w-[4.5rem]" />
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
