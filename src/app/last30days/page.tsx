import type { Metadata } from "next";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import s from "@/components/home-next/home-next.module.css";
import h from "@/components/home-next/home-sections.module.css";
import { ProductFilm } from "@/components/last30days-next/product-film";
import c from "@/components/last30days-next/last30days.module.css";
import type { ProductWorkItem } from "@/components/products-page-showcase";
import { workItems } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";

const last30Days = workItems.find(
  (item): item is ProductWorkItem => item.slug === "last30days" && Boolean(item.productPage)
);

const title = "Last30Days | AI Market Intelligence by Studio Baggio";
const description =
  "Last30Days is a Studio Baggio product for AI market intelligence across Reddit, X, TikTok, Instagram, YouTube, Polymarket and the open web.";
const pageUrl = `${siteUrl}/last30days`;
const appUrl = "https://last30days.app";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/last30days"
});

const last30DaysSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${appUrl}/#software`,
      name: "Last30Days",
      alternateName: ["last30days", "/Last30Days"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: appUrl,
      image: `${siteUrl}/assets/products/last30days-og-2026.png`,
      description,
      isAccessibleForFree: true,
      creator: {
        "@type": "Organization",
        name: "Studio Baggio Ltd",
        url: siteUrl
      },
      publisher: {
        "@type": "Organization",
        name: "Studio Baggio Ltd",
        url: siteUrl
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "GBP",
        availability: "https://schema.org/InStock",
        url: appUrl
      },
      featureList: [
        "AI market intelligence across Reddit, X, TikTok, Instagram, YouTube, Polymarket and the open web",
        "Last 30 days source filtering",
        "Structured, sourced research reports in under 60 seconds",
        "Citations for every claim",
        "Competitor, trend, category, launch and market sentiment research"
      ],
      sameAs: [pageUrl]
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Studio Baggio",
          item: siteUrl
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: `${siteUrl}/work`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Last30Days",
          item: pageUrl
        }
      ]
    }
  ]
};

export default function Last30DaysPage() {
  if (!last30Days) {
    return null;
  }

  const { sections, ctas } = last30Days.productPage;
  const part = (label: string) => sections.find((section) => section.label === label);
  const about = part("What it is");
  const uses = part("Useful for");
  const boxes = [part("Where markets form their opinions"), part("What it replaces")].filter(
    (section): section is NonNullable<typeof section> => Boolean(section)
  );
  const visit = ctas?.[0];
  const mark = <i className={s.mark} aria-hidden="true" />;

  return (
    <>
      <script
        id="last30days-software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(last30DaysSchema) }}
      />
      <div className={s.page}>
        <HomeNextMotion />
        <section className={`${s.section} ${s.soft} ${c.opening}`}>
          <div className={s.frame}>
            <h1 className={s.title} data-hn-wipe>
              {last30Days.title}
              {mark}
            </h1>
            <div className={c.intro}>
              <div className={c.words}>
                {about ? (
                  <h2 className={s.heading} data-hn-wipe>
                    {about.label}
                    {mark}
                  </h2>
                ) : null}
                {about?.paragraphs?.map((text) => (
                  <p key={text} data-hn-fade>
                    {text}
                  </p>
                ))}
                {visit ? (
                  <a
                    className={`${s.button} ${c.visit}`}
                    href={visit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hn-fade
                  >
                    <span className={s.buttonLabel}>
                      <span>{visit.label}</span>
                    </span>
                  </a>
                ) : null}
              </div>
              <ProductFilm
                fade
                className={c.film}
                mp4="/home-next/cards/last30days.mp4"
                webm="/home-next/cards/last30days.webm"
                poster="/home-next/cards/last30days-poster.webp"
                label="Last30Days running a search and returning its report"
              />
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.frame} ${c.detail}`}>
            {uses ? (
              <div className={c.uses}>
                <h2 className={s.heading} data-hn-wipe>
                  {uses.label}
                  {mark}
                </h2>
                <ul className={h.points}>
                  {uses.bullets?.map((text) => (
                    <li key={text} data-hn-item>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className={c.boxes}>
              {boxes.map((section) => (
                <div key={section.label} className={c.box} data-hn-item>
                  <h2 className={s.heading} data-hn-wipe>
                    {section.label}
                  </h2>
                  {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
