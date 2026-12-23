import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTheme } from "../hooks";
import { Icon } from "./ui";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact me" },
] as const;

type SectionId = (typeof links)[number]["id"];

export default function Navbar() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const lockUntil = useRef(0); // while a clicked link is smooth-scrolling, ignore scroll-spy

  // Scroll-spy: the active link is the last section whose top has passed 40% of the viewport.
  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > window.innerHeight * 0.6);
      if (Date.now() < lockUntil.current) return;

      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: SectionId | null = null;
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Sliding white pill that sits behind the active link.
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? itemRefs.current[active] : null;
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const onClick = (id: SectionId) => {
    setActive(id);
    lockUntil.current = Date.now() + 1200;
  };

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 flex justify-center px-4 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"
      }`}
    >
      <nav
        aria-label="Main"
        className="flex w-full max-w-3xl items-center justify-between rounded-full border border-white/40 bg-lavender/45 py-2 pr-1.5 pl-4 sm:pr-2 sm:pl-5 shadow-lg shadow-night/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#2a2240]/60 dark:shadow-black/30"
      >
        <a href="#top" className="font-display text-[15px] font-bold whitespace-nowrap text-ink sm:text-lg dark:text-white">
          portfolio<span className="text-pink-deep">.</span>
        </a>
        <div className="flex items-center gap-0.5 sm:gap-2">
        <div className="relative flex items-center text-[13px] sm:gap-1 sm:text-sm">
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 rounded-full bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] ${
              pill ? "opacity-100" : "opacity-0"
            }`}
            style={pill ? { left: pill.left, width: pill.width } : undefined}
          />
          {links.map(({ id, label }) => (
            <a
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              href={`#${id}`}
              onClick={() => onClick(id)}
              aria-current={active === id ? "location" : undefined}
              className={`relative rounded-full px-2 py-1.5 whitespace-nowrap transition-colors sm:px-4 ${
                active === id ? "font-medium text-ink" : "text-ink/70 hover:text-ink dark:text-white/70 dark:hover:text-white"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
        <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="grid size-7 shrink-0 place-items-center rounded-full text-ink/75 transition hover:bg-white/50 hover:text-ink sm:size-9 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
    >
      <Icon name={dark ? "sun" : "moon"} size={17} />
    </button>
  );
}
