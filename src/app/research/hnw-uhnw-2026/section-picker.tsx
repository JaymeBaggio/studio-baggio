"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./hnw-report.module.css";

export type PickerItem = { id: string; label: string };

type SmoothScroller = {
  scrollTo: (target: number, options?: { duration?: number; easing?: (t: number) => number }) => void;
};

// The report's sections, listed down the left. The square beside a name is blue while that section
// is being read; a name jumps to its section.
export function SectionPicker({ items }: { items: PickerItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const frame = useRef(0);
  const glide = useRef(0);

  useEffect(() => {
    const read = () => {
      // The section whose top has passed a line a third of the way down the window.
      const line = window.innerHeight / 3;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    const queue = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame.current);
      cancelAnimationFrame(glide.current);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [items]);

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    cancelAnimationFrame(glide.current);
    const from = window.scrollY;
    const to = el.getBoundingClientRect().top + from - 96;
    history.replaceState(null, "", `#${id}`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, to);
      return;
    }
    const ease = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);
    // The site's smooth scroll owns the page position where it is running, so the jump goes through it.
    const smooth = (window as Window & { __sbLenis?: SmoothScroller }).__sbLenis;
    if (smooth) {
      smooth.scrollTo(to, { duration: 0.8, easing: ease });
      return;
    }
    let start = 0;
    const step = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / 800);
      window.scrollTo(0, from + (to - from) * ease(t));
      if (t < 1) glide.current = requestAnimationFrame(step);
    };
    glide.current = requestAnimationFrame(step);
  };

  return (
    <nav className={styles.picker} aria-label="Sections">
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.pick}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(event) => go(event, item.id)}
            >
              <i aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
