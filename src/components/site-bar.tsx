"use client";

import { usePathname } from "next/navigation";
import { EnquireDrawer } from "@/components/home-next/enquire-drawer";
import { primaryCta } from "@/content/site";
import s from "@/components/home-next/home-next.module.css";

// The top bar on every page that does not carry its own: the name and the one action. The homepage,
// Services and the enquiry page have theirs built in (it waits for their opening to scroll away).
const ownBar = ["/", "/services", "/enquire"];

export function SiteBar() {
  const pathname = usePathname();
  if (ownBar.includes(pathname)) return null;

  return (
    <div className={s.page} data-site-bar>
      <EnquireDrawer />
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <div className={s.bar} data-on="true">
        {/* A full page load restarts the homepage's opening cleanly. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
          STUDIO BAGGIO
          <i aria-hidden="true" />
        </a>
        <a className={s.button} href="/enquire">
          <span className={s.buttonLabel}>
            <span>{primaryCta.label}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
