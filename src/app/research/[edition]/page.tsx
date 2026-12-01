import { clientStats, seoSearchPlanName, type ClientStatId } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Fa3BreadthExplorer,
  Fa3FamilyViews,
  Fa3MethodDrawer,
  Fa3QuestionExplorer
} from "@/components/research/fa3-firm-selection-report";
import { ResearchAuditCta } from "@/components/research";
import { PrivateDatasetCard } from "@/components/research/private-dataset-cta";
import { ResearchEditionSchema } from "@/components/research/ResearchEditionSchema";
import {
  getResearchEditionDefinition,
  getResearchEditionPath,
  researchEditions
} from "@/content/research";
import { loadFa3ReportView, toFa3PageData } from "@/lib/fa3-report-data";
import { siteUrl } from "@/lib/utils";
import { LastWordMark } from "@/components/last-word-mark";

// How wealthy clients now find and assess advisers, added to the report's context section.
const adviceContextStatIds: ClientStatId[] = ["hsbc82", "ficommReferral", "wealthtender96", "ficommAi25"];

type ResearchEditionPageProps = {
  params: Promise<{ edition: string }>;
};

export const dynamicParams = false;

const reportOpenGraphImage = {
  url: "/assets/og/uk-financial-advice-2026-og.png",
  width: 1731,
  height: 909,
  type: "image/png",
  alt: "93 of the UK's top 150 financial advice firms were invisible in AI search. Studio Baggio Research 2026."
};

export function generateStaticParams() {
  return researchEditions.map((edition) => ({ edition: edition.slug }));
}

export async function generateMetadata({ params }: ResearchEditionPageProps): Promise<Metadata> {
  const { edition: slug } = await params;
  const edition = getResearchEditionDefinition(slug);
  if (!edition) return {};
  const route = getResearchEditionPath(edition);
  const title = "93 of the UK's top 150 financial advice firms were invisible in AI search";
  const description =
    "Across 450 answers, AI relied on a narrow source ecosystem while 93 of 150 established UK financial advice firms remained invisible.";

  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: route },
    openGraph: {
      type: "article",
      siteName: "Studio Baggio",
      url: `${siteUrl}${route}`,
      title,
      description,
      images: [reportOpenGraphImage]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [reportOpenGraphImage.url]
    }
  };
}

const combinedSources = [
  { name: "Unbiased", type: "Directory", answers: 168 },
  { name: "MoneyHelper", type: "Public guidance", answers: 127 },
  { name: "VouchedFor", type: "Directory", answers: 118 },
  { name: "FCA", type: "Regulator", answers: 66 },
  { name: "Nephos Group", type: "Commercial content", answers: 47 }
] as const;

