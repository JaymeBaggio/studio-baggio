import type { Metadata } from "next";
import {
  hnwChecked,
  hnwLeaderBase,
  hnwLeaders,
  hnwMoments,
  hnwScale,
  hnwSections,
  hnwStudy
} from "@/content/hnw-uhnw-2026";
import { clientStats, researchWhyNow } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";
import styles from "./hnw-report.module.css";

// The HNW & UHNW headline findings as a page: the published PDF's content, in its order and words.

const title = `${hnwStudy.title} | Studio Baggio Research`;

export const metadata: Metadata = {
  ...pageMetadata({ title, description: hnwStudy.description, path: hnwStudy.path }),
  robots: { index: true, follow: true }
};

function safeJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${siteUrl}${hnwStudy.path}#article`,
      headline: hnwStudy.title,
      description: hnwStudy.description,
      author: { "@type": "Person", name: "Jayme Baggio", url: `${siteUrl}/about` },
      publisher: { "@type": "Organization", name: "Studio Baggio Ltd", url: siteUrl },
      mainEntityOfPage: `${siteUrl}${hnwStudy.path}`
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}${hnwStudy.path}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Research", item: `${siteUrl}/research` },
        { "@type": "ListItem", position: 2, name: hnwStudy.title, item: `${siteUrl}${hnwStudy.path}` }
      ]
    }
  ]
};

const press = [
  { src: "/assets/logos/ft-adviser.png", alt: "FT Adviser", h: 26 },
  { src: "/home-next/money-marketing-clean.png", alt: "Money Marketing", h: 24 },
  { src: "/home-next/professional-adviser-print.png", alt: "Professional Adviser", h: 14 },
  { src: "/home-next/the-lawyer.svg", alt: "The Lawyer", h: 13 }
];

// "Who AI Recommends" is drawn as its own section: the ranked names, with the findings they support.
const [who, ...rest] = hnwSections;
const whoClosing = who.findings[6];

export default function HnwUhnwReportPage() {
  return (
    <main className={`${styles.report} home-4b research-page`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <header className={styles.hero}>
        <div className="editorial-container">
          <p className={styles.kicker}>{hnwStudy.kicker}</p>
          <h1 className={styles.h1}>
            {hnwStudy.title}
            <i className={styles.mark} aria-hidden="true" />
          </h1>
          <p className={styles.standfirst}>{hnwStudy.standfirst}</p>
          <ul className={styles.scale}>
            {hnwScale.map((item) => (
              <li key={item.figure} className={styles.scaleCard}>
                <p className={styles.figure}>{item.figure}</p>
                <p className={styles.scaleText}>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.checked}>{hnwChecked}</p>
        </div>
      </header>

      <section className={styles.band} aria-labelledby="hnw-who">
        <div className="editorial-container">
          <h2 id="hnw-who" className={styles.title}>
            {who.title}
            <i className={styles.mark} aria-hidden="true" />
          </h2>
          <div className={styles.leaders}>
            {hnwLeaders.map((group) => (
              <article key={group.id} className={styles.leaderCard} aria-labelledby={`hnw-${group.id}`}>
                <h3 id={`hnw-${group.id}`} className={styles.cardTitle}>
                  {group.title}
                </h3>
                <p className={styles.cardNote}>{group.note}</p>
                <ol className={styles.bars}>
                  {group.firms.map(([name, count]) => (
                    <li key={name} className={styles.barRow} tabIndex={0}>
                      <span className={styles.barName}>{name}</span>
                      <span className={styles.barTrack} aria-hidden="true">
                        <span className={styles.barFill} style={{ width: `${(count / hnwLeaderBase) * 100}%` }} />
                      </span>
                      <span className={styles.barValue}>{count}</span>
                      <span className={styles.tip} role="tooltip">
                        Recommended in {count} of {hnwLeaderBase} answers ({Math.round((count / hnwLeaderBase) * 100)}%)
                      </span>
                    </li>
                  ))}
                </ol>
                <div className={styles.cardFindings}>
                  {group.findings.map((index) => {
                    const finding = who.findings[index];
                    return (
                      <p key={finding.lead}>
                        <strong>{finding.lead}</strong>
                        {finding.rest ? ` ${finding.rest}` : null}
                      </p>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
          <p className={styles.closing}>
            <strong>{whoClosing.lead}</strong>
            {whoClosing.rest ? ` ${whoClosing.rest}` : null}
          </p>
        </div>
      </section>

      <div className="editorial-container">
        <section className={styles.why} aria-labelledby="hnw-why">
          <div className={styles.whyHead}>
            <h2 id="hnw-why" className={styles.whyLabel}>
              {researchWhyNow.label}
            </h2>
            <p className={styles.whyStatement}>{researchWhyNow.statement}</p>
          </div>
          <ul className={styles.whyGrid}>
            {researchWhyNow.stats.map((id) => {
              const stat = clientStats[id];
              return (
                <li key={id}>
                  <p className={styles.whyText}>
                    <strong>{stat.figure}</strong> {stat.text}
                  </p>
                  <p className={styles.whySource}>{stat.source}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {rest.map((section) => (
          <section key={section.id} className={styles.section} aria-labelledby={`hnw-${section.id}`}>
            <header className={styles.sectionHead}>
              <h2 id={`hnw-${section.id}`}>{section.title}</h2>
              {section.source ? <p className={styles.source}>{section.source}</p> : null}
            </header>
            <ul className={styles.rows}>
              {section.findings.map((finding) => (
                <li key={finding.lead} className={styles.row}>
                  <p className={styles.finding}>
                    <strong>{finding.lead}</strong>
                    {finding.rest ? ` ${finding.rest}` : null}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className={styles.section} aria-labelledby="hnw-moments">
          <header className={styles.sectionHead}>
            <h2 id="hnw-moments">The 12 big wealth moments</h2>
          </header>
          <ol className={styles.moments}>
            {hnwMoments.map((item, index) => (
              <li key={item.moment} className={styles.moment}>
                <span className={styles.momentNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className={styles.lead}>{item.moment}</p>
                  <p className={styles.search}>
                    Top search <span>{item.search}</span>
                  </p>
                </div>
                <p className={styles.result}>{item.result}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.dataset} aria-labelledby="hnw-dataset">
          <h2 id="hnw-dataset">{hnwStudy.dataset.title}</h2>
          <p>{hnwStudy.dataset.body}</p>
          <a className={styles.action} href="/enquire">
            Book an introductory call
          </a>
        </section>

        <div className={styles.press}>
          <p>Featured in</p>
          {press.map((logo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={logo.alt} src={logo.src} alt={logo.alt} style={{ height: logo.h }} />
          ))}
        </div>
      </div>
    </main>
  );
}
