"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { Popover } from "@base-ui/react/popover";
import { EnquireFlow } from "./enquire-flow";
import s from "./home-next.module.css";
import d from "./enquire-drawer.module.css";

// "Book an introductory call" opens the enquiry form as a small panel that grows out of the button that was
// clicked, over the page the visitor is on. The page stays visible and usable behind it. On a phone
// it is a sheet from the bottom edge. Built on Base UI: its Popover (anchored to the clicked button,
// so the panel's origin is the button) and its Drawer for the phone sheet. Both handle focus, Escape
// and outside press. Without JavaScript the same links still go to the form's own page.

// What the call is for, said once under the panel's title.
const callNote = "A conversation to understand your priorities and where we can best fit.";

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

export function EnquireDrawer() {
  const [open, setOpen] = useState(false);
  const [need, setNeed] = useState<string | undefined>(undefined);
  const [visit, setVisit] = useState(0);
  // Where the clicked button was on the screen. The panel grows out of that spot and then stays
  // there, so scrolling the page behind it does not carry the panel away.
  const [anchor, setAnchor] = useState<{ getBoundingClientRect: () => DOMRect } | null>(null);
  // The button it was opened from: focus goes back there when the panel closes.
  const [from, setFrom] = useState<HTMLElement | null>(null);
  const phone = useMedia("(max-width: 599px)");
  const change = (next: boolean) => {
    setOpen(next);
    // After the panel has finished closing and let go of focus.
    if (!next) window.setTimeout(() => from?.focus({ preventScroll: true }), 260);
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="/enquire"]') as HTMLAnchorElement | null;
      if (!link) return;
      event.preventDefault();
      setNeed(new URL(link.href).searchParams.get("need") ?? undefined);
      const spot = link.getBoundingClientRect();
      setAnchor({ getBoundingClientRect: () => spot });
      setFrom(link);
      // A fresh form each time it is opened from a link.
      setVisit((value) => value + 1);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (phone) {
    return (
      <Drawer.Root open={open} onOpenChange={change} modal={false} swipeDirection="down">
        <Drawer.Portal>
          <Drawer.Viewport className={`${s.page} ${d.viewport}`}>
            <Drawer.Popup className={d.popup}>
              <Drawer.Content className={d.content} data-lenis-prevent>
                <div className={d.head}>
                  <Drawer.Title className={d.title}>Book a 30-minute introductory call</Drawer.Title>
                  <Drawer.Close className={d.close} aria-label="Close">
                    <i aria-hidden="true" />
                  </Drawer.Close>
                </div>
                <Drawer.Description className={d.note}>{callNote}</Drawer.Description>
                <EnquireFlow key={visit} inPanel initialNeed={need} />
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
        <Popover.Positioner className={`${s.page} ${d.positioner}`} anchor={anchor} side="bottom" align="end" sideOffset={8} collisionPadding={16} positionMethod="fixed">
          <Popover.Popup className={d.pop} data-lenis-prevent>
            <div className={d.head}>
              <Popover.Title className={d.title}>Book a 30-minute introductory call</Popover.Title>
              <Popover.Close className={d.close} aria-label="Close">
                <i aria-hidden="true" />
              </Popover.Close>
            </div>
            <Popover.Description className={d.note}>{callNote}</Popover.Description>
            <EnquireFlow key={visit} inPanel initialNeed={need} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
