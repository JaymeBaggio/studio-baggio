"use client";

import { Tabs } from "@base-ui/react/tabs";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./home-next.module.css";
import o from "./software-options.module.css";
import c from "./software-carousel.module.css";
import { linkArrow, products, type Product } from "./software-options";

// "Our software": three products, one tile each. The tile in the middle is the product on show: its
// name, category and lines beside its film, its link as the strip at the foot. The other two wait
// either side as small tiles. Changing product morphs the tiles between those places (Details Vault
// "Morphing Carousel": the same card travels and resizes, its text swaps), and the film plays once
// the tile has landed. Arrangement after Calendly's customer stories.
// Under 1200px the three cards sit in a row that is swiped sideways, the next card showing at the edge.
// On the Products page (`page`) the same carousel fills the screen, its title is the page's own,
// and the product changes only when the visitor chooses. There each card also carries the
// product's sections: a row of tabs beside its name, and the section chosen takes the place of the
// film and the lines.

// The Details Vault's arrow, twice in each button for its clipped swap on hover.
const vaultArrow = (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
    <path
      d="M0 8.88482V6.76069L13.2244 6.78353L12.8362 6.3724L7.94837 1.50745L9.41014 0L17.2672 7.81133L9.43298 15.6455L7.94837 14.1381L13.2473 8.86198L0 8.88482Z"
      fill="currentColor"
    />
  </svg>
);

// From the Vault: a CSS linear() stop list as an easing function.
function linearEase(stops: string) {
  const points = stops.split(",").map((stop) => {
    const [value, position] = stop.trim().split(/\s+/);
    return {
      value: Number(value),
      position: position ? Number(position.replace("%", "")) / 100 : null,
    } as {
      value: number;
      position: number | null;
    };
  });
  points[0].position ??= 0;
  points[points.length - 1].position ??= 1;
  points.forEach((point, i) => {
    if (point.position !== null) return;
    let end = i;
    while (points[end].position === null) end += 1;
    const start = points[i - 1].position as number;
    point.position =
      start + ((points[end].position as number) - start) / (end - i + 1);
  });
  return (t: number) => {
    if (t <= 0) return points[0].value;
    if (t >= 1) return points[points.length - 1].value;
    const next = points.findIndex((point) => (point.position as number) >= t);
    const a = points[next - 1];
    const b = points[next];
    return (
      a.value +
      ((t - (a.position as number)) /
        ((b.position as number) - (a.position as number))) *
        (b.value - a.value)
    );
  };
}

// The Vault's card motion: a quick settle with a long tail, 0.96s.
const settle = linearEase(
  "0, 0.005, 0.02 2.1%, 0.081 4.7%, 0.467 15.7%, 0.563, 0.645, 0.717, 0.778 28.5%, 0.829 32%, 0.872 35.8%, 0.909 40.1%, 0.938 44.9%, 0.961 50.3%, 0.977 56.5%, 0.987 63.6%, 0.994 72.3%, 1",
);
const morph = {
  layout: { duration: 0.96, ease: settle },
  scale: { duration: 0.16 },
  y: { duration: 0.24, ease: [0.16, 0.82, 0.34, 1] as const },
};
// Text never travels in: it fades once the tile is nearly in place, and is gone before the tile moves far.
const arrive = {
  opacity: 1,
  transition: { duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] as const },
};
const leave = { opacity: 0, transition: { duration: 0.08 } };
const gone = { opacity: 0, transition: { duration: 0 } };
// No line is drawn round a tile or its film. Each sits on a tight neutral shadow, set in style so
// it keeps its size while the tile is resizing.
const tileEdge =
  "0px 1px 2px rgba(17, 17, 17, 0.08), 0px 10px 24px -14px rgba(17, 17, 17, 0.2)";
const filmEdge =
  "0px 1px 2px rgba(17, 17, 17, 0.12), 0px 12px 24px -14px rgba(17, 17, 17, 0.28)";

