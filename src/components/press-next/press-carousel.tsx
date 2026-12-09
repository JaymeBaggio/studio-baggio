"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type KeyboardEvent } from "react";
import s from "@/components/home-next/home-next.module.css";
import o from "@/components/home-next/software-options.module.css";
import c from "./press-carousel.module.css";

// The Press page: every article as a card in one carousel. The card in the middle is the article on
// show, with its summary, a line from it and its links; the one before and the one after wait either
// side as small cards. Changing article glides the cards across: each card's paper resizes, its
// words fade, nothing is drawn scaled. Under 1200px the cards sit in a row that is swiped sideways,
// one card to a screen. Every card's words and links are in the page before any script runs.

export type PressItem = {
  publication: string;
  // `inset`: empty space at the left of the file, at this height, so the mark starts on the text edge.
  logo: { src: string; height: number; inset?: number };
  date: string;
  title: string;
  meta: string;
  description: string;
  pullout?: string;
  // The line is the person's own words, so it is set as a quote.
  quotation?: boolean;
  links: { label: string; href: string; external?: boolean }[];
};

const arrow = (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
    <path
      d="M0 8.88482V6.76069L13.2244 6.78353L12.8362 6.3724L7.94837 1.50745L9.41014 0L17.2672 7.81133L9.43298 15.6455L7.94837 14.1381L13.2473 8.86198L0 8.88482Z"
      fill="currentColor"
    />
  </svg>
);

// Places across the row, as shares of the row: small card 20, gap 2, large card 56, gap 2, small card 20.
// A card is as wide as the large one, so its moves are given in its own widths.
const step = (22 / 56) * 100;
const afterCentre = (80 / 56) * 100;
const smallScale = 20 / 56;

function distanceOf(index: number, active: number, count: number) {
  let distance = (((index - active) % count) + count) % count;
  if (distance > count / 2) distance -= count;
  return distance;
}

const placeOf = (distance: number) =>
  distance <= 0 ? (distance + 1) * step : afterCentre + (distance - 1) * step;

function Identity({ item }: { item: PressItem }) {
  return (
    <div className={c.identity}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.logo.src} alt={item.publication} style={{ height: item.logo.height, marginLeft: item.logo.inset ? -item.logo.inset : undefined }} />
      <span className={s.grey}>{item.date}</span>
    </div>
  );
}

