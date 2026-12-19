"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect } from "react";
import d from "./enquire-drawer.module.css";
import s from "./home-next.module.css";
import v from "./home-sections.module.css";
import m from "./site-menu.module.css";
import c from "./software-carousel.module.css";
import o from "./software-options.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

// Emil Kowalski's strong ease-out for anything entering. The built-in eases are too weak to read as intended.
const easeOut = CustomEase.create("hnEaseOut", "M0,0 C0.23,1 0.32,1 1,1");
// The two curves the live site's opening argument uses: one for a line coming into focus, one for settling.
const scanOut = CustomEase.create("hnScanOut", "M0,0 C0.2,0.08 0.34,0.92 1,1");
const settleOut = CustomEase.create("hnSettleOut", "M0,0 C0.16,0.82 0.34,1 1,1");

export function HomeNextMotion() {
  // Magnetic: with a mouse, buttons and controls lean towards the cursor as it comes near and ease
  // back when it leaves; a card leans a little under it. Text links do not lean: in a list each one
  // dragged its neighbours about, so a text link only turns blue. The lean is set on the element's
  // own `translate`, so it adds to the lift and press the styles already give. Touch screens and
  // reduced motion get none of it.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // What leans, how far (px), and from how far outside its edge it starts to (px).
    const kinds: Array<[string, number, number]> = [
      [
        `.${s.button}, .${s.flowBack}, .${o.control}, .${c.dot}, .${d.close}, .${m.control}`,
        8,
        28,
      ],
      [`.${s.card}, .${v.area}, .${v.quoteCard}, .${v.stat}`, 5, 0],
    ];
    const at = new WeakMap<HTMLElement, { x: number; y: number }>();
    let px = -1e5;
    let py = -1e5;
    let frame = 0;
    const tick = () => {
      frame = 0;
      let moving = false;
      kinds.forEach(([selector, pull, reach]) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (el instanceof HTMLButtonElement && el.disabled) return;
          const now = at.get(el) ?? { x: 0, y: 0 };
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          const halfW = r.width / 2 + reach;
          const halfH = r.height / 2 + reach;
          const dx = px - (r.left - now.x + r.width / 2);
          const dy = py - (r.top - now.y + r.height / 2);
          const near = Math.abs(dx) <= halfW && Math.abs(dy) <= halfH;
          const tx = near ? (dx / halfW) * pull : 0;
          const ty = near ? (dy / halfH) * pull : 0;
          if (!near && !now.x && !now.y) return;
          now.x += (tx - now.x) * 0.16;
          now.y += (ty - now.y) * 0.16;
          if (Math.abs(tx - now.x) < 0.05 && Math.abs(ty - now.y) < 0.05) {
            now.x = tx;
            now.y = ty;
          } else {
            moving = true;
          }
          at.set(el, now);
          el.style.translate =
            now.x || now.y
              ? `${now.x.toFixed(2)}px ${now.y.toFixed(2)}px`
              : "";
        });
      });
      if (moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      kinds.forEach(([selector]) =>
        document
          .querySelectorAll<HTMLElement>(selector)
          .forEach((el) => (el.style.translate = "")),
      );
    };
  }, []);

  // Tiles marked data-hn-pull lean on a spring. Under the cursor a tile follows it, most at its
  // edges and not at all at its centre; outside, the lean fades to nothing over half the gap to the
  // next tile. So it never jumps as the cursor arrives, no two tiles lean at once, and on leaving it
  // settles back with a little give. The words inside travel slightly further than the tile.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const across = 5;
    const down = 3;
    const words = 0.6;
    const reach = 4;
    const stiffness = 220;
    const damping = 20;
    type Lean = { x: number; y: number; vx: number; vy: number };
    const at = new WeakMap<HTMLElement, Lean>();
    const place = (el: HTMLElement, x: number, y: number, by: number) => {
      el.style.translate =
        x || y ? `${(x * by).toFixed(2)}px ${(y * by).toFixed(2)}px` : "";
    };
    let px = -1e5;
    let py = -1e5;
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      const dt = Math.min(Math.max((time - last) / 1000, 1 / 240), 1 / 30);
      last = time;
      let moving = false;
      document.querySelectorAll<HTMLElement>("[data-hn-pull]").forEach((el) => {
        const now = at.get(el) ?? { x: 0, y: 0, vx: 0, vy: 0 };
        const r = el.getBoundingClientRect();
        if (!r.width) return;
        const halfW = r.width / 2;
        const halfH = r.height / 2;
        const dx = px - (r.left - now.x + halfW);
        const dy = py - (r.top - now.y + halfH);
        const outside = Math.max(Math.abs(dx) - halfW, Math.abs(dy) - halfH, 0);
        const hold = Math.max(1 - outside / reach, 0);
        const tx = hold * Math.max(-1, Math.min(1, dx / halfW)) * across;
        const ty = hold * Math.max(-1, Math.min(1, dy / halfH)) * down;
        now.vx += ((tx - now.x) * stiffness - now.vx * damping) * dt;
        now.vy += ((ty - now.y) * stiffness - now.vy * damping) * dt;
        now.x += now.vx * dt;
        now.y += now.vy * dt;
        const still =
          Math.abs(tx - now.x) < 0.02 &&
          Math.abs(ty - now.y) < 0.02 &&
          Math.abs(now.vx) < 0.5 &&
          Math.abs(now.vy) < 0.5;
        if (still) {
          now.x = tx;
          now.y = ty;
          now.vx = 0;
          now.vy = 0;
        } else {
          moving = true;
        }
        at.set(el, now);
        place(el, now.x, now.y, 1);
        Array.from(el.children).forEach((child) =>
          place(child as HTMLElement, now.x, now.y, words),
        );
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      document
        .querySelectorAll<HTMLElement>("[data-hn-pull], [data-hn-pull] > *")
        .forEach((el) => (el.style.translate = ""));
    };
  }, []);

  // Product videos rest on their opening screen (the poster). When one is reached it holds that screen
  // for a beat, then plays from the beginning, once. Reached again, it starts again from the beginning.
  // The visitor can pause or replay each one; a paused video stays paused. Under reduced motion nothing
  // plays until asked.
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("[data-hn-video]"),
    );
    const cleanups: Array<() => void> = [];
    const timers = new Map<HTMLVideoElement, number>();
    const label = (button: HTMLButtonElement | null, paused: boolean) => {
      if (!button) return;
      button.dataset.paused = String(paused);
      button.setAttribute("aria-label", paused ? "Play" : "Pause");
      button.title = paused ? "Play" : "Pause";
    };
    const buttonFor = (video: HTMLVideoElement) =>
      video.parentElement?.querySelector<HTMLButtonElement>(
        "[data-hn-video-toggle]",
      ) ?? null;
    const startFromOpening = (video: HTMLVideoElement, hold: number) => {
      window.clearTimeout(timers.get(video));
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Not loaded yet: it will start at the beginning anyway.
      }
      timers.set(
        video,
        window.setTimeout(() => {
          void video.play().catch(() => undefined);
          label(buttonFor(video), false);
        }, hold),
      );
    };
    videos.forEach((video) => {
      const button = buttonFor(video);
      if (reduce) video.dataset.held = "true";
      label(button, true);
      const onClick = () => {
        window.clearTimeout(timers.get(video));
        if (video.paused || video.ended) {
          video.dataset.held = "false";
          if (video.ended) startFromOpening(video, 0);
          else void video.play().catch(() => undefined);
          label(button, false);
        } else {
          video.dataset.held = "true";
          video.pause();
          label(button, true);
        }
      };
      const onEnded = () => label(button, true);
      button?.addEventListener("click", onClick);
      video.addEventListener("ended", onEnded);
      cleanups.push(() => {
        button?.removeEventListener("click", onClick);
        video.removeEventListener("ended", onEnded);
      });
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (video.dataset.held === "true") return;
          if (entry.isIntersecting) {
            startFromOpening(video, 900);
          } else {
            window.clearTimeout(timers.get(video));
            video.pause();
            label(buttonFor(video), true);
          }
        });
      },
      { threshold: 0.6 },
    );
    videos.forEach((video) => observer.observe(video));
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  // Opening: the headline comes into focus letter by letter, left to right, exactly as the big
  // "Last30 Days." letters do on last30days.app (each letter from a 12px blur over 0.85s). Once the
  // letters are split, each is nudged back to where the font's own spacing had it, so the words
  // look the same split as whole and nothing shifts at the end.
  useGSAP(() => {
    const title = document.querySelector<HTMLElement>("[data-hn-hero-title]");
    if (!title) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let split: SplitText | undefined;
      let tween: gsap.core.Tween | undefined;
      let live = true;
      const start = () => {
        if (!live) return;
        // Where each letter sits before splitting, measured from the letter before it.
        const before: number[] = [];
        const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        while (walker.nextNode()) {
          const node = walker.currentNode as Text;
          for (let i = 0; i < node.data.length; i += 1) {
            if (!node.data[i].trim()) continue;
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            before.push(range.getBoundingClientRect().left);
          }
        }
        split = SplitText.create(title, { type: "words,chars" });
        const chars = split.chars as HTMLElement[];
        const size = parseFloat(getComputedStyle(title).fontSize) || 1;
        if (chars.length === before.length) {
          // Read every letter first, then write: within a line, each letter keeps the distance
          // from the letter before it that it had in the whole headline.
          const after = chars.map((char) => char.getBoundingClientRect());
          const nudges = after.map((rect, i) => {
            if (i === 0 || Math.abs(rect.top - after[i - 1].top) > size * 0.5)
              return 0;
            return (
              before[i] - before[i - 1] - (rect.left - after[i - 1].left)
            );
          });
          chars.forEach((char, i) => {
            if (Math.abs(nudges[i]) > 0.02)
              char.style.marginLeft = `${(nudges[i] / size).toFixed(4)}em`;
          });
        }
        const mark = title.querySelector<HTMLElement>("i");
        const letters = mark ? [...chars, mark] : chars;
        gsap.set(letters, { opacity: 0, filter: "blur(12px)" });
        gsap.set(title, { animation: "none", opacity: 1 });
        tween = gsap.to(letters, {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "power2.out",
          stagger: 0.022,
          delay: 0.2,
          clearProps: "filter",
        });
      };
      void document.fonts.ready.then(start);
      return () => {
        live = false;
        tween?.kill();
        split?.revert();
        gsap.set(title, { clearProps: "animation,opacity" });
      };
    });
    return () => mm.revert();
  });

  useGSAP(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-hn-statement]"),
    );
    // A page with no statement (the Services preview) still gets the rest of the page's movement below.
    const mm = gsap.matchMedia();

    // One sequence, always in the same order: first part, second part, then the closing line.
    // As on the live site's statement: the reveal is tied to the scroll, the frame holds while it
    // plays, and there is a slight hold at the end with everything shown before the page moves on,
    // so a quick scroll cannot go past it unread. It is one timeline, rebuilt whenever the lines
    // re-wrap, so the parts can never be out of step.
    const build = (section: HTMLElement, order: number, desktop: boolean) => {
      const blocks = Array.from(
        section.querySelectorAll<HTMLElement>("[data-hn-statement-text]"),
      );
      // The live site's own opening argument also has short outcome lines before its closing line.
      const support = Array.from(
        section.querySelectorAll<HTMLElement>("[data-hn-statement-support]"),
      );
      const close = section.querySelector<HTMLElement>(
        "[data-hn-statement-close]",
      );
      if (!blocks.length || !close) return () => {};
      // Where the closing line is written as separate sentences, they arrive one after the other.
      const parts = Array.from(
        close.querySelectorAll<HTMLElement>("[data-hn-close-part]"),
      );
      const closing = parts.length > 1 ? parts : [close];
      const lineSets: HTMLElement[][] = blocks.map(() => []);
      let sequence: gsap.core.Timeline | null = null;

      const rebuild = () => {
        sequence?.scrollTrigger?.kill();
        sequence?.kill();
        // Every tween carries its own starting value, so a refresh can never leave a line showing.
        if (desktop) {
          // The live site's opening argument, value for value. Nothing starts until the frame is
          // held. Each line comes into focus from a blur as it is drawn across. When the next part
          // arrives the part before it falls back, so one thing has the weight at a time, and the
          // page ends on the closing line alone at full strength.
          const tl = gsap.timeline({
            scrollTrigger: {
              id: `hn-statement-${order}`,
              trigger: section,
              start: "top 12%",
              end: "bottom bottom",
              scrub: 1.2,
            },
          });
          const cadence = 2.35;
          const arrive = (
            line: HTMLElement,
            at: number,
            duration = 2.8,
            blur = 10,
          ) =>
            tl.fromTo(
              line,
              { "--hn-wipe": "0%", opacity: 0.001, filter: `blur(${blur}px)` },
              {
                "--hn-wipe": "130%",
                opacity: 1,
                filter: "blur(0px)",
                duration,
                ease: scanOut,
                immediateRender: true,
              },
              at,
            );
          const fallBack = (block: HTMLElement, at: number, to = 0.3) =>
            tl.fromTo(
              block,
              { opacity: 1 },
              {
                opacity: to,
                duration: 2.15,
                ease: "power1.inOut",
                immediateRender: false,
              },
              at,
            );
          if (support.length && lineSets.length === 2) {
            // "Most businesses are using AI": the live site's own schedule, time for time. The two
            // statements arrive and fall back in turn, the three outcomes follow one by one and
            // stay, and the page ends on the closing line.
            lineSets[0].forEach((line, n) => arrive(line, n * cadence));
            fallBack(blocks[0], 6.35, 0.28);
            lineSets[1].forEach((line, n) => arrive(line, 7 + n * cadence));
            fallBack(blocks[1], 11.35, 0.28);
            const supportCadence = support.length > 3 ? 2.2 : 3.18;
            support.forEach((item, n) =>
              arrive(item, 10.25 + n * supportCadence, 2.65, 8),
            );
            const closeAt = Math.max(
              20.6,
              10.25 + support.length * supportCadence + 1.2,
            );
            tl.fromTo(
              close,
              { opacity: 0.001, filter: "blur(9px)", scale: 1.045 },
              {
                opacity: 1,
                filter: "blur(0px)",
                duration: 3.05,
                ease: scanOut,
                immediateRender: true,
              },
              closeAt,
            );
            tl.fromTo(
              close,
              { scale: 1.045 },
              { scale: 1, duration: 1.42, ease: settleOut, immediateRender: false },
              closeAt + 2.74,
            );
            tl.to({}, { duration: 4.2 });
            sequence = tl;
            return;
          }
          let at = 0;
          lineSets.forEach((set, index) => {
            if (index > 0) {
              fallBack(blocks[index - 1], at + 0.5);
              at += 1.15;
            }
            set.forEach((line, n) => arrive(line, at + n * cadence));
            at += (set.length - 1) * cadence + 2.8;
          });
          fallBack(blocks[blocks.length - 1], at + 0.5);
          at += 1.15;
          gsap.set(close, { scale: 1.045 });
          closing.forEach((part, n) =>
            tl.fromTo(
              part,
              { opacity: 0.001, filter: "blur(10px)" },
              {
                opacity: 1,
                filter: "blur(0px)",
                duration: 3.05,
                ease: scanOut,
                immediateRender: true,
              },
              at + n * 2.9,
            ),
          );
          at += (closing.length - 1) * 2.9;
          tl.fromTo(
            close,
            { scale: 1.045 },
            { scale: 1, duration: 1.42, ease: settleOut, immediateRender: false },
            at + 2.74,
          );
          // The hold: the closing line stands alone a moment before the frame lets go.
          tl.to({}, { duration: 3.4 });
          sequence = tl;
          return;
        }
        // Phone: no held frame, so the lines are drawn while the statement crosses the screen.
        const tl = gsap.timeline({
          scrollTrigger: {
            id: `hn-statement-${order}`,
            trigger: section,
            start: "top 82%",
            // With the short lines under it the section is taller: every line is drawn by the time its foot is in view.
            end: support.length ? "bottom 88%" : "center 45%",
            scrub: 0.6,
          },
        });
        let at = 0;
        lineSets.forEach((set, index) => {
          if (index > 0) at += 0.15;
          set.forEach((line) => {
            tl.fromTo(
              line,
              { "--hn-wipe": "0%" },
              {
                "--hn-wipe": "130%",
                duration: 1.3,
                ease: "power1.inOut",
                immediateRender: true,
              },
              at,
            );
            at += 0.4;
          });
          at += 0.45;
        });
        support.forEach((item) => {
          tl.fromTo(
            item,
            { "--hn-wipe": "0%" },
            {
              "--hn-wipe": "130%",
              duration: 1.3,
              ease: "power1.inOut",
              immediateRender: true,
            },
            at,
          );
          at += 0.4;
        });
        closing.forEach((part, n) =>
          tl.fromTo(
            part,
            { opacity: 0 },
            { opacity: 1, duration: 0.9, ease: easeOut, immediateRender: true },
            at + 0.2 + n * 0.8,
          ),
        );
        sequence = tl;
      };

      const splits = blocks.map((block, index) =>
        SplitText.create(block, {
          type: "lines",
          linesClass: s.statementLine,
          autoSplit: true,
          onSplit(self) {
            lineSets[index] = self.lines as HTMLElement[];
            if (lineSets.every((set) => set.length)) rebuild();
          },
        }),
      );

      return () => {
        sequence?.scrollTrigger?.kill();
        sequence?.kill();
        splits.forEach((split) => split.revert());
        gsap.set([close, ...parts, ...blocks, ...support], {
          clearProps: "opacity,visibility,filter,scale,transform",
        });
        support.forEach((item) => item.style.removeProperty("--hn-wipe"));
      };
    };

    const all = (desktop: boolean) => {
      const undo = sections.map((section, order) =>
        build(section, order, desktop),
      );
      return () => undo.forEach((fn) => fn());
    };

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => all(true),
    );
    mm.add(
      "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
      () => all(false),
    );

    // The rest of the page: one family of movement, each section using the part that suits it.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const page = document.querySelector<HTMLElement>("[data-home-next]");
      page?.setAttribute("data-hn-ready", "");

      // Titles and result lines are drawn in from the left, like the statement.
      const drawn = Array.from(
        document.querySelectorAll<HTMLElement>("[data-hn-draw]"),
      ).map((element) =>
        SplitText.create(element, {
          type: "lines",
          linesClass: s.statementLine,
          autoSplit: true,
          onSplit(self) {
            const lines = self.lines as HTMLElement[];
            gsap.set(lines, { "--hn-wipe": "0%" });
            return gsap.to(lines, {
              "--hn-wipe": "130%",
              duration: 1.3,
              ease: "power1.inOut",
              stagger: 0.3,
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            });
          },
        }),
      );

      const titles = Array.from(
        document.querySelectorAll<HTMLElement>("[data-hn-wipe]"),
      ).map((element) => {
        gsap.set(element, { "--hn-wipe": "0%" });
        return gsap.to(element, {
          "--hn-wipe": "130%",
          duration: 1.3,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        });
      });

      // One entrance for every section, as "Our software" arrives: the title is drawn in, then the
      // section's content comes into focus in one move, the same everywhere. It is the calm fade
      // of the opening (from a blur, nothing travelling), with a short step between neighbours.
      const entrances: gsap.core.Tween[] = [];
      const bySection = new Map<Element, HTMLElement[]>();
      document
        .querySelectorAll<HTMLElement>("[data-hn-fade], [data-hn-item]")
        .forEach((part) => {
          const home = part.closest("section, [role='contentinfo']") ?? part;
          bySection.set(home, [...(bySection.get(home) ?? []), part]);
        });
      bySection.forEach((parts) => {
        // Opacity and blur only: a hidden part still takes keyboard focus, which scrolls it in and reveals it.
        gsap.set(parts, { opacity: 0, filter: "blur(12px)" });
        entrances.push(
          gsap.to(parts, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.85,
            ease: "power2.out",
            stagger: 0.06,
            clearProps: "filter",
            scrollTrigger: {
              trigger: parts[0],
              start: "top 80%",
              toggleActions: "play none none none",
              onEnter: () =>
                parts.forEach((part) => part.setAttribute("data-in", "")),
            },
          }),
        );
      });

      // Chart bars grow from the axis as their chart is reached, one after another down the chart,
      // each at its own pace: a bar is a measure, so it is drawn rather than faded.
      const bars: gsap.core.Tween[] = [];
      const byChart = new Map<Element, HTMLElement[]>();
      document.querySelectorAll<HTMLElement>("[data-hn-bar]").forEach((bar) => {
        const chart = bar.closest("ul, ol") ?? bar;
        byChart.set(chart, [...(byChart.get(chart) ?? []), bar]);
      });
      byChart.forEach((fills, chart) => {
        gsap.set(fills, { "--hn-bar": 0 });
        bars.push(
          gsap.to(fills, {
            "--hn-bar": 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: {
              amount: Math.min(0.09 * (fills.length - 1), 0.45),
              ease: "power1.out",
            },
            scrollTrigger: {
              trigger: chart,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }),
        );
      });

      // How we work: the line follows the scroll; each step wakes as the line reaches it.
      const how = document.querySelector<HTMLElement>("[data-hn-how]");
      const progress =
        document.querySelector<HTMLElement>("[data-hn-progress]");
      const stepItems = Array.from(
        document.querySelectorAll<HTMLElement>("[data-hn-step]"),
      );
      let howTween: gsap.core.Tween | undefined;
      if (how && progress && stepItems.length) {
        // The fill is a 0 to 1 value the styles read: along the line on a wide screen, down it on a phone.
        gsap.set(progress, { "--p": 0 });
        stepItems.forEach((step) => (step.dataset.on = "false"));
        howTween = gsap.to(progress, {
          "--p": 1,
          ease: "none",
          scrollTrigger: {
            trigger: how,
            start: "top 62%",
            // Clamped, so the line still finishes where the section is the last on a page.
            end: "clamp(bottom 78%)",
            scrub: 0.6,
            onUpdate(self) {
              stepItems.forEach((step, index) => {
                const on = self.progress >= index / stepItems.length + 0.04;
                if (step.dataset.on !== String(on))
                  step.dataset.on = String(on);
              });
            },
          },
        });
      }

      // The stats count up once as their cards arrive, as they do on the live site.
      const counts: Array<{ kill: () => void }> = [];
      const settled: Array<[HTMLElement, string]> = [];
      document
        .querySelectorAll<HTMLElement>("[data-hn-count]")
        .forEach((figure) => {
          const target = Number(figure.dataset.hnCount ?? 0);
          const state = { value: 0 };
          settled.push([figure, figure.textContent ?? ""]);
          counts.push(
            ScrollTrigger.create({
              trigger: figure,
              start: "top 80%",
              once: true,
              onEnter: () => {
                figure.textContent = "0%";
                counts.push(
                  gsap.to(state, {
                    value: target,
                    duration: 1.6,
                    ease: "power2.out",
                    onUpdate: () => {
                      figure.textContent = `${Math.round(state.value)}%`;
                    },
                  }),
                );
              },
            }),
          );
        });

      return () => {
        counts.forEach((count) => count.kill());
        settled.forEach(([figure, text]) => {
          figure.textContent = text;
        });
        page?.removeAttribute("data-hn-ready");
        drawn.forEach((split) => split.revert());
        [...entrances, ...titles, ...bars].forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
        byChart.forEach((fills) =>
          fills.forEach((fill) => fill.style.removeProperty("--hn-bar")),
        );
        howTween?.scrollTrigger?.kill();
        howTween?.kill();
        stepItems.forEach((step) => delete step.dataset.on);
        gsap.set(
          "[data-hn-item], [data-hn-fade], [data-hn-step], [data-hn-progress], [data-hn-wipe]",
          { clearProps: "all" },
        );
      };
    });

    return () => mm.revert();
  });

  return null;
}
