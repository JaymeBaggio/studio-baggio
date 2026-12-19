import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import {
  hnwCharts,
  hnwCited,
  hnwLeaderBase,
  hnwLeaders,
  hnwLogos,
  hnwMomentColumns,
  hnwMoments,
  hnwPlatforms,
  hnwSections,
  hnwStudy,
  type HnwChart,
  type HnwFinding
} from "@/content/hnw-uhnw-2026";
import { privateDataset } from "@/content/private-dataset";
import { clientStats, researchWhyNow } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";
import styles from "./hnw-report.module.css";
import { SectionPicker } from "./section-picker";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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

const [who, commercial, search, year, directories, behaves, ask] = hnwSections;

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

// The platforms asked and the records checked, each with its own site icon where the method names it.
const methodIcons: Record<string, string> = {
  ChatGPT: "/research/hnw/chatgpt.png",
  Gemini: "/research/hnw/gemini.svg",
  Perplexity: "/research/hnw/perplexity.png",
  "Legal 500": "/research/hnw/logos/legal-500.png",
  SRA: "/research/hnw/logos/sra.png",
  FCA: "/research/hnw/logos/fca.png"
};
const methodNames = new RegExp(`(${Object.keys(methodIcons).join("|")})`);

// A sentence in its own words, with an icon set in front of each organisation it names.
function WithIcons({ text }: { text: string }) {
  return (
    <>
      {text.split(methodNames).map((part, index) =>
        methodIcons[part] ? (
          <span key={index} className={styles.inlineNamed}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={methodIcons[part]} alt="" width={18} height={18} />
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

// A sentence in its own words, with each firm it names set in bold behind the firm's own icon.
const firmNames = new RegExp(
  `(${Object.keys(hnwLogos)
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`
);

function WithFirms({ text }: { text: string }) {
  return (
    <>
      {text.split(firmNames).map((part, index) =>
        hnwLogos[part] ? (
          <span key={index} className={styles.firm}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hnwLogos[part]} alt="" width={20} height={20} loading="lazy" />
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

// A list of bars. Each row prints its value at the bar's end and gives its reading on hover and focus.
function Chart({
  chart,
  value = 80,
  stack = false
}: {
  chart: HnwChart;
  value?: number;
  stack?: boolean;
}) {
  const slot = chart.bars.some((bar) => hnwLogos[bar.name]);
  const sizes = { "--bar-value": `${value}px` } as CSSProperties;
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
                data-hn-bar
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

// One finding on a paper card: the conclusion as the card's title, its evidence under it, then any
// chart. A wide card runs across the column with its chart beside the finding; a full card runs
// across the column with everything stacked.
function Card({
  finding,
  wide = false,
  full = false,
  children
}: {
  finding: HnwFinding;
  wide?: boolean;
  full?: boolean;
  children?: ReactNode;
}) {
  const split = wide && Boolean(children);
  const across = full || (wide && !children);
  const classes = [styles.card, styles.reveal, split ? styles.wide : "", across ? styles.full : ""].filter(Boolean).join(" ");
  return (
    <article className={classes}>
      <div>
        <h3 className={styles.lead}>{finding.lead}</h3>
        {finding.rest ? <p className={styles.rest}>{finding.rest}</p> : null}
      </div>
      {children ? <div className={styles.charts}>{children}</div> : null}
    </article>
  );
}

// The ten most recommended names on one side, beside the finding they support.
function Leaders({ group }: { group: (typeof hnwLeaders)[number] }) {
  return (
    <div className={styles.chart}>
      <p className={styles.chartLabel}>{group.note}</p>
      <ol className={styles.bars} style={{ "--bar-value": "36px" } as CSSProperties}>
        {group.firms.map(([name, count]) => (
          <li key={name} className={styles.barRow} tabIndex={0}>
            <span className={styles.barName}>
              <Named name={name} slot />
            </span>
            <span className={styles.barTrack} aria-hidden="true">
              <span className={styles.barFill} data-hn-bar style={{ width: `${(count / hnwLeaderBase) * 100}%` }} />
            </span>
            <span className={styles.barValue}>{count}</span>
            <span className={styles.tip} role="tooltip">
              Recommended in {count} of {hnwLeaderBase} answers ({Math.round((count / hnwLeaderBase) * 100)}%)
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Band({ id, title, source, children }: { id: string; title: string; source?: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`hnw-${id}`}>
      <h2 id={`hnw-${id}`} className={styles.title} data-hn-wipe>
        {title}
        {title.endsWith("?") ? null : <i className={styles.mark} aria-hidden="true" />}
      </h2>
      {source ? <p className={`${styles.source} ${styles.reveal}`}>{source}</p> : null}
      {children}
    </section>
  );
}

const momentsTitle = "The 12 big wealth moments";

// The section picker: the report's sections by their own titles.
const picker = [
  { id: "why", label: researchWhyNow.label },
  ...hnwSections.map((section) => ({ id: section.id, label: section.title })),
  { id: "moments", label: momentsTitle }
];

const [law, finance] = hnwLeaders;

export default function HnwUhnwReportPage() {
  return (
    <main className={`${styles.report} home-4b research-page`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <header className={styles.hero}>
        <div className="editorial-container">
          <p className={styles.kicker}>{hnwStudy.kicker}</p>
          <div className={styles.masthead}>
            <div>
              <h1 className={styles.h1} data-hn-wipe>
                {hnwStudy.title}
                <i className={styles.mark} aria-hidden="true" />
              </h1>
              <p className={`${styles.lead} ${styles.standfirst} ${styles.intro}`}>{hnwStudy.standfirst}</p>
            </div>
            <p className={`${styles.rest} ${styles.method} ${styles.intro}`}>
              <WithIcons text={hnwStudy.method} />
            </p>
          </div>

        </div>
      </header>

      <div className={styles.body}>
        <div className={`editorial-container ${styles.layout}`}>
          <HomeNextMotion />
          <SectionPicker items={picker} />
          <div className={styles.sections}>
          <section id="why" className={`${styles.card} ${styles.why} ${styles.section}`} aria-labelledby="hnw-why">
            <h2 id="hnw-why" className={styles.title} data-hn-wipe>
              {researchWhyNow.label}
              <i className={styles.mark} aria-hidden="true" />
            </h2>
            <p className={styles.whyStatement}>{researchWhyNow.statement}</p>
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

      <Band id={who.id} title={who.title}>
        <div className={styles.grid}>
          <Card full finding={who.findings[0]} />
          <Card finding={who.findings[1]} />
          <Card finding={who.findings[2]} />
          <Card finding={who.findings[3]}>
            <Leaders group={law} />
          </Card>
          <Card finding={who.findings[4]}>
            <Leaders group={finance} />
          </Card>
          <Card finding={who.findings[5]} />
          <Card finding={who.findings[6]} />
        </div>
      </Band>

      <Band id={commercial.id} title={commercial.title} source={commercial.source}>
        <div className={styles.grid}>
          <Card finding={commercial.findings[0]}>
            <Chart chart={hnwCharts.grew} value={72} />
            <Chart chart={hnwCharts.medianGrowth} value={72} />
          </Card>
          <Card finding={commercial.findings[1]}>
            <Chart chart={hnwCharts.revenue} value={56} />
            <Chart chart={hnwCharts.lawAnswers} value={56} />
          </Card>
          <Card wide finding={commercial.findings[2]}>
            <Chart chart={hnwCharts.perMillion} />
          </Card>
          <Card wide finding={commercial.findings[3]} />
          <Card finding={commercial.findings[4]} />
          <Card finding={commercial.findings[5]} />
          <Card wide finding={commercial.findings[6]}>
            <Chart chart={hnwCharts.growersFinance} value={56} />
            <Chart chart={hnwCharts.growersLaw} value={56} />
          </Card>
        </div>
      </Band>

      <Band id={search.id} title={search.title} source={search.source}>
        <div className={styles.grid}>
          <Card wide finding={search.findings[0]} />
          <Card finding={search.findings[1]}>
            <Chart chart={hnwCharts.providerSearches} value={56} />
          </Card>
          <Card finding={search.findings[2]}>
            <Chart chart={hnwCharts.demandShare} stack value={48} />
          </Card>
          <Card wide finding={search.findings[3]} />
          <Card wide finding={search.findings[4]}>
            <Chart chart={hnwCharts.inheritanceGap} stack value={48} />
          </Card>
        </div>
      </Band>

      <Band id={year.id} title={year.title} source={year.source}>
        <div className={styles.grid}>
          <Card finding={year.findings[0]}>
            <Chart chart={hnwCharts.budget} value={112} />
          </Card>
          <Card finding={year.findings[1]}>
            <Chart chart={hnwCharts.retirement} />
          </Card>
          <Card wide finding={year.findings[2]}>
            <Chart chart={hnwCharts.familyTrust} value={152} />
          </Card>
        </div>
      </Band>

      <Band id={directories.id} title={directories.title} source={directories.source}>
        <div className={styles.grid}>
          <Card finding={directories.findings[0]}>
            <Chart chart={hnwCharts.legal500} stack value={72} />
          </Card>
          <Card finding={directories.findings[1]}>
            <Chart chart={hnwCharts.clones} stack value={72} />
          </Card>
        </div>
      </Band>

      <Band id={behaves.id} title={behaves.title}>
        <div className={styles.grid}>
          <Card full finding={behaves.findings[0]} />
          <Card wide finding={behaves.findings[1]}>
            <div className={styles.chart}>
              <p className={styles.chartLabel}>{hnwPlatforms.label}</p>
              <ul className={styles.platforms}>
                {hnwPlatforms.items.map((platform) => (
                  <li key={platform.name}>
                    <span className={styles.platformName}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={platform.logo} alt="" width={20} height={20} />
                      {platform.name}
                    </span>
                    <span>{platform.figure}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
          <Card finding={behaves.findings[2]} />
          <Card finding={behaves.findings[3]} />
          <Card full finding={behaves.findings[4]} />
          <Card full finding={behaves.findings[5]}>
            <div className={styles.pairs}>
              {hnwCited.firms.map((firm) => (
                <div key={firm.name}>
                  <p className={styles.pairName}>
                    <Named name={firm.name} />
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
          <Card wide finding={behaves.findings[6]}>
            <Chart chart={hnwCharts.sources} value={36} />
          </Card>
          <Card wide finding={behaves.findings[7]}>
            <Chart chart={hnwCharts.leagueTables} stack value={48} />
          </Card>
        </div>
      </Band>

      <Band id={ask.id} title={ask.title}>
        <div className={styles.grid}>
          <Card wide finding={ask.findings[0]}>
            <Chart chart={hnwCharts.pointsTo} value={48} />
          </Card>
          <Card finding={ask.findings[1]}>
            <Chart chart={hnwCharts.accountancy} value={36} />
          </Card>
          <Card finding={ask.findings[2]}>
            <Chart chart={hnwCharts.businessSales} value={36} />
          </Card>
          <Card finding={ask.findings[3]} />
          <Card finding={ask.findings[4]} />
          <Card wide finding={ask.findings[5]}>
            <Chart chart={hnwCharts.sameShortlist} stack value={72} />
          </Card>
        </div>
      </Band>

      <Band id="moments" title={momentsTitle}>
        <div className={`${styles.card} ${styles.tableCard} ${styles.reveal}`}>
          <Table className={styles.table}>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" className={styles.tableNumber} aria-label="Number" />
                <TableHead scope="col">{hnwMomentColumns.moment}</TableHead>
                <TableHead scope="col">{hnwMomentColumns.search}</TableHead>
                <TableHead scope="col">{hnwMomentColumns.result}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hnwMoments.map((item, index) => (
                <TableRow key={item.moment}>
                  <TableCell className={styles.tableNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </TableCell>
                  <TableHead scope="row">{item.moment}</TableHead>
                  <TableCell data-label={hnwMomentColumns.search}>{item.search}</TableCell>
                  <TableCell data-label={hnwMomentColumns.result}>
                    <WithFirms text={item.result} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Band>

          </div>
        </div>
      </div>

      <section className={`${styles.band} ${styles.bandWhite}`} aria-labelledby="hnw-dataset">
        <div className="editorial-container">
          <h2 id="hnw-dataset" className={styles.title} data-hn-wipe>
            {hnwStudy.dataset.title}
          </h2>
          <ul className={styles.parts}>
            {privateDataset.points.map((point) => (
              <li key={point.label} className={`${styles.card} ${styles.partCard} ${styles.reveal}`}>
                <h3 className={styles.lead}>{point.label}</h3>
                <p className={styles.rest}>{point.copy}</p>
              </li>
            ))}
          </ul>
          <p className={`${styles.datasetBody} ${styles.reveal}`}>{privateDataset.body}</p>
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
