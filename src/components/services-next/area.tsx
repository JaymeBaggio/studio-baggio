"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "@/components/home-next/home-next.module.css";
import v from "@/components/home-next/home-sections.module.css";
import w from "./services-next.module.css";

// One area of implementation: a full-width row inside the second way. Its name and opening
// sentence always show; the rest opens in place under them when the head is pressed. Every row
// starts closed. The rest is in the page from the first byte, open or closed. `also` holds the addresses older links to this
// area still use; a link to any of its addresses opens it. `voice` is a client's words, which sit
// under the name on a wide screen and after the detail on a phone.
export function Area({
  id,
  also = [],
  title,
  opening,
  more,
  voice,
  children,
}: {
  id: string;
  also?: string[];
  title: string;
  opening: string;
  more?: string;
  voice?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  // Once a row has finished opening, what is inside it may reach past its edge (a card's shadow).
  const [settled, setSettled] = useState(false);
  const addresses = [id, ...also].join(" ");

  useEffect(() => {
    const openFromAddress = () => {
      const address = decodeURIComponent(window.location.hash.slice(1));
      if (address && addresses.split(" ").includes(address)) setOpen(true);
    };
    openFromAddress();
    window.addEventListener("hashchange", openFromAddress);
    return () => window.removeEventListener("hashchange", openFromAddress);
  }, [addresses]);

  return (
    <article className={w.areaRow} id={id} data-open={open} data-settled={open && settled} data-hn-item>
      {also.map((old) => (
        <span key={old} id={old} className={w.anchor} aria-hidden="true" />
      ))}
      <div className={w.areaHead}>
        <h3 className={v.bold}>
          <button
            type="button"
            className={w.areaButton}
            aria-expanded={open}
            aria-controls={`${id}-detail`}
            onClick={() => {
              // With motion reduced nothing transitions, so the row is settled at once.
              const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              setSettled(still);
              setOpen((now) => !now);
              if (still) window.requestAnimationFrame(() => ScrollTrigger.refresh());
            }}
          >
            {title}
          </button>
        </h3>
        <p>{opening}</p>
        <span className={w.areaIcon} aria-hidden="true" />
      </div>
      <div
        id={`${id}-detail`}
        className={w.areaFold}
        inert={!open}
        onTransitionEnd={(event) => {
          if (event.propertyName !== "grid-template-rows" || event.target !== event.currentTarget) return;
          setSettled(true);
          // The page is a different height now; scroll-linked motion measures again.
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        }}
      >
        <div className={w.areaFoldInner}>
          <div className={w.areaBody}>
            {voice}
            <div className={w.areaDetail}>
              {more ? <p className={s.grey}>{more}</p> : null}
              {children}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