export default async function ResearchEditionPage({ params }: ResearchEditionPageProps) {
  const { edition: slug } = await params;
  const edition = getResearchEditionDefinition(slug);
  if (!edition || slug !== "uk-financial-advice-2026") notFound();

  const report = await loadFa3ReportView();
  const pageData = toFa3PageData(report);
  const findings = report.headline_findings;
  const validCandidateOccurrences = findings.candidate_occurrence_count;
  const ownDomainShare = Math.round(
    (findings.candidate_occurrences_with_own_domain_citation / validCandidateOccurrences) * 1000
  ) / 10;

  return (
    <>
      <ResearchEditionSchema edition={edition} />
      <main className="home-4b research-page fa3-report" data-research-page>
      <header className="fa3-masthead financial-advice-report__masthead">
        <div className="editorial-container fa3-masthead__grid">
          <div className="fa3-masthead__title">
            <p className="fa3-kicker">How AI chooses UK financial advisers</p>
            <h1><LastWordMark text="93 of the UK’s top 150 financial advice firms were invisible in AI search" /></h1>
          </div>
          <div className="fa3-masthead__intro">
            <div className="fa3-masthead__copy">
              <p className="fa3-masthead__standfirst">
                AI is already shaping which advisers enter a prospective client&rsquo;s shortlist.
                Studio Baggio tested how ChatGPT, Gemini and Perplexity choose UK financial
                advisers across 50 high-intent prospective-client questions.
              </p>
              <p>
                These covered investing £500,000+, inheritance tax, retirement income and planning
                before and after a business sale.
              </p>
            </div>
            <div className="fa3-masthead__meta" aria-label="Study summary">
              <span><strong>50</strong> buyer questions</span>
              <span><strong>450</strong> answers</span>
              <span><strong>3</strong> AI platforms</span>
              <span><strong>150</strong> firms</span>
            </div>
            <Fa3MethodDrawer />
          </div>
        </div>
      </header>

      <PrivateDatasetCard />

      <section
        className="fa3-section fa3-executive financial-advice-report__lead-finding"
        aria-labelledby="fa3-executive-title"
      >
        <div className="editorial-container fa3-executive__grid">
          <div className="fa3-executive__statement">
            <p className="fa3-kicker">Four headline findings</p>
            <h2 id="fa3-executive-title">
              AI assembled recommendations from a narrow source ecosystem.
            </h2>
            <p className="fa3-executive__thesis">
              Advice firms supplied much of the expertise. Directories, publishers and commercial
              rankings often carried the visibility and shaped the shortlist.
            </p>
          </div>
          <div className="fa3-executive__evidence">
            <ul className="fa3-executive__summary-list">
              <li>
                <span>
                  <b>93 of 150 top UK advice firms were invisible.</b>{" "}
                  They were never suggested, named or cited in any of the 450 AI answers to our 50
                  high-intent buyer questions.
                </span>
              </li>
              <li>
                <span>
                  <b>AI almost never credited the financial advice firms whose expertise it used.</b>{" "}
                  Across 117 guidance answers, AI cited a studied firm&rsquo;s website 76 times but
                  named the firm in only two of those citations.
                </span>
              </li>
              <li>
                <span>
                  <b>Advice firms could not rely on their own websites to carry them into the shortlist.</b>{" "}
                  Only {ownDomainShare}% of selections cited the chosen firm&rsquo;s website;
                  directories, rankings and reviews usually supplied the evidence instead.
                </span>
              </li>
              <li>
                <span>
                  <b>There was no dependable shortlist across the three AI platforms.</b>{" "}
                  For the
                  same firm-selection question, ChatGPT, Gemini and Perplexity had no recommended
                  firm in common 60% of the time.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <aside className="fa3-inline-cta" aria-label={seoSearchPlanName}>
        <div className="editorial-container">
          <p>Want to know where your firm appears in AI search?</p>
          <Link href="/services?utm_content=research-inline-cta#seo-and-ai-search-opportunity-audit">
            See what the {seoSearchPlanName} covers →
          </Link>
        </div>
      </aside>

      <section className="fa3-section fa3-credit-gap" aria-labelledby="fa3-credit-gap-title">
        <div className="editorial-container fa3-credit-gap__grid">
          <div>
            <p className="fa3-kicker">The credit gap</p>
            <h2 id="fa3-credit-gap-title">Financial advice firms are helping AI answer the question, but almost never receiving the credit.</h2>
          </div>
          <div>
            <p className="fa3-credit-gap__lead">
              In 97% of guidance answers that cited a panel firm&rsquo;s website, AI used the
              firm&rsquo;s expertise without naming the firm to the buyer.
            </p>
            <p>
              Panel-firm websites were cited 76 times across 117 guidance answers. The firm was
              named in only two of those 76 citations. When AI selected a firm directly, only
              {" "}{ownDomainShare}% of selections cited that firm&rsquo;s own website. The remaining
              selections relied on other sources, including directories, rankings and reviews.
            </p>
          </div>
        </div>
      </section>

      <section className="fa3-section fa3-findings" aria-labelledby="fa3-findings-title">
        <div className="editorial-container">
          <header className="fa3-section-heading">
            <div>
              <p className="fa3-kicker">What happened when AI was asked to choose</p>
              <h2 id="fa3-findings-title">
                There was no dependable AI shortlist
              </h2>
            </div>
            <p>
              The firms changed with the platform, the buyer&rsquo;s question and the repeated run.
              Some answers did not name a firm at all.
            </p>
          </header>

          <div className="fa3-findings__list">
            <article>
              <strong>60%</strong>
              <span>when AI was asked to choose a firm</span>
              <h3>The platforms often returned entirely different shortlists</h3>
              <p>OpenAI, Gemini and Perplexity had no recommended firm in common 60% of the time.</p>
            </article>
            <article>
              <strong>26%</strong>
              <span>{findings.national_answer_count - findings.national_answers_with_candidates} of {findings.national_answer_count} answers</span>
              <h3>AI named no firm at all</h3>
              <p>When AI was asked to choose a firm nationally, 46 of 180 answers returned guidance, directories or authorities instead of a financial advice firm.</p>
            </article>
            <article>
              <strong>{findings.entities_reaching_all_four_national_families.length}</strong>
              <span>of {findings.national_unique_candidate_entities} candidates</span>
              <h3>Only four appeared across every buyer need</h3>
              <p>Only four of 303 candidates appeared across all four national buyer-need categories. Most visibility was narrow or one-off.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="fa3-section fa3-implication" aria-labelledby="fa3-implication-title">
        <div className="editorial-container">
          <header className="fa3-implication__header">
            <div>
              <p className="fa3-kicker">Who shaped the answer</p>
              <h2 id="fa3-implication-title">Five source brands appeared again and again.</h2>
            </div>
            <div className="fa3-implication__framing">
              <p>
                Directories, public bodies and commercial pages repeatedly supplied the information
                AI used to explain decisions and build firm shortlists.
              </p>
              <p>
                For example, Nephos Group&rsquo;s{" "}
                <a
                  href="https://www.nephosgroup.com/nephos-blog/10-best-financial-advisers-in-the-uk/"
                  target="_blank"
                  rel="noreferrer"
                >
                  “10 best financial advisers in the UK”
                </a>{" "}
                page was cited 21 times and tied as the most-cited individual direct page in the
                firm-selection questions. The commercial ranking placed Nephos first and showed no
                visible selection methodology.
              </p>
            </div>
          </header>

          <ol className="fa3-implication__sources" aria-label="Five most frequently cited source brands">
            {combinedSources.map((source, index) => (
              <li key={source.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{source.name}</strong>
                <small>{source.type}</small>
                <p><b>{source.answers}</b> of 450 answers</p>
              </li>
            ))}
          </ol>

          <p className="fa3-implication__note">
            This finding concerns source influence, not adviser quality. Commercial pages from one
            financial-services group sat alongside Unbiased, MoneyHelper, VouchedFor and the FCA
            while most of the established 150-firm panel remained invisible.
          </p>
        </div>
      </section>

      <section className="fa3-section fa3-experiment" aria-labelledby="fa3-experiment-title">
        <div className="editorial-container fa3-experiment__grid">
          <div>
            <p className="fa3-kicker">Live follow-up experiment</p>
            <h2 id="fa3-experiment-title">Can transparent comparison pages enter the AI source set?</h2>
          </div>
          <div className="fa3-experiment__body">
            <p>
              On 7 August 2026, Studio Baggio began a live follow-up test using three Calm Authority
              comparison guides. Each discloses its selection method, links the evidence behind every
              firm and accepts no paid inclusion or placement. The test asks whether pages built that
              way can enter the sources cited by ChatGPT, Gemini and Perplexity.
            </p>
            <p>
              Early results show that all three Calm Authority guides are now appearing in AI search.
              Where Calm Authority appeared alongside the commercial ranking pages discussed above, it
              ranked higher seven out of eight times. We will continue to track how that changes.
            </p>
          </div>
          <ul className="fa3-experiment__links">
            <li>
              <a href="https://www.calmauthority.ai/best/financial-advisers-business-owners">
                Financial advisers for business owners and business exits
              </a>
            </li>
            <li>
              <a href="https://www.calmauthority.ai/best/financial-advisers-high-net-worth">
                Financial advisers for high-net-worth clients
              </a>
            </li>
            <li>
              <a href="https://www.calmauthority.ai/best/financial-advisers-uk">
                Financial advisers in the UK
              </a>
            </li>
          </ul>
        </div>
      </section>

      <Fa3FamilyViews families={pageData.families} />

      <section className="fa3-section fa3-context fa3-context--compact" aria-labelledby="fa3-context-title">
        <div className="editorial-container">
          <header className="fa3-section-heading">
            <div>
              <p className="fa3-kicker">Why this matters now</p>
              <h2 id="fa3-context-title">
                AI is becoming part of how prospective clients choose advisory firms
              </h2>
            </div>
            <p>
              Buyers are increasingly using AI to research options, compare firms and decide who
              to choose. The route to the shortlist is shifting, and being part of the
              consideration set is becoming increasingly commercially valuable.
            </p>
          </header>
          <div className="fa3-context__stats">
            <article>
              <strong>92%</strong>
              <p>
                of B2B buyers using AI say it has shaped their vendor shortlist, while{" "}
                <span className="fa3-context__inline-stat">83%</span> say it has influenced their
                final vendor decision.
              </p>
              <cite>Semrush, 2026</cite>
            </article>
            <article>
              <strong>58%</strong>
              <p>
                of consumers have replaced traditional search engines with generative AI tools as
                their go-to for product and service recommendations, up from{" "}
                <span className="fa3-context__inline-stat">25% in 2023</span>.
              </p>
              <cite>Capgemini Research Institute, 2025</cite>
            </article>
            <article>
              <strong>75%+</strong>
              <p>of Google searches are expected to include AI-generated summaries by 2028.</p>
              <cite>McKinsey, 2025</cite>
            </article>
            <article>
              <strong>
                60% <span>higher</span>
              </strong>
              <p>
                AI-referred visitors converted better than non-AI traffic in July 2026.
              </p>
              <cite>Adobe Digital Insights, U.S. retail data</cite>
            </article>
            {adviceContextStatIds.map((id) => (
              <article key={id}>
                <strong>{clientStats[id].figure}</strong>
                <p>{clientStats[id].text}</p>
                <cite>{clientStats[id].source}</cite>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Fa3QuestionExplorer studyQuestions={pageData.studyQuestions} />

      <Fa3BreadthExplorer
        entities={pageData.breadth}
        searchEntities={pageData.searchEntities}
        questions={pageData.questions}
      />

      <section className="fa3-section fa3-conclusion" aria-labelledby="fa3-conclusion-title">
        <div className="editorial-container fa3-conclusion__grid">
          <div>
            <p className="fa3-kicker">What firms should take from this</p>
            <h2 id="fa3-conclusion-title">Credibility alone did not produce visibility.</h2>
          </div>
          <div className="fa3-conclusion__body">
            <p>
              The firms in this study already possess expertise, qualifications and market
              authority. AI can only use evidence it can retrieve, understand and connect to a
              buyer&rsquo;s question.
            </p>
            <ol>
              <li>
                <div>
                  <strong>Answer the questions buyers actually ask.</strong>
                  <span>Structure the firm&rsquo;s expertise so AI can retrieve and use it.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Connect that expertise to the firm&rsquo;s name.</strong>
                  <span>Build credible first-party and third-party evidence that carries the firm into the shortlist.</span>
                </div>
              </li>
            </ol>
            <p>
              Without both, a firm may help produce the answer while remaining invisible to the
              buyer.
            </p>
          </div>
        </div>
      </section>

      <ResearchAuditCta
        href="/contact?intent=ai-search-audit"
        title="Find out why your firm appears, disappears or gets cited without credit."
        body="Studio Baggio researches the buyer questions that matter, identifies the sources shaping the answers and sets out the evidence your firm needs to enter those consideration sets."
        linkLabel="Discuss your firm's visibility"
      />
      </main>
    </>
  );
}
