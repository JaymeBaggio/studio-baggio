// Plain links to the homepage on purpose: a full page load restarts the opening and the scroll motion cleanly.
/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import { EnquireFlow } from "@/components/home-next/enquire-flow";
import s from "@/components/home-next/home-next.module.css";

// The enquiry form on a page of its own: where the one action goes when the panel cannot open in place.
export const metadata: Metadata = {
  title: "Book an introductory call | Studio Baggio",
  robots: { index: false, follow: false }
};

export default function EnquireNextPage() {
  return (
    <div className={`${s.page} ${s.enquire}`} data-home-next>
      <div className={`${s.frame} ${s.enquireTop}`}>
        <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
          STUDIO BAGGIO
          <i aria-hidden="true" />
        </a>
        <a className={`${s.link} ${s.enquireEmail}`} href="mailto:jayme@studiobaggio.ai">
          <span>jayme@studiobaggio.ai</span>
        </a>
      </div>
      {/* The form is the only thing on the screen, in the middle of it. */}
      <div className={`${s.frame} ${s.enquireStage}`}>
        <EnquireFlow />
      </div>
    </div>
  );
}
