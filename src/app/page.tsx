import type { Metadata } from "next";
import { calmAuthorityProof, footer, metadata as siteMetadata } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import { HowWeWork } from "@/components/home-next/how-we-work";
import { SoftwareCarousel } from "@/components/home-next/software-carousel";
import { EnquireDrawer } from "@/components/home-next/enquire-drawer";
import { MenuControl, MenuRow, SiteMenu } from "@/components/home-next/site-menu";
import { PressStrip } from "@/components/home-next/press-strip";
import s from "@/components/home-next/home-next.module.css";
import m from "@/components/home-next/site-menu.module.css";
import v from "@/components/home-next/home-sections.module.css";

export const metadata: Metadata = pageMetadata({ ...siteMetadata.home, path: "/" });

// Where the one action goes when the panel cannot open in place.
const enquireHref = "/enquire";
// The one action, everywhere on the page.
const actionLabel = "Book an introductory call";

// The live homepage's three stats, word for word, each with the source it links to.
const stats = [
  {
    value: 66,
    label:
      "of organisations report productivity and efficiency gains from AI. Revenue growth is much rarer.",
    source: "Source: Deloitte, State of AI in the Enterprise 2026",
    href: "https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html",
  },
  {
    value: 20,
    label:
      "of organisations are already growing revenue through AI. 74% hope to.",
    source: "Source: Deloitte, State of AI in the Enterprise 2026",
    href: "https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html",
  },
  {
    value: 79,
    label:
      "of ultra-wealthy investors ($10m+) say firms that use AI are more attractive to them as clients.",
    source: "Source: BNY Wealth, The Intelligent Investor, 2026",
    href: "https://www.bny.com/assets/wealth/pdf-library/reports/the-intelligent-investor-insights-on-ai-forward-investing.pdf",
  },
];

const value = [
  {
    n: "01",
    title: "Commercial Growth",
    text: [
      "Identify commercial opportunities ahead of the market, win more of the right clients, realise greater value from existing relationships and develop new sources of revenue.",
    ],
    points: [
      "Commercial intelligence",
      "Client acquisition",
      "Business development",
      "SEO & AI search",
    ],
  },
  {
    n: "02",
    title: "Client Experience",
    text: [
      "Use AI to extend what your business can offer its clients.",
      "Develop new services, improve existing ones and create more valuable client relationships.",
    ],
    points: [
      "Client-facing tools",
      "Digital products",
      "Personalised services",
      "Bespoke software",
    ],
  },
  {
    n: "03",
    title: "People & Operations",
    text: [
      "Build AI systems around the expertise of your best people, making that expertise accessible across the business and extending what teams are capable of delivering without compromising the quality of their work.",
    ],
    points: [
      "Shared company knowledge",
      "AI operating systems",
      "Bespoke skills",
      "Internal workflows",
    ],
  },
];

