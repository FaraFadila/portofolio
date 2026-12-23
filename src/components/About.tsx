import { useEffect, useRef, useState } from "react";
import { certificates, experience, profile } from "../data";
import faraCoffee from "../assets/fara-coffee.webp";
import { Icon, Reveal } from "./ui";

type Cert = (typeof certificates)[number];

export default function About() {
  const [cert, setCert] = useState<Cert | null>(null);

  return (
    <section id="about" className="bg-dark relative px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[5fr_6fr] md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal className="aspect-[3/4] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40">
            <img src={faraCoffee} alt={profile.name} className="h-full w-full object-cover object-[50%_40%]" loading="lazy" />
          </Reveal>
        </div>

        <div>
          <Reveal as="h2" className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-bold tracking-tight">
            About me
          </Reveal>
          <Reveal delay={100}>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-pink/90 px-3 py-1 text-xs font-medium text-ink">
              <Icon name="spark" size={12} /> {profile.education.major} · {profile.education.schoolShort}
            </span>
            <p className="mt-6 leading-relaxed text-white/75 sm:text-justify">
              I&apos;m {profile.name}, studying {profile.education.major} at the {profile.education.school} ({profile.education.period}).{" "}
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={150} className="mt-12">
            <h3 className="text-xs tracking-[0.3em] text-white/50 uppercase">Experience</h3>
            <p className="mt-4 text-lg font-semibold">{experience.title}</p>
            <p className="text-sm text-white/55">{experience.event}</p>
          </Reveal>
          <ul className="mt-5 space-y-3">
            {experience.points.map((pt, i) => (
              <Reveal as="li" key={pt} delay={i * 90} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-white/80 sm:text-justify">
                {pt}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12">
            <h3 className="text-xs tracking-[0.3em] text-white/50 uppercase">Certifications</h3>
          </Reveal>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {certificates.map((c, i) => (
              <Reveal key={c.title} delay={i * 120}>
                <button
                  type="button"
                  onClick={() => setCert(c)}
                  className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left hover:border-pink/60 focus-visible:outline-2 focus-visible:outline-pink"
                >
                  <img src={c.image} alt="" className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="p-4">
                    <p className="text-sm font-semibold">{c.title}</p>
                    <p className="mt-1 text-xs text-white/55">
                      {c.issuer} · {c.date}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap gap-2 text-sm">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 hover:bg-white/10">
              <Icon name="mail" size={15} /> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 hover:bg-white/10">
              <Icon name="github" size={15} /> FaraFadila
            </a>
          </Reveal>
        </div>
      </div>

      <CertDialog cert={cert} onClose={() => setCert(null)} />
    </section>
  );
}

function CertDialog({ cert, onClose }: { cert: Cert | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (cert && !d.open) d.showModal();
    if (!cert && d.open) d.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(60rem,94vw)] overflow-hidden rounded-3xl bg-[#fbf5f8] p-0 text-ink shadow-2xl dark:bg-[#251e38] dark:text-white"
    >
      {cert && (
        <>
          <img src={cert.image} alt={`Certificate: ${cert.title}`} className="w-full" />
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="font-semibold">{cert.title}</p>
              <p className="text-sm text-ink/60 dark:text-white/55">
                {cert.issuer} · {cert.date}
              </p>
            </div>
            <div className="flex gap-2">
              {"verify" in cert && cert.verify && (
                <a href={cert.verify} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-pink dark:text-ink">
                  Verify on Credly <Icon name="arrow" size={14} />
                </a>
              )}
              <button type="button" onClick={onClose} className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:border-white/25 dark:hover:bg-white/10">
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
