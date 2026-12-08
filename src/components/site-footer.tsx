import Link from "next/link";
import { PreferredSourceLink } from "@/components/preferred-source-link";
import { footer, introDownload } from "@/content/site";
import s from "./site-footer.module.css";

// The top bar carries no menu, so the pages are listed here, in two headed columns.
const columns = [
  {
    heading: "Studio",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/work" },
      { label: "Last30Days", href: "/last30days" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" }
    ]
  },
  {
    heading: "Research",
    links: [
      { label: "Research", href: "/research" },
      { label: "Insights", href: "/insights" },
      { label: "Press", href: "/press" },
      { label: "Research data usage", href: "/research/data-usage" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className={s.foot}>
      <div className={`${s.frame} ${s.top}`} id="site-links">
        <div className={s.brand}>
          <Link className={s.wordmark} href="/" aria-label="Studio Baggio, home">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </Link>
          <ul className={s.list}>
            <li>
              <p>{footer.email}</p>
            </li>
            <li>
              <a href={introDownload.href} download>
                {introDownload.footerLabel}
              </a>
            </li>
            <li>
              <PreferredSourceLink />
            </li>
          </ul>
        </div>
        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className={s.heading}>{column.heading}</h2>
            <ul className={s.list}>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={`${s.frame} ${s.legal}`}>
        <p>
          © {new Date().getFullYear()} {footer.company}. {footer.registration}
        </p>
        <Link href="/privacy">{footer.privacyLabel}</Link>
      </div>
    </footer>
  );
}