const hire = [
  {
    title: "Embedded AI Partner",
    // Set over two lines beside the other two-line titles; the words are unchanged.
    lines: ["Embedded", "AI Partner"],
    need: "embedded",
    text: [
      "Access the expertise of an AI Strategy Director on a retained basis.",
      "We work alongside leadership and existing teams to identify new opportunities, shape strategy and lead implementation, without the commitment of a full\u2011time hire.",
    ],
    lead: true,
  },
  {
    title: "AI Strategy & Implementation Leadership",
    need: "leadership",
    text: [
      "Appoint us to take responsibility for a defined AI initiative, from strategy through to delivery.",
      "Alternatively, start with a 90\u2011day programme to identify and prioritise opportunities, implement an agreed solution and measure its effectiveness.",
    ],
    lead: false,
  },
  {
    title: "Independent AI Advisory & Oversight",
    need: "advisory",
    text: [
      "Independent strategic expertise to challenge existing plans, guide investment decisions and oversee AI initiatives delivered by your own teams or suppliers.",
    ],
    lead: false,
  },
];

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "#software" },
  { label: "Insights", href: "/insights" },
  { label: "Research", href: "/research" },
  { label: "Press", href: "/press" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Client quotes, in the words approved on the live site. Joe Churchill's is the shortened form already agreed for this page.
const voices = [
  {
    quote:
      "“Jayme spent time with people across the team individually to understand how we work, then built and implemented the system for us … with each person’s setup tailored to their role. Several of the team have since developed their own tools with it, including a live client-facing reporting platform and a deal-tracking tool.”",
    name: "Joe Churchill",
    role: "Founder & CEO",
  },
  {
    quote:
      "“There’s a lot of noise around AI, and most of it has nothing to do with how a business like mine actually wins clients. Jayme cut straight through it: she understood how our clients find and choose us, and built around that. It’s the first time AI has felt like an advantage rather than a distraction.”",
    name: "Charlotte Evans MBE",
    role: "Financial Planner",
  },
  {
    quote:
      "“The biggest difference was that it never felt like AI. What Jayme helped me build wasn’t a content strategy; it was an operating system: a way to turn my expertise into visibility, useful conversations and measurable commercial opportunity.”",
    name: "Harry Sims APFS",
    role: "Chartered Financial Planner, Fairstone Wealth Management Ltd",
  },
  {
    quote:
      "“Jayme was fantastic. The positioning strategy and business model she put together were first class. Her expertise really shone through, and it was clear why she is leading the way in this space. Strongly recommend.”",
    name: "Luke",
    role: "Head of Growth, independent financial advisory firm",
  },
];

function Title({ children }: { children: string }) {
  return (
    <h2 className={s.title} data-hn-wipe>
      {children}
      <i className={s.mark} aria-hidden="true" />
    </h2>
  );
}

export default function HomeNextPage() {
  return (
    <div className={s.page} data-home-next>
      <HomeNextMotion />
      <EnquireDrawer />
      <SiteMenu links={footerLinks} home="#top" />
      <a className={s.skip} href="#value">
        Skip to content
      </a>

      <div className={s.bar} data-hn-bar>
        <div className={m.barStart}>
          <MenuControl />
          <a
            className={s.wordmark}
            href="#top"
            aria-label="Studio Baggio, top of page"
          >
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
        </div>
        <MenuRow links={footerLinks} />
        <a className={`${s.button} ${m.barCall}`} href={enquireHref}>
          <span className={s.buttonLabel}>
            <span>{actionLabel}</span>
          </span>
        </a>
      </div>

      <header className={s.hero} id="top" data-hn-hero>
        <a
          className={`${s.wordmark} ${s.wordmarkLarge} ${s.enter} ${m.wideGhost}`}
          href="#top"
          aria-label="Studio Baggio"
        >
          STUDIO BAGGIO
          <i aria-hidden="true" />
        </a>
        <MenuControl className={`${m.inHero} ${s.enter}`} />
        <div className={`${m.heroRow} ${s.enter}`}>
          <a className={s.wordmark} href="#top" aria-label="Studio Baggio">
            STUDIO BAGGIO
            <i aria-hidden="true" />
          </a>
          <MenuRow links={footerLinks} />
          <a className={s.button} href={enquireHref}>
            <span className={s.buttonLabel}>
              <span>{actionLabel}</span>
            </span>
          </a>
        </div>
        <a
          className={`${s.button} ${s.heroAction} ${s.enter} ${m.wideHide}`}
          href={enquireHref}
        >
          <span className={s.buttonLabel}>
            <span>{actionLabel}</span>
          </span>
        </a>
        <div className={s.heroCopy}>
          <h1 className={s.heroTitle} data-hn-hero-title>
            <span className={s.heroLine}>
              Your AI strategy and
            </span>{" "}
            <span className={s.heroLine}>
              implementation{" "}
              <span className={s.nowrap}>
                partner
                <i className={s.mark} aria-hidden="true" />
              </span>
            </span>
          </h1>
          <p className={`${s.heroLead} ${s.enter} ${s.enter3}`}>
            We work with leadership teams to identify where AI can create
            measurable commercial value,
            <br className={s.desktopBreak} /> then develop the strategy and lead
            implementation within your business.
          </p>
          <p className={`${s.heroCaps} ${s.enter} ${s.enter4}`}>
            AI to win more business.
            <br />
            And <b>deliver more value.</b>
          </p>
        </div>
      </header>

      <section className={s.statement} data-hn-statement>
        <div className={s.statementFrame}>
          <div className={s.frame}>
            <p className={s.statementText} data-hn-statement-text>
              We build on the expertise, reputation and relationships that
              differentiate your business,
            </p>
            <p
              className={`${s.statementText} ${s.statementSecond}`}
              data-hn-statement-text
            >
              while developing the capabilities it needs to compete as markets
              evolve.
            </p>
            <p className={s.statementClose} data-hn-statement-close>
              <span data-hn-close-part>Start with your business strategy.</span>{" "}
              <br />
              <span data-hn-close-part>
                Build the AI systems to accelerate it.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className={s.section} id="value">
        <div className={s.frame}>
          <Title>Where we add value</Title>
          <div className={v.areas} data-hn-group>
            {value.map((item) => (
              <article key={item.n} className={v.area} data-hn-item>
                <div className={v.areaBody}>
                  <p className={v.number}>{item.n}</p>
                  <h3 className={`${s.heading} ${v.bold}`}>
                    {item.title}
                    <i className={s.mark} aria-hidden="true" />
                  </h3>
                  <div className={`${s.chunks} ${s.grey}`}>
                    {item.text.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
                <ul className={v.points}>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className={v.sectionFoot}>
            <a className={s.link} href="/services" data-hn-fade>
              <span>See more</span>
            </a>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`} id="work">
        <div className={s.frame}>
          <Title>Working with Studio Baggio</Title>
          <p className={v.lead} data-hn-fade>
            We work as a strategic business partner, combining commercial
            judgement, original research, AI expertise and hands-on software
            development.
          </p>
          <div className={v.offers} data-hn-group>
            {hire.map((item) => (
              <article
                key={item.title}
                className={`${s.card} ${item.lead ? `${s.cardLead} ${v.offerLead}` : ""}`}
                data-hn-item
              >
                <h3 className={`${s.heading} ${s.headingTwo} ${v.bold}`}>
                  {"lines" in item && item.lines ? (
                    <>
                      {item.lines[0]} <br className={v.wideBreak} />
                      {item.lines[1]}
                    </>
                  ) : (
                    item.title
                  )}
                  <i className={s.mark} aria-hidden="true" />
                </h3>
                <div className={`${s.chunks} ${s.grey}`}>
                  {item.text.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className={v.sectionFoot}>
            <p className={v.conclude} data-hn-draw>
              Specific systems, software and research can also be commissioned
              directly.
            </p>
            <a className={s.link} href="/services#embedded" data-hn-fade>
              <span>See more</span>
            </a>
          </div>
        </div>
      </section>

      <section
        className={`${s.statement} ${s.statementLive} ${s.statementPaper}`}
        id="advantage"
        data-hn-statement
      >
        <div className={s.statementFrame}>
          <div className={s.frame}>
            <h2 className={s.statementText} data-hn-statement-text>
              Most businesses are using AI.
              <br />
              Few are using it to create commercial advantage.
            </h2>
            <p
              className={`${s.statementText} ${s.statementSecond}`}
              data-hn-statement-text
            >
              Studio Baggio designs and builds{" "}
              <span className={s.statementRow}>
                practical AI systems that make businesses:
              </span>
            </p>
            <div className={s.statementOutcomes}>
              <p className={s.statementLine} data-hn-statement-support>
                Easier to find.
              </p>
              <p className={s.statementLine} data-hn-statement-support>
                Faster to act.
              </p>
              <p className={s.statementLine} data-hn-statement-support>
                Better informed.
              </p>
            </div>
            <p
              className={`${s.statementClose} ${s.statementCloseLive}`}
              data-hn-statement-close
            >
              Harder to compete with.
            </p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`} id="gap">
        <div className={s.frame}>
          <Title>Adoption has run ahead of meaningful ROI</Title>
          <ul className={v.stats}>
            {stats.map((stat) => (
              <li key={stat.value} className={v.stat} data-hn-item>
                <p className={v.statFigure} data-hn-count={stat.value}>
                  {stat.value}%
                </p>
                <p className={v.statText}>{stat.label}</p>
                <a
                  className={v.statSource}
                  href={stat.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {stat.source}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.section} id="proof">
        <div className={s.frame}>
          <Title>{"Selected work & recent results"}</Title>
          <div className={v.proof} data-hn-group>
            <article className={`${v.quoteCard} ${v.case}`} data-hn-item>
              <h3 className={v.bold}>
                Client acquisition system for a chartered financial planner
              </h3>
              <p className={s.grey}>
                Built for a planner who had relied entirely on referrals.
              </p>
              <p>
                Nine new clients won in eight months, adding{" "}
                <span className={v.figure}>
                  <span className={s.nowrap}>£5.3 million</span> in assets under
                  management
                </span>{" "}
                and £103,400 in{" "}
                <span className={s.nowrap}>first&#8209;year revenue</span>.
              </p>
              <a className={`${s.link} ${v.caseMore}`} href="/work">
                <span>See more</span>
              </a>
            </article>
            <article className={`${v.quoteCard} ${v.case}`} data-hn-item>
              <h3 className={v.bold}>
                Company-wide AI operating system for a London creative agency
              </h3>
              <p className={s.grey}>
                Built around the agency’s strategy and set up so the whole team
                can win from the outset. Brings shared company, department and
                role context together with each person’s specific knowledge and
                templates, on the agency’s existing infrastructure.
              </p>
              <p className={v.result}>
                Saves an estimated{" "}
                <span className={s.nowrap}>10–15 hours a week</span>.
              </p>
              <a className={`${s.link} ${v.caseMore}`} href="/work">
                <span>See more</span>
              </a>
            </article>
            <article className={`${v.quoteCard} ${v.case}`} data-hn-item>
              <h3 className={v.bold}>Calm Authority: AI-search results</h3>
              <p className={s.grey}>{calmAuthorityProof.context}</p>
              <p>
                {calmAuthorityProof.result}{" "}
                <span className={v.figure}>{calmAuthorityProof.highlight}</span>
              </p>
              <a
                className={`${s.link} ${v.caseMore}`}
                href={calmAuthorityProof.href}
              >
                <span>See more</span>
              </a>
            </article>
            {voices.map((voice) => (
              <blockquote
                key={voice.name}
                className={`${v.quoteCard} ${v.voice}`}
                data-hn-item
              >
                <p>{voice.quote}</p>
                <footer>
                  <b>{voice.name}</b>
                  {` · ${voice.role}`}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <SoftwareCarousel />

      <HowWeWork />

      <section className={`${s.section} ${s.soft}`} id="founder">
        <div className={`${s.frame} ${s.founder}`}>
          <div className={s.founderText}>
            <h2 className={`${s.title} ${s.founderTitle}`} data-hn-wipe>
              Jayme Baggio
            </h2>
            <p className={`${s.heading} ${s.grey}`} data-hn-fade>
              Founder &amp; CEO
            </p>
            <div className={s.bio} data-hn-fade>
              <p className={`${s.heading} ${s.bioLead}`}>
                Jayme founded Studio Baggio to bring commercial strategy,
                original research and AI implementation together, with work
                spanning law, financial services, insurance and media.
              </p>
              <div className={`${s.chunks} ${s.grey} ${s.bioMore}`}>
                <p>
                  Before founding Studio Baggio, Jayme spent over 12 years in
                  media and production, most recently as Production Lead at
                  Channel&nbsp;4, working with organisations including BBC
                  Studios, ITV, Google and HSBC.
                </p>
                <p>She has spoken at Ideas Fest and the AI Creative Summit.</p>
              </div>
            </div>
            <a
              className={`${s.link} ${s.founderAction}`}
              href="/about"
              data-hn-fade
            >
              <span>See more</span>
            </a>
            <PressStrip
              label="Our research featured in:"
              order={["ftAdviser", "professionalAdviser", "theLawyer", "moneyMarketing"]}
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={s.founderPhoto}
            src="/home-next/jayme-founder-2.jpg"
            width={320}
            height={320}
            alt="Jayme Baggio"
            data-hn-fade
          />
        </div>
      </section>

      <div className={s.foot} role="contentinfo">
        <div className={`${s.frame} ${s.footRow}`}>
          <a
            className={s.wordmark}
            href="#top"
            aria-label="Studio Baggio, top of page"
          >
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
