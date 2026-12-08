import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import {
  hnwCharts,
  hnwChecked,
  hnwCited,
  hnwFigures,
  hnwLeaderBase,
  hnwLeaders,
  hnwLogos,
  hnwMomentColumns,
  hnwMoments,
  hnwPlatforms,
  hnwScale,
  hnwSections,
  hnwStudy,
  type HnwChart,
  type HnwFinding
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
const [who, commercial, search, year, directories, behaves, ask] = hnwSections;
const whoClosing = who.findings[6];

// One finding: the conclusion in bold, its evidence in the same paragraph.
function Finding({ finding }: { finding: HnwFinding }) {
  return (
    <p className={styles.find}>
      <strong>{finding.lead}</strong>
      {finding.rest ? ` ${finding.rest}` : null}
    </p>
  );
}

// A name with its organisation's own icon in front. `slot` keeps an empty place for a name with
// no icon, so the names in one list start on the same line.
function Named({ name, slot = false }: { name: string; slot?: boolean }) {
  const logo = hnwLogos[name];
  if (!logo && !slot) return <>{name}</>;
  return (
    <span className={styles.named}>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.logo} src={logo} alt="" width={20} height={20} loading="lazy" />
      ) : (
        <i className={styles.logo} aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  );
}

// A list of bars. Each row prints its value at the bar's end and gives its reading on hover and focus.
function Chart({
  chart,
  name = 200,
  value = 48,
  stack = false
}: {
  chart: HnwChart;
  name?: number;
  value?: number;
  stack?: boolean;
}) {
  const slot = chart.bars.some((bar) => hnwLogos[bar.name]);
  // An icon and its gap take 28px of the name column.
  const sizes = { "--bar-name": `${name + (slot ? 28 : 0)}px`, "--bar-value": `${value}px` } as CSSProperties;
  return (
    <div className={styles.chart}>
      {chart.label ? <p className={styles.chartLabel}>{chart.label}</p> : null}
      <ul className={stack ? `${styles.bars} ${styles.barsStack}` : styles.bars} style={sizes}>
        {chart.bars.map((bar) => (
          <li key={bar.name} className={`${styles.barRow} ${styles.barRowSized}`} tabIndex={0}>
            <span className={styles.barName}>
              <Named name={bar.name} slot={slot} />
            </span>
            <span className={styles.barTrack} aria-hidden="true">
              <span
                className={bar.tone === "grey" ? `${styles.barFill} ${styles.barFillGrey}` : styles.barFill}
                style={{ width: `${bar.share * 100}%` }}
              />
            </span>
            <span className={styles.barValue}>{bar.value}</span>
            <span className={styles.tip} role="tooltip">
              {bar.tip}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const spans = { 4: styles.s4, 6: styles.s6, 8: styles.s8, 12: styles.s12 } as const;

// A paper card on the section's grid. A card with no bars of its own lifts under the cursor.
function Card({
  span,
  finding,
  figure,
  wide = false,
  children
}: {
  span: keyof typeof spans;
  finding: HnwFinding;
  figure?: string;
  wide?: boolean;
  children?: ReactNode;
}) {
  const classes = [styles.card, spans[span], styles.reveal, children ? "" : styles.lift, wide ? styles.wide : ""]
    .filter(Boolean)
    .join(" ");
  if (wide) {
    return (
      <article className={classes}>
        <Finding finding={finding} />
        <div className={styles.wideCharts}>{children}</div>
      </article>
    );
  }
  return (
    <article className={classes}>
      {figure ? <p className={styles.figure}>{figure}</p> : null}
      <Finding finding={finding} />
      {children}
    </article>
  );
}

function Band({
  id,
  title,
  source,
  soft = false,
  children
}: {
  id: string;
  title: string;
  source?: string;
  soft?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={soft ? styles.band : `${styles.band} ${styles.bandWhite}`} aria-labelledby={`hnw-${id}`}>
      <div className="editorial-container">
        <h2 id={`hnw-${id}`} className={`${styles.title} ${styles.reveal}`}>
          {title}
          {title.endsWith("?") ? null : <i className={styles.mark} aria-hidden="true" />}
        </h2>
        {source ? <p className={`${styles.source} ${styles.reveal}`}>{source}</p> : null}
        {children}
      </div>
    </section>
  );
}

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
              <li key={item.lead} className={styles.scaleCard}>
                <p className={styles.scaleLead}>{item.lead}</p>
                {"platforms" in item ? (
                  <p className={`${styles.scaleText} ${styles.scalePlatforms}`}>
                    {hnwPlatforms.items.map((platform) => (
                      <span key={platform.name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={platform.logo} alt="" width={20} height={20} />
                        {platform.name}
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className={styles.scaleText}>{item.text}</p>
                )}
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
                      <span className={styles.barName}>
                        <Named name={name} slot />
                      </span>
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

      <Band id="why" title={researchWhyNow.label}>
        <p className={`${styles.statement} ${styles.reveal}`}>{researchWhyNow.statement}</p>
        <ul className={styles.grid}>
          {researchWhyNow.stats.map((id) => {
            const stat = clientStats[id];
            return (
              <li key={id} className={`${styles.card} ${styles.s4} ${styles.stat} ${styles.lift} ${styles.reveal}`}>
                <p className={styles.figure}>{stat.figure}</p>
                <p className={styles.statText}>{stat.text}</p>
                <p className={styles.statSource}>{stat.source}</p>
              </li>
            );
          })}
        </ul>
      </Band>

      <Band id={commercial.id} title={commercial.title} source={commercial.source} soft>
        <div className={styles.grid}>
          <Card span={6} finding={commercial.findings[0]}>
            <Chart chart={hnwCharts.grew} name={250} value={72} />
            <Chart chart={hnwCharts.medianGrowth} name={250} value={72} />
          </Card>
          <Card span={6} finding={commercial.findings[1]}>
            <Chart chart={hnwCharts.revenue} name={170} value={56} />
            <Chart chart={hnwCharts.lawAnswers} name={170} value={56} />
          </Card>
          <Card span={12} wide finding={commercial.findings[2]}>
            <Chart chart={hnwCharts.perMillion} name={200} value={80} />
          </Card>
          <article className={`${styles.card} ${styles.s12} ${styles.columns} ${styles.lift} ${styles.reveal}`}>
            <Finding finding={commercial.findings[3]} />
            <div className={styles.columnPair}>
              <Finding finding={commercial.findings[4]} />
              <Finding finding={commercial.findings[5]} />
            </div>
          </article>
          <Card span={12} wide finding={commercial.findings[6]}>
            <Chart chart={hnwCharts.growersFinance} name={160} value={48} />
            <Chart chart={hnwCharts.growersLaw} name={160} value={48} />
          </Card>
        </div>
      </Band>

      <Band id={search.id} title={search.title} source={search.source}>
        <div className={styles.grid}>
          <Card span={4} figure={hnwFigures["search-demand"][0]} finding={search.findings[0]} />
          <Card span={8} finding={search.findings[1]}>
            <Chart chart={hnwCharts.providerSearches} name={190} value={56} />
          </Card>
          <Card span={8} finding={search.findings[2]}>
            <Chart chart={hnwCharts.demandShare} name={270} value={48} />
          </Card>
          <Card span={4} figure={hnwFigures["search-demand"][3]} finding={search.findings[3]} />
          <Card span={12} wide finding={search.findings[4]}>
            <Chart chart={hnwCharts.inheritanceGap} stack value={48} />
          </Card>
        </div>
      </Band>

      <Band id={year.id} title={year.title} source={year.source} soft>
        <div className={styles.grid}>
          <Card span={6} finding={year.findings[0]}>
            <Chart chart={hnwCharts.budget} name={230} value={112} />
          </Card>
          <Card span={6} finding={year.findings[1]}>
            <Chart chart={hnwCharts.retirement} name={130} value={80} />
          </Card>
          <Card span={12} wide finding={year.findings[2]}>
            <Chart chart={hnwCharts.familyTrust} name={130} value={152} />
          </Card>
        </div>
      </Band>

      <Band id={directories.id} title={directories.title} source={directories.source}>
        <div className={styles.grid}>
          <Card span={6} figure={hnwFigures["directories-and-registers"][0]} finding={directories.findings[0]}>
            <Chart chart={hnwCharts.legal500} name={310} value={72} />
          </Card>
          <Card span={6} figure={hnwFigures["directories-and-registers"][1]} finding={directories.findings[1]}>
            <Chart chart={hnwCharts.clones} name={310} value={72} />
          </Card>
        </div>
      </Band>

      <Band id={behaves.id} title={behaves.title} soft>
        <div className={styles.grid}>
          <Card span={4} figure={hnwFigures["how-ai-behaves"][0]} finding={behaves.findings[0]} />
          <article className={`${styles.card} ${styles.s8} ${styles.lift} ${styles.reveal}`}>
            <Finding finding={behaves.findings[1]} />
            <div className={styles.chart}>
              <p className={styles.chartLabel}>{hnwPlatforms.label}</p>
              <ul className={styles.platforms}>
                {hnwPlatforms.items.map((platform) => (
                  <li key={platform.name}>
                    <p className={styles.platformName}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={platform.logo} alt="" width={32} height={32} />
                      {platform.name}
                    </p>
                    <p className={styles.figure}>{platform.figure}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <Card span={4} figure={hnwFigures["how-ai-behaves"][2]} finding={behaves.findings[2]} />
          <Card span={4} figure={hnwFigures["how-ai-behaves"][3]} finding={behaves.findings[3]} />
          <Card span={4} figure={hnwFigures["how-ai-behaves"][4]} finding={behaves.findings[4]} />
          <Card span={8} finding={behaves.findings[5]}>
            <div className={styles.pairs}>
              {hnwCited.firms.map((firm) => (
                <div key={firm.name}>
                  <p className={styles.pairName}>
                    <Named name={firm.name} slot />
                  </p>
                  <Chart
                    stack
                    value={36}
                    chart={{
                      bars: [
                        {
                          name: hnwCited.recommended,
                          share: firm.recommended / hnwCited.base,
                          value: String(firm.recommended),
                          tip: `${firm.name}: recommended ${firm.recommended} times`
                        },
                        {
                          name: hnwCited.cited,
                          share: firm.cited / hnwCited.base,
                          value: String(firm.cited),
                          tip: `${firm.name}: site cited ${firm.cited} times`,
                          tone: "grey"
                        }
                      ]
                    }}
                  />
                </div>
              ))}
            </div>
          </Card>
          <Card span={4} finding={behaves.findings[6]}>
            <Chart chart={hnwCharts.sources} name={110} value={36} />
          </Card>
          <Card span={12} wide finding={behaves.findings[7]}>
            <Chart chart={hnwCharts.leagueTables} name={320} value={48} />
          </Card>
        </div>
      </Band>

      <Band id={ask.id} title={ask.title}>
        <div className={styles.grid}>
          <Card span={12} wide finding={ask.findings[0]}>
            <Chart chart={hnwCharts.pointsTo} name={140} value={48} />
          </Card>
          <Card span={6} finding={ask.findings[1]}>
            <Chart chart={hnwCharts.accountancy} name={140} value={36} />
          </Card>
          <Card span={6} finding={ask.findings[2]}>
            <Chart chart={hnwCharts.businessSales} name={140} value={36} />
          </Card>
          <Card span={6} figure={hnwFigures["ask-ai-who-to-use"][3]} finding={ask.findings[3]} />
          <Card span={6} figure={hnwFigures["ask-ai-who-to-use"][4]} finding={ask.findings[4]} />
          <Card span={12} wide finding={ask.findings[5]}>
            <Chart chart={hnwCharts.sameShortlist} stack value={72} />
          </Card>
        </div>
      </Band>

      <Band id="moments" title="The 12 big wealth moments" soft>
        <div className={`${styles.card} ${styles.tableCard} ${styles.reveal}`}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{hnwMomentColumns.moment}</th>
                <th scope="col">{hnwMomentColumns.search}</th>
                <th scope="col">{hnwMomentColumns.result}</th>
              </tr>
            </thead>
            <tbody>
              {hnwMoments.map((item) => (
                <tr key={item.moment}>
                  <th scope="row">{item.moment}</th>
                  <td className={styles.search} data-label={hnwMomentColumns.search}>
                    {item.search}
                  </td>
                  <td className={styles.result}>{item.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <section className={`${styles.band} ${styles.bandWhite}`} aria-labelledby="hnw-dataset">
        <div className="editorial-container">
          <h2 id="hnw-dataset" className={`${styles.title} ${styles.reveal}`}>
            {hnwStudy.dataset.title}
          </h2>
          <p className={`${styles.statement} ${styles.reveal}`}>{hnwStudy.dataset.body}</p>
          <a className={`${styles.button} ${styles.reveal}`} href="/enquire">
            Book an introductory call
          </a>
          <div className={`${styles.press} ${styles.reveal}`}>
            <p>Featured in</p>
            {press.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={logo.alt} src={logo.src} alt={logo.alt} style={{ height: logo.h }} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
