"use client";

import { usePathname } from "next/navigation";
import { EnquireDrawer } from "@/components/home-next/enquire-drawer";
import { MenuControl, MenuRow, SiteMenu } from "@/components/home-next/site-menu";
import { navItems, primaryCta } from "@/content/site";
import s from "@/components/home-next/home-next.module.css";
import m from "@/components/home-next/site-menu.module.css";

// The top bar on every page that does not carry its own: the name, the pages as a row of words
// (the Menu button on narrower screens) and the one action. The homepage, Services and the enquiry page have theirs built in (it waits for their
// opening to scroll away).
const ownBar = ["/", "/services", "/enquire"];

// The same pages, in the same order, as the homepage's Menu.
const menuLinks = navItems.filter((item) => item.href !== "/");

export function SiteBar() {
  const pathname = usePathname();
  if (ownBar.includes(pathname)) return null;

  return (
    <div className={s.page} data-site-bar>
      <EnquireDrawer />
      <SiteMenu links={menuLinks} current={pathname} />
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <div className={s.bar} data-on="true">
        <div className={m.barStart}>
          <MenuControl />
          {/* A full page load restarts the homepage's opening cleanly. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
        </div>
        <MenuRow links={menuLinks} current={pathname} />
        <a className={`${s.button} ${m.barCall}`} href="/enquire">
          <span className={s.buttonLabel}>
            <span>{primaryCta.label}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