// `children` sit under the row of cards, inside the same frame, so the page reads as one screen.
export function PressCarousel({
  title,
  items,
  children,
}: {
  title: string;
  items: PressItem[];
  children?: ReactNode;
}) {
  const count = items.length;
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<Array<HTMLElement | null>>([]);
  const fulls = useRef<Array<HTMLDivElement | null>>([]);
  const compacts = useRef<Array<HTMLDivElement | null>>([]);
  const roomy = useRef(true);
  const still = useRef(false);
  const [[active, previous], setShown] = useState<[number, number]>([0, 0]);
  const [wide, setWide] = useState(true);
  // Heights as laid out: each large card is as tall as its own words; the small ones share a height.
  const [sizes, setSizes] = useState<{ stage: number; side: number; full: number[] } | null>(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const room = window.matchMedia("(min-width: 1200px)");
    const sync = () => {
      still.current = calm.matches;
      roomy.current = room.matches;
      setWide(room.matches);
    };
    sync();
    calm.addEventListener("change", sync);
    room.addEventListener("change", sync);
    return () => {
      calm.removeEventListener("change", sync);
      room.removeEventListener("change", sync);
    };
  }, []);

  const measure = useCallback(() => {
    const full = fulls.current.map((element) => element?.offsetHeight ?? 0);
    // A small card is as tall as the longest of the small ones, measured without the height it is given.
    const side = Math.max(
      ...compacts.current.map((element) => {
        if (!element) return 0;
        const set = element.style.height;
        element.style.height = "auto";
        const height = element.offsetHeight;
        element.style.height = set;
        return height;
      }),
    );
    const stage = Math.max(side, ...full);
    if (!stage) return;
    setSizes((current) =>
      current && current.stage === stage && current.side === side && current.full.every((value, i) => value === full[i])
        ? current
        : { stage, side, full },
    );
  }, []);

  useLayoutEffect(() => {
    if (!wide) return;
    const element = track.current;
    if (!element) return;
    measure();
    let width = element.clientWidth;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      measure();
    });
    observer.observe(element);
    document.fonts?.ready.then(measure);
    const images = Array.from(element.querySelectorAll("img"));
    images.forEach((image) => image.complete || image.addEventListener("load", measure, { once: true }));
    return () => {
      observer.disconnect();
      images.forEach((image) => image.removeEventListener("load", measure));
    };
  }, [wide, measure]);

  const go = useCallback(
    (index: number) => {
      const next = ((index % count) + count) % count;
      // Swiped row: bring the card across; the row reports which card is on show once it arrives.
      if (!roomy.current) {
        const row = track.current;
        const card = cards.current[next];
        if (row && card) {
          const start = parseFloat(getComputedStyle(row).paddingLeft) || 0;
          row.scrollTo({ left: card.offsetLeft - start, behavior: still.current ? "auto" : "smooth" });
        }
        return;
      }
      setShown(([current]) => (next === current ? [current, current] : [next, current]));
    },
    [count],
  );

  // Swiped row: the card that fills the row is the article on show.
  useEffect(() => {
    if (wide) return;
    const row = track.current;
    if (!row) return;
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = cards.current.indexOf(entry.target as HTMLElement);
          if (index >= 0) setShown(([current]) => (index === current ? [current, current] : [index, current]));
        });
      },
      { root: row, threshold: 0.6 },
    );
    cards.current.forEach((card) => card && seen.observe(card));
    return () => seen.disconnect();
  }, [wide]);

  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    go(active + (event.key === "ArrowLeft" ? -1 : 1));
  };

  return (
    <section
      className={`${s.section} ${s.soft} ${c.section}`}
      aria-roledescription="carousel"
      aria-labelledby="press-title"
      onKeyDown={onKey}
    >
      <div className={s.frame}>
        <header className={`${o.head} ${c.head}`}>
          <h1 className={s.title} id="press-title" data-hn-wipe>
            {title}
            <i className={s.mark} aria-hidden="true" />
          </h1>
          <div className={`${o.controls} ${c.controls}`}>
            <span className={`${s.grey} ${c.count}`} aria-live="polite" aria-atomic="true">
              {active + 1} of {count}
            </span>
            <button
              type="button"
              className={o.control}
              data-previous
              aria-label="Previous article"
              onClick={() => go(active - 1)}
            >
              <span className={o.arrow} aria-hidden="true">
                {arrow}
                {arrow}
              </span>
            </button>
            <button type="button" className={o.control} aria-label="Next article" onClick={() => go(active + 1)}>
              <span className={o.arrow} aria-hidden="true">
                {arrow}
                {arrow}
              </span>
            </button>
          </div>
        </header>

        <div
          className={c.track}
          ref={track}
          tabIndex={-1}
          data-hn-fade
          data-press-track
          data-ready={sizes ? "true" : "false"}
          style={
            sizes
              ? ({ "--stage": `${sizes.stage}px`, "--side": `${sizes.side}px` } as CSSProperties)
              : undefined
          }
        >
          {items.map((item, index) => {
            const distance = distanceOf(index, active, count);
            const centre = distance === 0;
            const beside = Math.abs(distance) === 1;
            const slot = centre ? "centre" : distance === -1 ? "before" : distance === 1 ? "after" : "away";
            // A card that goes round the back to the other end does not cross the row in view.
            const round = Math.abs(distance - distanceOf(index, previous, count)) > 2;
            const height = sizes ? (centre ? sizes.full[index] : sizes.side) / sizes.stage : 1;
            return (
              <article
                key={item.links[0].href}
                ref={(element) => {
                  cards.current[index] = element;
                }}
                className={c.card}
                data-slot={slot}
                data-round={round ? "true" : undefined}
                inert={wide && !centre && !beside}
                style={
                  {
                    "--x": `${placeOf(distance)}%`,
                    "--sx": centre ? 1 : smallScale,
                    "--sy": height,
                    "--py": sizes && !centre ? `${(sizes.stage - sizes.side) / 2}px` : "0px",
                  } as CSSProperties
                }
              >
                <div className={c.paper} aria-hidden="true" />
                <div
                  className={c.full}
                  ref={(element) => {
                    fulls.current[index] = element;
                  }}
                  inert={wide && !centre}
                >
                  <Identity item={item} />
                  <h2 className={`${s.heading} ${c.name}`}>{item.title}</h2>
                  <p className={`${s.grey} ${c.meta}`}>{item.meta}</p>
                  <p className={c.text}>{item.description}</p>
                  {item.pullout ? (
                    item.quotation ? (
                      <blockquote className={`${c.line} ${c.quote}`}>
                        <p>{`“${item.pullout}”`}</p>
                      </blockquote>
                    ) : (
                      <p className={c.line}>{item.pullout}</p>
                    )
                  ) : null}
                  <div className={c.links}>
                    {item.links.map((link) =>
                      link.external ? (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      ) : (
                        <a key={link.href} href={link.href}>
                          {link.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
                {/* The small card: the article's publication, date and name, and the button that brings it to the middle. */}
                <div
                  className={c.compact}
                  ref={(element) => {
                    compacts.current[index] = element;
                  }}
                  inert={!wide || !beside}
                >
                  <Identity item={item} />
                  <button
                    type="button"
                    className={c.pick}
                    onClick={() => {
                      // The small card stops being a button once it is the one on show: the row keeps the
                      // keyboard, so the arrow keys go on working.
                      track.current?.focus({ preventScroll: true });
                      go(index);
                    }}
                  >
                    {item.title}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <noscript>
          <style>{`[data-press-track]{opacity:1!important}`}</style>
        </noscript>
        {children}
      </div>
    </section>
  );
}
