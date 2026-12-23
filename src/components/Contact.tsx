import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { profile } from "../data";
import { Icon, Reveal } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="bg-light relative flex min-h-svh flex-col px-6 pt-24 pb-8 md:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <Reveal as="h2" className="font-display text-[clamp(2.8rem,9vw,7.5rem)] leading-[0.95] font-extrabold tracking-tight text-ink dark:text-white">
          Have an idea?
          <br />
          Let&apos;s talk.
        </Reveal>
        <Reveal delay={200} className="relative z-20 mt-10 flex flex-wrap gap-3">
          <ContactMenu
            placement="below-left"
            triggerClassName="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white shadow-lg shadow-night/20 hover:bg-night-2 dark:bg-pink dark:text-ink dark:hover:bg-blush"
          >
            Contact me <Icon name="arrow" size={16} />
          </ContactMenu>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink/80 px-6 py-3 font-semibold text-ink hover:bg-white/50 dark:border-white/70 dark:text-white dark:hover:bg-white/10"
          >
            View GitHub <Icon name="arrow" size={16} />
          </a>
        </Reveal>
      </div>

      <footer className="mx-auto mt-12 flex w-full max-w-6xl items-center justify-between border-t border-ink/10 pt-6 pr-16 text-xs text-ink/50 md:pr-0 dark:border-white/10 dark:text-white/50">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top" className="hover:text-ink dark:hover:text-white">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}

export function FloatingEmail() {
  return (
    <div className="fixed right-5 bottom-5 z-40">
      <ContactMenu
        placement="above-right"
        ariaLabel={`Email ${profile.shortName}`}
        triggerClassName="grid size-12 place-items-center rounded-full bg-pink text-ink shadow-lg shadow-night/30 transition hover:scale-110 hover:bg-pink-deep hover:text-white"
      >
        <Icon name="mail" size={20} />
      </ContactMenu>
    </div>
  );
}

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers without clipboard permission
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

/**
 * Contact button that opens a small menu: Gmail in a new tab, copy the address,
 * or the device's email app (mailto). mailto alone fails on laptops with no mail app set up.
 */
function ContactMenu({
  children,
  triggerClassName,
  placement,
  ariaLabel,
}: {
  children: ReactNode;
  triggerClassName: string;
  placement: "below-left" | "above-right";
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onCopy = async () => {
    await copyText(profile.email);
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 1400);
  };

  const pos = placement === "below-left" ? "top-full left-0 mt-3 origin-top-left" : "right-0 bottom-full mb-3 origin-bottom-right";
  const item = "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-ink hover:bg-blush focus-visible:bg-blush focus-visible:outline-none dark:text-white dark:hover:bg-white/10 dark:focus-visible:bg-white/10";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={menuId}
        className={triggerClassName}
      >
        {children}
      </button>

      <div
        id={menuId}
        className={`absolute z-50 w-64 rounded-2xl border border-ink/5 bg-white p-2 shadow-2xl shadow-night/25 dark:border-white/10 dark:bg-[#2a2240] dark:shadow-black/40 transition duration-200 ${pos} ${
          open ? "scale-100 opacity-100" : "pointer-events-none invisible scale-95 opacity-0"
        }`}
      >
        <p className="truncate px-3 pt-1.5 pb-2 text-xs text-ink/50 dark:text-white/50">{profile.email}</p>
        <a href={gmailUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={item}>
          <Icon name="external" size={16} className="text-pink-deep" /> Open in Gmail
        </a>
        <button type="button" onClick={onCopy} className={item} aria-live="polite">
          <Icon name={copied ? "check" : "copy"} size={16} className={copied ? "text-green-600" : "text-pink-deep"} />
          {copied ? "Email copied!" : "Copy email"}
        </button>
        <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className={item}>
          <Icon name="mail" size={16} className="text-pink-deep" /> Open email app
        </a>
      </div>
    </div>
  );
}
