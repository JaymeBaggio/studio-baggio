// Plain links to the homepage on purpose: a full page load restarts the opening and the scroll motion cleanly.
/* eslint-disable @next/next/no-html-link-for-pages */
import type { ReactNode } from "react";
import { footer, servicesPage } from "@/content/site";
import { FaqSchema } from "@/components/faq-schema";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import { EnquireDrawer } from "@/components/home-next/enquire-drawer";
import { MenuControl, MenuRow, SiteMenu } from "@/components/home-next/site-menu";
import m from "@/components/home-next/site-menu.module.css";
import { HowWeWork } from "@/components/home-next/how-we-work";
import { PressStrip } from "@/components/home-next/press-strip";
import { researchListing } from "@/content/research";
import s from "@/components/home-next/home-next.module.css";
import v from "@/components/home-next/home-sections.module.css";
import { Faqs, type Faq } from "./faqs";
import w from "./services-next.module.css";

// The Services page: the opening, the three ways of working, How we work and the FAQs.
// Wording: the December introduction for each way's opening paragraph, then the agreed draft.

// The one action, everywhere. Each way's link opens the enquiry with that way already chosen.
const actionLabel = "Book an introductory call";
const enquireHref = "/enquire";
const enquire = (need: string) => `${enquireHref}?need=${need}`;

const index = [
  { n: "01", title: "Embedded AI Partner", href: "#embedded" },
  { n: "02", title: "AI Strategy & Implementation Leadership", href: "#leadership" },
  { n: "03", title: "Independent AI Advisory & Oversight", href: "#advisory" },
];

const embedded = [
  {
    title: "Commercial strategy & innovation",
    text: "Identify new sources of revenue, develop commercial propositions and determine where AI investment could strengthen your competitive position.",
  },
  {
    title: "Market & commercial intelligence",
    text: "Understand how markets, competitors and client behaviour are changing. Build the intelligence systems to identify opportunities ahead of the market and inform commercial decisions.",
  },
  {
    title: "Business capability",
    // Set over two lines beside the other two-line names; the words are unchanged.
    lines: ["Business", "capability"],
    text: "Develop AI around the expertise of your people, improving how the business wins work, serves clients and operates. Identify new applications as the capabilities of the technology and the ambitions of the business evolve.",
  },
  {
    title: "Implementation & ongoing development",
    text: "Take responsibility for agreed initiatives, working alongside existing teams and suppliers. Measure performance, refine implementations and agree the next strategic priorities with leadership.",
  },
];

// The four areas in short form: name, the draft's opening sentences, its six points, one proof.
const commercialPoints = [
  "Market and competitor intelligence",
  "Emerging demand and commercial opportunities",
  "Prospect identification, research and qualification",
  "Relationship intelligence and lead capture",
  "Commercial meeting preparation",
  "Opportunity prioritisation and recommended next actions",
];

const searchPoints = [
  "High-value client searches and questions",
  "Current Google and AI search visibility",
  "Competitor and citation performance",
  "Technical, content and authority gaps",
  "Priority pages and site structure",
  "Implementation and measurement",
];

const systemPoints = [
  "Shared company, department and role context",
  "Bespoke AI skills built around specialist expertise",
  "Connections to existing business tools and systems",
  "Research, reporting and client delivery workflows",
  "Shared knowledge that develops as teams use the system",
  "Processes for reviewing outputs and retaining improvements",
];

// What gets built, named by kind, in the words of the live FAQ answer.
const toolKinds = [
  "Client facing resources",
  "Marketing tools",
  "Diagnostics",
  "Guides",
  "Reporting & research tools",
  "Resource hubs",
];

const questions = [
  "Where is there evidence of unmet client demand?",
  "Where are competitors gaining a commercial advantage?",
  "How is AI changing the way prospective clients research and choose businesses?",
  "Which sources and evidence influence AI recommendations?",
  "What new services or commercial opportunities are emerging within your market?",
];

