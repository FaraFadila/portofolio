import { useEffect, useRef, useState, type RefObject } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** true once the element has entered the viewport (stays true). */
export function useInView<T extends Element>(threshold = 0.2): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, inView]);
  return [ref, inView];
}

/** Types out phrases one character at a time; loops through them unless loop=false. */
export function useTypewriter(phrases: string[], { start = true, loop = true, speed = 55, pause = 1600 } = {}) {
  const [text, setText] = useState(() => (prefersReducedMotion() ? phrases[0] : ""));
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!start || prefersReducedMotion()) return;
    let i = 0;
    let len = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const phrase = phrases[i];
      if (!deleting) {
        len++;
        setText(phrase.slice(0, len));
        if (len === phrase.length) {
          if (!loop) {
            setDone(true);
            return;
          }
          deleting = true;
          timer = window.setTimeout(tick, pause);
          return;
        }
        timer = window.setTimeout(tick, speed);
      } else {
        len--;
        setText(phrase.slice(0, len));
        if (len === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, speed / 2);
      }
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, [phrases, start, loop, speed, pause]);

  return { text, done };
}

/** Counts from `from` to `to` once `start` becomes true. */
export function useCountUp(to: number, start: boolean, from = 0, duration = 1400) {
  const [value, setValue] = useState(prefersReducedMotion() ? to : from);
  useEffect(() => {
    if (!start || prefersReducedMotion()) return;
    let raf: number;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, from, start, duration]);
  return value;
}

export type Theme = "light" | "dark";
const THEME_KEY = "theme";

/** Light by default; a visitor's choice is saved and restored (see the inline script in index.html). */
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage blocked: theme just won't be remembered */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}
