import type { Metadata } from "next";
import { EnquireFlow } from "@/components/home-next/enquire-flow";
import s from "@/components/home-next/home-next.module.css";

// Preview of the enquiry form for the December 2026 homepage. Not linked, not indexed.
export const metadata: Metadata = {
  title: "Book an introductory call | Studio Baggio",
  robots: { index: false, follow: false }
};

export default function EnquireNextPage() {
  return (
    <div className={`${s.page} ${s.enquire}`} data-home-next>
      <div className={`${s.frame} ${s.enquireTop}`}>
        <a className={s.wordmark} href="/home-next" aria-label="Studio Baggio, home">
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