// Each product's film, cut for the card (1040 by 650), and its opening frame.
const film = (product: Product) => ({
  mp4: `/home-next/cards/${product.id}.mp4`,
  webm: `/home-next/cards/${product.id}.webm`,
  poster: `/home-next/cards/${product.id}-poster.webp`,
});
const filmAlt: Record<string, string> = {
  "business-tracker":
    "Business Tracker: one qualified lead close up, then the whole list, then a second person opened",
  last30days:
    "Last30Days: a finished report, then a new question typed, the research running and the report arriving",
  "calm-authority":
    "Calm Authority: the website's opening screen, then the results section with LinkedIn figures from early users",
};

type Slot = "centre" | "after" | "before";
const order: Slot[] = ["centre", "after", "before"];
const count = products.length;
// If a film cannot play, its product still gives way to the next after this long.
const turn = 8000;
// The film starts once the tile has landed.
const landing = 700;

// A hyphenated word stays on one line ("relationship-led"); the wording is unchanged.
const unbroken = (line: string) => line.replace(/(\p{L})-(\p{L})/gu, "$1‑$2");

export type ProductLink = { label: string; href: string };
// A section of a product's details: the tab's words and what the card shows when it is chosen.
// `side`: a section of words alone, which reads in the lines' place with the film still beside it.
export type ProductSection = { id: string; label: string; panel: ReactNode; side?: boolean };
// The first tab: the card as the homepage shows it, film and lines.
const overview = "overview";

function naming(product: Product, heading: "h2" | "h3" | false) {
  const Name = heading || "p";
  return (
    <>
      <Name className={`${s.heading} ${c.name}`}>{product.name}</Name>
      <p className={s.grey}>{product.category}</p>
    </>
  );
}

function lines(product: Product) {
  return (
    <div className={`${s.chunks} ${c.lines}`}>
      {product.lines.map((line) => (
        <p key={line} className={line === product.accentLine ? c.accent : undefined}>
          {unbroken(line)}
        </p>
      ))}
    </div>
  );
}

function copy(product: Product, heading: "h2" | "h3" | false) {
  return (
    <>
      {naming(product, heading)}
      {lines(product)}
    </>
  );
}