// The published studies, in the order this page has always named them, with the new study added.
const studyOrder = [
  "/research/uk-financial-advice-2026",
  "/research/uk-law-2026",
  "/research/uk-sports-law-2026",
  "/research/hnw-uhnw-2026",
];
const studies = studyOrder.map((href) => researchListing.find((study) => study.href === href)!);

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/#software" },
  { label: "Insights", href: "/insights" },
  { label: "Research", href: "/research" },
  { label: "Press", href: "/press" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Head({
  n,
  title,
  opening,
  more,
  need,
}: {
  n: string;
  title: string;
  opening: string;
  more?: string;
  need: string;
}) {
  return (
    <div className={w.head}>
      <div className={w.name}>
        <p className={v.number} data-hn-fade>
          {n}
        </p>
        <h2 className={s.title} data-hn-wipe>
          {title}
          <i className={s.mark} aria-hidden="true" />
        </h2>
      </div>
      <div className={w.intro} data-hn-fade>
        <p className={`${s.heading} ${w.opening}`}>{opening}</p>
        {more ? <p className={s.grey}>{more}</p> : null}
        <a className={`${s.button} ${w.action} ${w.callButton}`} href={enquire(need)}>
          <span className={s.buttonLabel}>
            <span>{actionLabel}</span>
          </span>
        </a>
      </div>
    </div>
  );
}

function Part({
  title,
  lines,
  children,
  className = "",
  id,
}: {
  title: string;
  lines?: string[];
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <article className={`${s.card} ${w.part} ${className}`} id={id} data-hn-item>
      <h3 className={`${s.heading} ${v.bold}`}>
        {lines ? (
          <>
            {lines[0]} <br className={v.wideBreak} />
            {lines[1]}
          </>
        ) : (
          title
        )}
        <i className={s.mark} aria-hidden="true" />
      </h3>
      {children}
    </article>
  );
}

// One area of implementation: a full-width card inside the second way. Its name and opening
// sentences on the left, its list and one proof on the right. It holds links, so it stays still. `also` holds the addresses older links to this area still use.
function Area({
  id,
  also = [],
  title,
  opening,
  more,
  children,
}: {
  id: string;
  also?: string[];
  title: string;
  opening: string;
  more?: string;
  children: ReactNode;
}) {
  return (
    <article className={w.areaRow} id={id} data-hn-item>
      {also.map((old) => (
        <span key={old} id={old} className={w.anchor} aria-hidden="true" />
      ))}
      <div className={w.areaLead}>
        <h3 className={`${s.heading} ${v.bold}`}>
          {title}
          <i className={s.mark} aria-hidden="true" />
        </h3>
        <p>{opening}</p>
        {more ? <p className={s.grey}>{more}</p> : null}
      </div>
      <div className={w.areaDetail}>{children}</div>
    </article>
  );
}

// Six points as two columns of three. Each column is its own list, so a two-line point in one
// column never opens a gap in the other.
function Points({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  return (
    <div className={w.pointsGrid}>
      {[items.slice(0, half), items.slice(half)].map((column) => (
        <ul key={column[0]} className={`${v.points} ${w.pointsColumn}`}>
          {column.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function Voice({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <blockquote className={`${v.quoteCard} ${v.voice}`} data-hn-item>
      <p>{quote}</p>
      <footer>
        <b>{name}</b>
        {` · ${role}`}
      </footer>
    </blockquote>
  );
}

// `quotes` "inside" places a client quote within a way, as the draft does; "together" leaves them
// for the page's "What clients say" section.
// Ten questions. Five on how to hire us, then five live ones on what we build, word for word
// from the live page. Three live ones are left out: two describe the old way of starting and
// one is answered by the last of the new five.
const leftOut = [
  "Can we commission research on our own question?",
  "How does an engagement begin?",
  "What support is available after a plan or implementation?",
];
const faqs: Faq[] = [
  {
    question: "Can you work alongside our existing AI and technology teams?",
    answer:
      "Yes. We can contribute specialist strategic expertise, lead defined initiatives or provide independent oversight of work delivered by your existing teams and suppliers.",
  },
  {
    question: "What if we already know what we need implemented?",
    answer:
      "A defined requirement can go directly to scoping and implementation. A wider strategic engagement is not a prerequisite.",
  },
  {
    question: "What if we haven't established where to invest in AI?",
    answer:
      "An initial 90-day engagement can help establish priorities, develop and implement an agreed solution and measure its effectiveness.",
  },
  {
    question: "How do you measure the value of an engagement?",
    answer:
      "We agree commercial objectives and measures of success before implementation begins, report progress directly to leadership and review results against those objectives.",
  },
  {
    question: "Can we commission a specific piece of research or software?",
    answer:
      "Yes. Research, specialist systems, bespoke software and client-facing resources can all be commissioned independently.",
  },
  ...servicesPage.faq.items.filter((item) => !leftOut.includes(item.question)),
  {
    question: "How do you handle confidential and client data?",
    answer:
      "A data processing agreement is signed before any work involving personal or client data. Your business remains the controller of its data and Studio Baggio acts on your written instructions. Client data is kept separate, access is restricted, and every provider we use is named in writing. At the end of an engagement your data is returned or deleted.",
  },
];

export function ServicesNext({ quotes = "inside" }: { quotes?: "inside" | "together" }) {
  const inside = quotes === "inside";
  return (
    <div className={s.page} data-home-next>
      <HomeNextMotion />
      <EnquireDrawer />
      <SiteMenu links={footerLinks} current="/services" />
      <a className={s.skip} href="#embedded">
        Skip to content
      </a>

      <div className={s.bar} data-hn-bar>
        <div className={m.barStart}>
          <MenuControl />
          <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
        </div>
        <MenuRow links={footerLinks} current="/services" />
        <a className={`${s.button} ${m.barCall}`} href={enquireHref}>
          <span className={s.buttonLabel}>
            <span>{actionLabel}</span>
          </span>
        </a>
      </div>

      <header className={s.hero} id="top" data-hn-hero>
        <a className={`${s.wordmark} ${s.wordmarkLarge} ${s.enter} ${m.wideGhost}`} href="/" aria-label="Studio Baggio, home">
          STUDIO BAGGIO
          <i aria-hidden="true" />
        </a>
        <MenuControl className={`${m.inHero} ${s.enter}`} />
        <div className={`${m.heroRow} ${s.enter}`}>
          <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
          <MenuRow links={footerLinks} current="/services" />
          <a className={s.button} href={enquireHref}>
            <span className={s.buttonLabel}>
              <span>{actionLabel}</span>
            </span>
          </a>
        </div>
        <a className={`${s.button} ${s.heroAction} ${s.enter} ${m.wideHide}`} href={enquireHref}>
          <span className={s.buttonLabel}>
            <span>{actionLabel}</span>
          </span>
        </a>
        <div className={s.heroCopy}>
          <h1 className={s.heroTitle} data-hn-hero-title>
            <span className={s.nowrap}>
              Services
              <i className={s.mark} aria-hidden="true" />
            </span>
          </h1>
          <p className={`${s.heroLead} ${s.enter} ${s.enter3}`}>
            We work as a strategic business partner, combining commercial judgement, original research, AI expertise and
            hands-on software development.
          </p>
          <nav className={`${w.index} ${s.enter} ${s.enter4}`} aria-label="On this page">
            {index.map((item) => (
              <a key={item.n} className={s.link} href={item.href}>
                <span className={w.indexNumber}>{item.n}</span>
                <span>{item.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className={`${s.section} ${w.way}`} id="embedded">
        <div className={`${s.frame} ${w.layout}`}>
          <Head
            n="01"
            title="Embedded AI Partner"
            opening="Access the expertise of an AI Strategy Director on a retained basis."
            more={"We work alongside leadership and existing teams to identify new opportunities, shape strategy and lead implementation, without the commitment of a full‑time hire."}
            need="embedded"
          />
          <div className={w.body} data-hn-group>
            <div className={w.parts}>
              {embedded.map((part) => (
                <Part key={part.title} title={part.title} lines={"lines" in part ? part.lines : undefined}>
                  <p className={s.grey}>{part.text}</p>
                </Part>
              ))}
            </div>
          </div>
          {inside ? (
            <div className={w.foot}>
              <Voice
                quote="“The biggest difference was that it never felt like AI. What Jayme helped me build wasn’t a content strategy; it was an operating system: a way to turn my expertise into visibility, useful conversations and measurable commercial opportunity.”"
                name="Harry Sims APFS"
                role="Chartered Financial Planner, Fairstone Wealth Management Ltd"
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className={`${s.section} ${s.soft} ${w.way}`} id="leadership">
        <div className={`${s.frame} ${w.wide}`}>
          <div className={w.wideHead}>
            <div className={w.name}>
              <p className={v.number} data-hn-fade>
                02
              </p>
              <h2 className={s.title} data-hn-wipe>
                {"AI Strategy & Implementation Leadership"}
                <i className={s.mark} aria-hidden="true" />
              </h2>
            </div>
            <div className={w.intro} data-hn-fade>
              <p className={`${s.heading} ${w.opening}`}>
                Appoint us to take responsibility for a defined AI initiative, from strategy through to delivery.
              </p>
              <p className={s.grey}>
                {"Alternatively, start with a 90\u2011day programme to identify and prioritise opportunities, implement an agreed solution and measure its effectiveness."}
              </p>
              <p>
                We lead the research, strategy, solution design, development and implementation, working alongside your
                existing teams and infrastructure.
              </p>
              <a className={`${s.link} ${w.action}`} href={enquire("leadership")}>
                <span>{actionLabel}</span>
              </a>
            </div>
          </div>
          <p className={w.label} data-hn-fade>
            Selected areas of implementation
          </p>
          <div className={w.areasList} data-hn-group>
            <Area
              id="commercial-intelligence"
              title="Commercial Intelligence & Business Development"
              opening="We design and build systems that help businesses see opportunities earlier, understand their value and act on them more effectively."
            >
              <Points items={commercialPoints} />
              <div className={w.proof}>
                <p className={`${w.proofLinks} ${w.software}`}>
                  <span>Our software:</span>
                  <a className={s.link} href="/#software">
                    <span>Business Tracker</span>
                  </a>
                  <a className={s.link} href="/last30days">
                    <span>Last30Days</span>
                  </a>
                </p>
              </div>
            </Area>

            <Area
              id="seo-and-ai-search"
              also={["seo-and-ai-search-opportunity-audit", "growth-infrastructure-and-visibility-audit"]}
              title="SEO & AI Search"
              opening="Be found and chosen when prospective clients search Google or ask AI who to hire."
              more="We identify the questions that matter most commercially, where your business appears today, who appears instead and what is needed to win more of that work."
            >
              <p className={w.label}>{"AI Search Strategy & Implementation Plan"}</p>
              <Points items={searchPoints} />
              <div className={w.proof}>
                <p>
                  Client acquisition system for a chartered financial planner. Nine new clients won in eight months,
                  adding{" "}
                  <span className={w.figureInk}>
                    <span className={s.nowrap}>£5.3 million</span> in assets under management
                  </span>{" "}
                  and £103,400 in <span className={s.nowrap}>first&#8209;year revenue</span>.
                </p>
                <a className={s.link} href="/work">
                  <span>See more</span>
                </a>
              </div>
              <blockquote className={`${v.quoteCard} ${v.voice} ${w.areaVoice}`}>
                <p>
                  “SEO & AI SEO were something we were never able to master. Jayme changed that completely: we went
                  from page four to first on Google - above Microsoft, and we show up in AI search for the key buyer
                  questions our customers ask.”
                </p>
                <p className={w.areaVoiceResult}>
                  Result:{" "}
                  <span className={w.figure}>
                    more than 20 additional enquiries through AI search within two weeks
                  </span>
                  .
                </p>
                <footer>
                  <b>Emma Corbett</b>
                  {" · Product Specialist and Co-founder, Get-Planner"}
                </footer>
              </blockquote>
            </Area>

            <Area
              id="ai-operating-systems"
              also={["ai-operating-system-audit"]}
              title="AI Operating Systems"
              opening="AI set up around your business: your clients, your strategic priorities, your people and what good looks like to you."
              more="Each person starts with the context for their role, and their specialist knowledge and templates become skills they use in their work. It’s built to grow with the business."
            >
              <p className={w.label}>What we build</p>
              <Points items={systemPoints} />
              <div className={w.proof}>
                <p>
                  Company-wide AI operating system for a London creative agency.{" "}
                  <span className={w.figureInk}>
                    Saves an estimated <span className={s.nowrap}>10–15 hours a week</span>.
                  </span>
                </p>
                <a className={s.link} href="/work">
                  <span>See more</span>
                </a>
              </div>
            </Area>

            <Area
              id="tools-and-client-resources"
              also={["bespoke-ai-software-and-systems"]}
              title="Tools & Client Resources"
              opening="Develop new ways to serve clients and extend what your business is capable of delivering."
              more="We design and build bespoke software, internal systems, websites and interactive client resources around specific commercial objectives, where existing tools do not meet the requirements of the business."
            >
              <p className={w.label}>What we build</p>
              <Points items={toolKinds} />
            </Area>
          </div>
          <p className={`${s.heading} ${w.closing}`} data-hn-fade>
            Specific systems, software and research can also be commissioned directly.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${w.way}`} id="advisory">
        <div className={`${s.frame} ${w.layout}`}>
          <Head
            n="03"
            title="Independent AI Advisory & Oversight"
            opening="Independent strategic expertise to challenge existing plans, guide investment decisions and oversee AI initiatives delivered by your own teams or suppliers."
            need="advisory"
          />
          <div className={w.body} data-hn-group>
            <div className={w.advisory}>
              <div className={w.stack}>
                <Part title="Strategic direction & investment">
                  <p className={s.grey}>
                    Assess the commercial potential of AI initiatives, challenge existing assumptions and advise
                    leadership on where to invest, what to prioritise and where not to invest.
                  </p>
                </Part>
                <Part title="Independent implementation oversight">
                  <p className={s.grey}>
                    Review proposed solutions, technology choices and delivery plans. Provide independent oversight of
                    agreed initiatives, reviewing progress and effectiveness against the commercial objectives
                    established with leadership.
                  </p>
                </Part>
              </div>
              <Part title="Commissioned research" className={w.research} id="commissioned-research">
                <p className={s.grey}>
                  Bring us the question you need answered. We agree the scope and methodology, conduct the research and
                  present the findings with the evidence, limitations and what they mean commercially for your business.
                </p>
                <div className={w.questions}>
                  <p className={w.label}>Example questions</p>
                  <ul className={v.points}>
                    {questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </div>
              </Part>
              <Part title="Training & speaking" className={w.across}>
                <p className={s.grey}>
                  AI training for leadership teams and staff, built around their own work, and speaking at industry
                  events and conferences.
                </p>
              </Part>
            </div>
          </div>
          <div className={w.foot} data-hn-group>
            <p className={w.label} data-hn-item>
              Selected published research
            </p>
            <div className={w.studies}>
              {studies.map((study) => (
                <a key={study.href} className={`${v.quoteCard} ${w.study}`} href={study.href} data-hn-item>
                  <span className={w.studyName}>{study.title}</span>
                  <span className={s.grey}>{study.summary}</span>
                  <span className={w.studyFoot}>
                    <span className={w.studyMore}>See more</span>
                    <span className={s.grey}>{study.dateLabel}</span>
                  </span>
                </a>
              ))}
            </div>
            <PressStrip
              className={w.pressLine}
              label="Our research and work have been featured in:"
              order={["theLawyer", "ftAdviser", "professionalAdviser", "moneyMarketing"]}
            />
            {inside ? (
              <Voice
                quote="“Jayme was fantastic. The positioning strategy and business model she put together were first class. Her expertise really shone through, and it was clear why she is leading the way in this space. Strongly recommend.”"
                name="Luke"
                role="Head of Growth, independent financial advisory firm"
              />
            ) : null}
          </div>
        </div>
      </section>

      <HowWeWork>
        <div className={w.download} data-hn-fade>
          <p className={s.heading}>
            The full introduction to these services, with examples and results, as a shareable PDF.
          </p>
          <p className={w.downloadActions}>
            <a className={s.button} href="/downloads/studio-baggio-introduction-2026-12.pdf" download>
              <span className={s.buttonLabel}>
                <span>Download the introduction (PDF)</span>
              </span>
            </a>
            <a className={s.button} href="/work">
              <span className={s.buttonLabel}>
                <span>See live Studio Baggio products</span>
              </span>
            </a>
          </p>
        </div>
      </HowWeWork>

      <section className={`${s.section} ${s.soft}`} id="faqs">
        <FaqSchema items={faqs} />
        <div className={`${s.frame} ${w.layout}`}>
          <h2 className={`${s.title} ${w.faqTitle}`} data-hn-wipe>
            Frequently asked questions
            <i className={s.mark} aria-hidden="true" />
          </h2>
          <Faqs items={faqs} />
        </div>
      </section>

      <div className={s.foot} role="contentinfo">
        <div className={`${s.frame} ${s.footRow}`}>
          <a className={s.wordmark} href="/" aria-label="Studio Baggio, home">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
          <nav className={s.footNav} id="site-links" aria-label="Site">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className={`${s.frame} ${s.footLegal}`}>
          <p>
            © {new Date().getFullYear()} {footer.company}. {footer.registration}
          </p>
          <a href="/privacy">{footer.privacyLabel}</a>
        </div>
      </div>
    </div>
  );
}
