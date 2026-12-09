import type { Metadata } from "next";
import { metadata as siteMetadata, pressPage } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";
import { PressCarousel, type PressItem } from "@/components/press-next/press-carousel";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import s from "@/components/home-next/home-next.module.css";
import c from "@/components/press-next/press-carousel.module.css";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

export const metadata: Metadata = pageMetadata({ ...siteMetadata.press, path: "/press" });

const pageUrl = `${siteUrl}/press`;
const coverage = [...pressPage.features, ...pressPage.earlier];

const pressSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Press | Studio Baggio",
  description: siteMetadata.press.description,
  url: pageUrl,
  publisher: {
    "@type": "Organization",
    name: "Studio Baggio Ltd",
    url: siteUrl
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: coverage.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "NewsArticle",
        headline: item.title,
        description: item.description,
        datePublished: item.datePublished,
        author: {
          "@type": "Person",
          name: item.author
        },
        publisher: {
          "@type": "Organization",
          name: item.publication
        },
        about: [
          {
            "@type": "Organization",
            name: "Studio Baggio Ltd",
            url: siteUrl
          },
          {
            "@type": "Person",
            name: "Jayme Baggio",
            url: `${siteUrl}/about`
          }
        ],
        url: item.href,
        mainEntityOfPage: item.href,
        ...("pulloutIsQuotation" in item && item.pulloutIsQuotation
          ? {
              hasPart: {
                "@type": "Quotation",
                text: item.pullout,
                creator: {
                  "@type": "Person",
                  name: "Jayme Baggio",
                  url: `${siteUrl}/about`
                }
              }
            }
          : {}),
        ...(item.researchHref && "researchTitle" in item
          ? {
              isBasedOn: {
                "@type": "Report",
                name: item.researchTitle,
                url: `${siteUrl}${item.researchHref}`
              },
              citation: `${siteUrl}${item.researchHref}`
            }
          : {})
      }
    }))
  }
};

// The publications' marks as the rest of the site shows them: clean files, at about text height.
const marks: Record<string, { src: string; height: number; inset?: number }> = {
  "Money Marketing": { src: "/home-next/money-marketing-clean.png", height: 36, inset: 12 },
  "The Lawyer": { src: "/home-next/the-lawyer.svg", height: 16 },
  "FT Adviser": { src: "/assets/logos/ft-adviser.png", height: 28 },
  "Professional Adviser": { src: "/home-next/professional-adviser-print.png", height: 16 }
};

// Every article as one card: the featured ones with their series, writer and a line from the piece,
// then the earlier coverage.
const items: PressItem[] = [
  ...pressPage.features.map((item) => ({
    publication: item.publication,
    logo: marks[item.publication],
    date: item.date,
    title: item.title,
    meta: `${item.series} · ${item.author}`,
    description: item.description,
    pullout: item.pullout,
    quotation: item.pulloutIsQuotation,
    links: [
      { label: `Read in ${item.publication}`, href: item.href, external: true },
      ...(item.researchHref ? [{ label: "Read the research", href: item.researchHref }] : [])
    ]
  })),
  ...pressPage.earlier.map((item) => ({
    publication: item.publication,
    logo: marks[item.publication],
    date: item.date,
    title: item.title,
    meta: pressPage.earlierTitle.replace(/\.$/, ""),
    description: item.description,
    links: [{ label: "Read coverage", href: item.href, external: true }]
  }))
];

// "MEDIA ENQUIRIES" is shown as "Media enquiries": the capitals belonged to the old layout.
const sentenceCase = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

export default function PressPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Press", path: "/press" }]} />
      <script
        id="studio-baggio-press-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pressSchema) }}
      />
      <div className={s.page} data-press-page>
        <HomeNextMotion />
        <PressCarousel title={pressPage.title} items={items}>
          <div className={c.media}>
            <h2 className={s.heading} style={{ fontWeight: 700 }} data-hn-wipe>
              {sentenceCase(pressPage.media.eyebrow)}
              <i className={s.mark} aria-hidden="true" />
            </h2>
            <div className={c.mediaText} data-hn-fade>
              <p>{pressPage.media.title}</p>
              <p className={s.grey}>{pressPage.media.body}</p>
            </div>
            <a href={`mailto:${pressPage.media.email}`} className={c.mail} data-hn-fade>
              {pressPage.media.email}
            </a>
          </div>
        </PressCarousel>
      </div>
    </>
  );
}