// A tile's contents. With sections it is also the tabs' root, for every tile of the carousel, so
// a tile keeps the same element as it moves between the middle and the sides.
function Inner({
  tabbed,
  value,
  onChange,
  children,
}: {
  tabbed: boolean;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return tabbed ? (
    <Tabs.Root className={c.inner} value={value} onValueChange={(next) => onChange(String(next))}>
      {children}
    </Tabs.Root>
  ) : (
    <div className={c.inner}>{children}</div>
  );
}

export function SoftwareCarousel({
  page = false,
  links,
  sections,
  extras,
}: {
  page?: boolean;
  links?: Record<string, ProductLink>;
  sections?: Record<string, ProductSection[]>;
  // What reads under a product's lines on its first view.
  extras?: Record<string, ReactNode>;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<Array<HTMLElement | null>>([]);
  const roomy = useRef(true);
  const fill = useRef<Array<HTMLElement | null>>([]);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const landAt = useRef(0);
  const still = useRef(false);
  const [[active, previous], setShown] = useState<[number, number | null]>([
    0,
    null,
  ]);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  // It moves on by itself, each film in turn, until the visitor chooses a product; then that film repeats.
  const [moves, setAuto] = useState(!page);
  // Under 1200px there are no side tiles, so nothing morphs: the cards sit in a row, swiped sideways.
  const [wide, setWide] = useState(true);
  // A swiped row never moves on by itself.
  const auto = moves && wide;
  const [failed, setFailed] = useState(false);
  // Which section of the product on show is open. A product always arrives on its film.
  const [tab, setTab] = useState(overview);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(element);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const room = window.matchMedia("(min-width: 1200px)");
    const sync = () => {
      still.current = calm.matches;
      if (calm.matches) setHeld(true);
      setWide(room.matches);
      roomy.current = room.matches;
    };
    sync();
    calm.addEventListener("change", sync);
    room.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      calm.removeEventListener("change", sync);
      room.removeEventListener("change", sync);
    };
  }, []);

  // The film plays unless a section has taken its place.
  const section = sections?.[products[active].id]?.find((part) => part.id === tab);
  const playing = inView && !held && (!section || Boolean(section.side));

  const go = useCallback((index: number) => {
    const next = ((index % count) + count) % count;
    // Swiped row: bring the card across; the row reports which card is on show once it arrives.
    if (!roomy.current) {
      const row = stage.current;
      const tile = tiles.current[next];
      if (row && tile) {
        const start = parseFloat(getComputedStyle(row).paddingLeft) || 0;
        row.scrollTo({
          left: tile.offsetLeft - start,
          behavior: still.current ? "auto" : "smooth",
        });
      }
      return;
    }
    setShown(([current, before]) => {
      if (next === current) return [current, before];
      landAt.current = performance.now() + landing;
      const video = videos.current[next];
      if (video && video.readyState > 0) video.currentTime = 0;
      return [next, current];
    });
    setFailed(false);
    setTab(overview);
  }, []);

  // Swiped row: the row is the browser's own sideways scroll, and nothing is redrawn while it moves.
  // Once it has come to rest, the card nearest its start is the product on show.
  useEffect(() => {
    if (wide) return;
    const row = stage.current;
    if (!row) return;
    let wait = 0;
    const rest = () => {
      const start = parseFloat(getComputedStyle(row).paddingLeft) || 0;
      let index = 0;
      let nearest = Infinity;
      tiles.current.forEach((tile, at) => {
        if (!tile) return;
        const away = Math.abs(tile.offsetLeft - start - row.scrollLeft);
        if (away < nearest) {
          nearest = away;
          index = at;
        }
      });
      landAt.current = 0;
      setShown(([current, before]) => {
        if (index === current) return [current, before];
        setTab(overview);
        return [index, current];
      });
      setFailed(false);
    };
    const moved = () => {
      window.clearTimeout(wait);
      wait = window.setTimeout(rest, 140);
    };
    row.addEventListener("scroll", moved, { passive: true });
    return () => {
      window.clearTimeout(wait);
      row.removeEventListener("scroll", moved);
    };
  }, [wide]);

  // The film of the product on show plays; every other one is stopped.
  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (video && index !== active) video.pause();
    });
    const video = videos.current[active];
    if (!video) return;
    if (!playing) {
      video.pause();
      return;
    }
    const wait = window.setTimeout(
      () => {
        video.play().catch(() => setFailed(true));
      },
      Math.max(0, landAt.current - performance.now()),
    );
    return () => window.clearTimeout(wait);
  }, [active, playing]);

  // The marker under the cards shows how far through its film the product is.
  useEffect(() => {
    fill.current.forEach((element, index) => {
      if (element && index !== active) element.style.transform = "scaleX(0)";
    });
    const element = fill.current[active];
    if (!element) return;
    if (!auto) {
      element.style.transform = "scaleX(1)";
      return;
    }
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const video = videos.current[active];
      const value =
        video && video.duration > 0
          ? Math.min(1, video.currentTime / video.duration)
          : 0;
      element.style.transform = `scaleX(${value})`;
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [active, auto, playing]);

  useEffect(() => {
    if (!failed || !auto || !playing) return;
    const wait = window.setTimeout(() => go(active + 1), turn);
    return () => window.clearTimeout(wait);
  }, [failed, auto, playing, active, go]);

  const show = (index: number) => {
    setAuto(false);
    if (!still.current) setHeld(false);
    go(index);
  };
  const toggle = () => {
    if (held) {
      setHeld(false);
      setAuto(true);
    } else setHeld(true);
  };

  const Title = page ? "h1" : "h2";
  // Which product, and how far through its film. On the Products page's wide layout the markers
  // sit in the title's row beside the arrows, so the card has the whole height under it.
  const markers = (
        <div className={c.dots}>
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={c.dot}
              data-on={index === active ? "true" : "false"}
              aria-label={`Show ${product.name}`}
              aria-current={index === active}
              onClick={() => show(index)}
            >
              <i
                aria-hidden="true"
                ref={(element) => {
                  fill.current[index] = element;
                }}
              />
            </button>
          ))}
        </div>
  );
  const linkOf = (product: Product) => links?.[product.id] ?? product.link;

  return (
    <section
      className={`${s.section} ${s.soft} ${page ? c.page : ""}`}
      id="software"
      aria-roledescription="carousel"
      aria-labelledby="software-title"
    >
      <div className={s.frame}>
        <header className={`${o.head} ${c.head}`}>
          <Title className={s.title} id="software-title" data-hn-wipe>
            Our software
            <i className={s.mark} aria-hidden="true" />
          </Title>
          <div className={`${o.controls} ${c.controls}`}>
            {page && wide ? markers : null}
            <button
              type="button"
              className={o.control}
              data-paused={held ? "true" : "false"}
              aria-label={held ? "Play" : "Pause"}
              title={held ? "Play" : "Pause"}
              onClick={toggle}
            >
              <i className={o.pauseMark} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={o.control}
              data-previous
              data-step
              aria-label="Previous product"
              onClick={() => show(active - 1)}
            >
              <span className={o.arrow} aria-hidden="true">
                {vaultArrow}
                {vaultArrow}
              </span>
            </button>
            <button
              type="button"
              className={o.control}
              data-step
              aria-label="Next product"
              onClick={() => show(active + 1)}
            >
              <span className={o.arrow} aria-hidden="true">
                {vaultArrow}
                {vaultArrow}
              </span>
            </button>
          </div>
        </header>
      </div>

      <div className={page ? c.bleed : s.frame}>
        <MotionConfig reducedMotion="user">
          <div className={c.stage} ref={stage} data-hn-fade>
            {/* Holds the stage at the height of the longest product, so nothing below moves when the product changes.
                It is also where every product's words are in the page before any script runs. */}
            <div className={c.sizer} aria-hidden="true" inert>
              {products.map((product, index) => {
                const parts = sections?.[product.id] ?? [];
                // The first product is named as a heading in its own card below; the other two are named here.
                const named = index === 0 ? false : page ? "h2" : "h3";
                const link = linkOf(product);
                return (
                  <div key={product.id} className={c.tile} data-full="true">
                    <div className={c.inner}>
                      <div className={c.media} />
                      {parts.length ? (
                        <>
                          <div className={c.top}>{naming(product, named)}</div>
                          <div className={c.tabs}>
                            <div className={c.tabList}>
                              <span className={c.tab}>Overview</span>
                              {parts.map((part) => (
                                <span key={part.id} className={c.tab}>
                                  {part.label}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className={c.copy}>
                            {lines(product)}
                            {extras?.[product.id]}
                          </div>
                          <div className={c.panels}>
                            {parts.map((part) => (
                              <div key={part.id} className={c.panel} data-side={part.side ? "true" : undefined}>
                                {part.panel}
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className={c.copy}>{copy(product, named)}</div>
                      )}
                      {index === 0 ? (
                        <div className={`${s.cardAction} ${c.action}`}>
                          <span>{link.label}</span>
                          {linkArrow}
                        </div>
                      ) : (
                        <a className={`${s.cardAction} ${c.action}`} href={link.href} tabIndex={-1}>
                          <span>{link.label}</span>
                          {linkArrow}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {products.map((product, index) => {
              const slot = order[(index - active + count) % count];
              const live = index === active;
              const full = live || !wide;
              const parts = sections?.[product.id] ?? [];
              const tabbed = parts.length > 0;
              const open = live ? tab : overview;
              const opened = parts.find((part) => part.id === open);
              const { mp4, webm, poster } = film(product);
              return (
                <motion.article
                  key={product.id}
                  ref={(element) => {
                    tiles.current[index] = element;
                  }}
                  layout={wide}
                  transition={morph}
                  className={c.tile}
                  data-slot={slot}
                  data-full={full ? "true" : "false"}
                  data-open={tabbed && full && opened ? (opened.side ? "side" : "section") : "film"}
                  // The one arriving in the middle passes over the one leaving it; the third crosses behind both.
                  style={{
                    zIndex: live ? 3 : index === previous ? 2 : 1,
                    boxShadow: tileEdge,
                  }}
                  whileHover={live && wide ? { y: -4 } : undefined}
                  whileTap={!live && wide ? { scale: 0.97 } : undefined}
                  // The press effect would make the card itself a tab stop; its own button already is one.
                  tabIndex={-1}
                >
                  <i className={c.shade} aria-hidden="true" />
                  {/* Clips to the tile while it resizes: text that has not been scaled never shows past its edge. */}
                  <Inner tabbed={tabbed} value={open} onChange={setTab}>
                    <motion.div
                      layout={wide}
                      transition={morph}
                      className={c.media}
                      style={{ boxShadow: filmEdge }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={poster}
                        alt={live ? filmAlt[product.id] : ""}
                        width={1040}
                        height={650}
                        loading="lazy"
                      />
                      {(live || index === previous) && (
                        <video
                          ref={(element) => {
                            videos.current[index] = element;
                            // Loaded before the page's scripts were listening: the film is already there.
                            if (element && element.readyState >= 2)
                              element.dataset.ready = "true";
                          }}
                          muted
                          playsInline
                          preload="auto"
                          loop={!auto}
                          tabIndex={-1}
                          aria-hidden="true"
                          data-on={live ? "true" : "false"}
                          onLoadedData={(event) => {
                            event.currentTarget.dataset.ready = "true";
                          }}
                          onEnded={() => {
                            if (live && auto) go(index + 1);
                          }}
                        >
                          <source src={mp4} type="video/mp4" />
                          <source
                            src={webm}
                            type="video/webm"
                            onError={() => {
                              if (live) setFailed(true);
                            }}
                          />
                        </video>
                      )}
                    </motion.div>
                    <AnimatePresence mode="popLayout" initial={false}>
                      {full ? (
                        <motion.div
                          key="copy"
                          layout={wide ? "position" : false}
                          transition={morph}
                          className={c.copy}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={leave}
                        >
                          {tabbed ? (
                            <>
                              {lines(product)}
                              {extras?.[product.id]}
                            </>
                          ) : (
                            copy(product, page ? "h2" : "h3")
                          )}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="label"
                          layout="position"
                          transition={morph}
                          className={c.label}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={leave}
                        >
                          <span className={c.labelName}>{product.name}</span>
                          <span className={s.grey}>{product.category}</span>
                        </motion.div>
                      )}
                      {full && tabbed ? (
                        <motion.div
                          key="top"
                          layout={wide ? "position" : false}
                          transition={morph}
                          className={c.top}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={leave}
                        >
                          {naming(product, "h2")}
                        </motion.div>
                      ) : null}
                      {full && tabbed ? (
                        <motion.div
                          key="tabs"
                          layout={wide ? "position" : false}
                          transition={morph}
                          className={c.tabs}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={leave}
                        >
                          <Tabs.List className={c.tabList} aria-label={`${product.name}: sections`}>
                            <Tabs.Tab value={overview} className={c.tab}>
                              Overview
                            </Tabs.Tab>
                            {parts.map((part) => (
                              <Tabs.Tab key={part.id} value={part.id} className={c.tab}>
                                {part.label}
                              </Tabs.Tab>
                            ))}
                          </Tabs.List>
                        </motion.div>
                      ) : null}
                      {full && tabbed ? (
                        <motion.div
                          key="panels"
                          className={c.panels}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={gone}
                        >
                          {parts.map((part) => (
                            <Tabs.Panel
                              key={part.id}
                              value={part.id}
                              className={c.panel}
                              data-side={part.side ? "true" : undefined}
                            >
                              {part.panel}
                            </Tabs.Panel>
                          ))}
                        </motion.div>
                      ) : null}
                      {full ? (
                        <motion.a
                          key="action"
                          layout={wide ? "position" : false}
                          transition={morph}
                          className={`${s.cardAction} ${c.action}`}
                          href={linkOf(product).href}
                          initial={{ opacity: 0 }}
                          animate={arrive}
                          exit={gone}
                        >
                          <span>{linkOf(product).label}</span>
                          {linkArrow}
                        </motion.a>
                      ) : (
                        <motion.button
                          key="pick"
                          type="button"
                          className={c.pick}
                          aria-label={`Show ${product.name}`}
                          onClick={() => show(index)}
                          exit={gone}
                        />
                      )}
                    </AnimatePresence>
                  </Inner>
                </motion.article>
              );
            })}
          </div>
        </MotionConfig>

        {page && wide ? null : markers}
      </div>
    </section>
  );
}
