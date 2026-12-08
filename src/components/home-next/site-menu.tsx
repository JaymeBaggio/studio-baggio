"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { Popover } from "@base-ui/react/popover";
import s from "./home-next.module.css";
import d from "./enquire-drawer.module.css";
import m from "./site-menu.module.css";

// The menu opens the way "Book an introductory call" does: a small panel that grows out of the
// control that was pressed, over the page. On a phone it is a sheet from the bottom edge. Built on
// the same Base UI Popover and Drawer, so focus, Escape and outside press behave the same.
// Without JavaScript the control is a plain link to the list of pages in the footer.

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

// The links along the top, on screens wide enough to hold them. One soft shade glides to whichever
// link the cursor or the keyboard is on (the bank's "magnetic pill" tab bar, in this site's square
// shade); the links themselves never move. The page you are on is bold.
export function NavRow({ links, current, className = "" }: { links: MenuLink[]; current?: string; className?: string }) {
  const row = useRef<HTMLElement | null>(null);
  const shade = useRef<HTMLElement | null>(null);

  const moveTo = useCallback((link: HTMLElement) => {
    const nav = row.current;
    const pill = shade.current;
    if (!nav || !pill) return;
    const from = nav.getBoundingClientRect();
    const to = link.getBoundingClientRect();
    const live = nav.dataset.live === "true";
    // First arrival: appear in place. After that, glide.
    if (!live) pill.style.transition = "opacity 160ms ease";
    pill.style.width = `${to.width}px`;
    pill.style.transform = `translateX(${to.left - from.left}px)`;
    if (!live) {
      void pill.offsetWidth;
      pill.style.transition = "";
    }
    nav.dataset.live = "true";
  }, []);

  const rest = useCallback(() => {
    if (row.current) row.current.dataset.live = "false";
  }, []);

  return (
    <nav
      ref={row}
      className={`${m.nav} ${className}`}
      aria-label="Site"
      data-live="false"
      onPointerLeave={rest}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rest();
      }}
    >
      <i ref={shade} className={m.shade} aria-hidden="true" />
      {links.map((link) => (
        <a
          key={link.label}
          className={m.navLink}
          href={link.href}
          data-label={link.label}
          aria-current={link.href === current ? "page" : undefined}
          onPointerEnter={(event) => event.pointerType === "mouse" && moveTo(event.currentTarget)}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && moveTo(event.currentTarget)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

// On narrower screens the links sit behind this control: two lines that cross when its menu is
// open, and the word beside them.
export function MenuControl({ className = "" }: { className?: string }) {
  return (
    <a className={`${m.control} ${className}`} href="#site-links" role="button" aria-haspopup="dialog" aria-expanded="false" data-hn-menu>
      <i className={m.lines} aria-hidden="true" />
      <span className={m.word}>Menu</span>
    </a>
  );
}

export function SiteMenu({ links, current }: { links: MenuLink[]; current?: string }) {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ getBoundingClientRect: () => DOMRect } | null>(null);
  const from = useRef<HTMLElement | null>(null);
  // Whether the menu was open when the press began: pressing its own control then closes it.
  const openAtPress = useRef(false);
  const isOpen = useRef(false);
  const phone = useMedia("(max-width: 599px)");

  const change = useCallback((next: boolean) => {
    isOpen.current = next;
    setOpen(next);
    from.current?.setAttribute("aria-expanded", next ? "true" : "false");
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
      const spot = control.getBoundingClientRect();
      setAnchor({ getBoundingClientRect: () => spot });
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
    document.addEventListener("pointerdown", onPress, true);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPress, true);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [change]);

  const list = (
    <nav className={m.list} aria-label="Site">
      {links.map((link, index) => (
        <a
          key={link.label}
          className={m.row}
          href={link.href}
          aria-current={link.href === current ? "page" : undefined}
          style={{ "--i": index } as React.CSSProperties}
          onClick={() => change(false)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );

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

  return (
    <Popover.Root open={open} onOpenChange={change} modal={false}>
      <Popover.Portal>
        <Popover.Positioner className={`${s.page} ${d.positioner}`} anchor={anchor} side="bottom" align="start" sideOffset={8} collisionPadding={16} positionMethod="fixed">
          <Popover.Popup className={`${d.pop} ${m.pop}`} aria-label="Menu" data-lenis-prevent>
            {list}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
