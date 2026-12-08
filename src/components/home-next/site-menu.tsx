"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { Popover } from "@base-ui/react/popover";
import s from "./home-next.module.css";
import d from "./enquire-drawer.module.css";
import m from "./site-menu.module.css";

// One "Menu" button, top left. Pressed, a glass panel grows out of the button itself: "Close"
// stands exactly where "Menu" stood and the links open beneath it. On a phone the button is its two
// lines and the links come up as a sheet from the bottom edge. Built on the Base UI Popover and
// Drawer the call panel uses, so focus, Escape and an outside press behave the same.
// Without JavaScript the button is a plain link to the list of pages in the footer.

export type MenuLink = { label: string; href: string };

function useMedia(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

export function MenuControl({ className = "" }: { className?: string }) {
  return (
    <a className={`${m.control} ${className}`} href="#site-links" role="button" aria-haspopup="dialog" aria-expanded="false" data-hn-menu>
      <i className={m.lines} aria-hidden="true" />
      <span className={m.word}>Menu</span>
    </a>
  );
}

// The links. One soft shade glides to whichever link the cursor or the keyboard is on; the links
// themselves never move.
function Links({ links, current, onPick }: { links: MenuLink[]; current?: string; onPick: () => void }) {
  const list = useRef<HTMLElement | null>(null);
  const shade = useRef<HTMLElement | null>(null);

  const moveTo = useCallback((row: HTMLElement) => {
    const nav = list.current;
    const pill = shade.current;
    if (!nav || !pill) return;
    const live = nav.dataset.live === "true";
    // First arrival: appear in place. After that, glide.
    if (!live) pill.style.transition = "opacity 160ms ease";
    pill.style.height = `${row.offsetHeight}px`;
    pill.style.transform = `translateY(${row.offsetTop}px)`;
    if (!live) {
      void pill.offsetHeight;
      pill.style.transition = "";
    }
    nav.dataset.live = "true";
  }, []);

  const rest = useCallback(() => {
    if (list.current) list.current.dataset.live = "false";
  }, []);

  return (
    <nav
      ref={list}
      className={m.list}
      aria-label="Site"
      data-live="false"
      onPointerLeave={rest}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rest();
      }}
    >
      <i ref={shade} className={m.shade} aria-hidden="true" />
      {links.map((link, index) => (
        <a
          key={link.label}
          className={m.row}
          href={link.href}
          aria-current={link.href === current ? "page" : undefined}
          style={{ "--i": index } as React.CSSProperties}
          onPointerEnter={(event) => event.pointerType === "mouse" && moveTo(event.currentTarget)}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && moveTo(event.currentTarget)}
          onClick={onPick}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

type Spot = { rect: DOMRect; width: number; height: number };

export function SiteMenu({ links, current }: { links: MenuLink[]; current?: string }) {
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const from = useRef<HTMLElement | null>(null);
  // Whether the menu was open when the press began: pressing its own button then closes it.
  const openAtPress = useRef(false);
  const isOpen = useRef(false);
  const scrollAtOpen = useRef(0);
  const phone = useMedia("(max-width: 599px)");

  const change = useCallback((next: boolean) => {
    isOpen.current = next;
    setOpen(next);
    from.current?.setAttribute("aria-expanded", next ? "true" : "false");
    if (next) scrollAtOpen.current = window.scrollY;
    if (!next) {
      const control = from.current;
      window.setTimeout(() => {
        // Only when nothing else has taken focus (another panel may have opened meanwhile).
        const held = document.activeElement;
        if (!isOpen.current && (!held || held === document.body)) control?.focus({ preventScroll: true });
      }, 260);
    }
  }, []);

  useEffect(() => {
    const onPress = () => {
      openAtPress.current = isOpen.current;
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const control = (event.target as Element | null)?.closest?.("[data-hn-menu]") as HTMLElement | null;
      if (!control) return;
      event.preventDefault();
      if (openAtPress.current && from.current === control) {
        change(false);
        return;
      }
      from.current?.setAttribute("aria-expanded", "false");
      // Where the button rests: its centre, less the lean it has towards the cursor at this moment,
      // at its full size (it is still a little pressed in when the click lands). The panel's
      // "Close" then lands exactly on it.
      const now = control.getBoundingClientRect();
      const box = getComputedStyle(control);
      const width = parseFloat(box.width) || control.offsetWidth;
      const height = parseFloat(box.height) || control.offsetHeight;
      const lean = box.translate.split(" ").map((part) => parseFloat(part) || 0);
      const rect = new DOMRect(
        now.left + now.width / 2 - (lean[0] ?? 0) - width / 2,
        now.top + now.height / 2 - (lean[1] ?? 0) - height / 2,
        width,
        height
      );
      setSpot({ rect, width, height });
      from.current = control;
      change(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== " " && event.key !== "Enter") return;
      const control = (event.target as Element | null)?.closest?.("[data-hn-menu]") as HTMLElement | null;
      if (!control) return;
      event.preventDefault();
      openAtPress.current = isOpen.current;
      control.click();
    };
    // The panel belongs to the spot it opened from: once the page has moved on, it closes.
    const onScroll = () => {
      if (isOpen.current && Math.abs(window.scrollY - scrollAtOpen.current) > 64) change(false);
    };
    document.addEventListener("pointerdown", onPress, true);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPress, true);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [change]);

  const list = <Links links={links} current={current} onPick={() => change(false)} />;

  if (phone) {
    return (
      <Drawer.Root open={open} onOpenChange={change} modal={false} swipeDirection="down">
        <Drawer.Portal>
          <Drawer.Viewport className={`${s.page} ${d.viewport}`}>
            <Drawer.Popup className={`${d.popup} ${m.sheet}`}>
              <Drawer.Content className={d.content} data-lenis-prevent>
                <div className={d.head}>
                  <Drawer.Title className={d.title}>Menu</Drawer.Title>
                  <Drawer.Close className={d.close} aria-label="Close">
                    <i aria-hidden="true" />
                  </Drawer.Close>
                </div>
                {list}
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  // The panel is placed so that its own "Close" button sits exactly over the "Menu" button.
  const inset = 8;
  const anchor = spot ? { getBoundingClientRect: () => spot.rect } : null;
  const size = { "--menu-w": `${spot?.width ?? 0}px`, "--menu-h": `${spot?.height ?? 0}px` } as React.CSSProperties;

  return (
    <Popover.Root open={open} onOpenChange={change} modal={false}>
      <Popover.Portal>
        <Popover.Positioner
          className={`${s.page} ${d.positioner}`}
          anchor={anchor}
          side="bottom"
          align="start"
          sideOffset={-((spot?.height ?? 0) + inset)}
          alignOffset={-inset}
          collisionAvoidance={{ side: "none", align: "none" }}
          positionMethod="fixed"
        >
          <Popover.Popup className={`${d.pop} ${m.pop}`} style={size} aria-label="Menu" data-lenis-prevent>
            <Popover.Close className={`${m.control} ${m.shut}`} aria-label="Close menu">
              <i className={m.lines} aria-hidden="true" />
              <span className={m.swap} aria-hidden="true">
                <span className={m.was}>Menu</span>
                <span className={m.now}>Close</span>
              </span>
            </Popover.Close>
            {list}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
