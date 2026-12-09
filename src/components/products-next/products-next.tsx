"use client";

import {
  SoftwareCarousel,
  type ProductLink,
  type ProductSection,
} from "@/components/home-next/software-carousel";
import { products } from "@/components/home-next/software-options";
import { workItems, type WorkItem } from "@/content/work";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import s from "@/components/home-next/home-next.module.css";
import v from "@/components/home-next/home-sections.module.css";
import p from "./products-next.module.css";

// The Products page: the homepage's carousel filling one screen. Each product's card carries its
// full details, in the words of the product pages (src/content/work.ts). The card's first view is
// the homepage's, with one short part of the details under its lines so the column beside the film
// is full. The rest are sections chosen from a row of tabs in the card: a section of words alone
// reads beside the film; one with figures, features or quotes takes the whole card. Nothing sits
// under the carousel.

type Details = NonNullable<WorkItem["productPage"]>;
type Section = Details["sections"][number];

const detailsOf = (id: string) => workItems.find((item) => item.slug === id)?.productPage;

// Business Tracker has no site of its own to visit, so its card carries the one action.
const links: Record<string, ProductLink> = {
  "business-tracker": { label: "Book an introductory call", href: "/enquire" },
};

// The publications' marks as the homepage shows them: clean files, at about text height.
const marks: Record<string, { src: string; h: number }> = {
  "FT Adviser": { src: "/assets/logos/ft-adviser.png", h: 28 },
  "Professional Adviser": { src: "/home-next/professional-adviser-print.png", h: 15 },
  "Money Marketing": { src: "/home-next/money-marketing-clean.png", h: 26 },
  "The Lawyer": { src: "/home-next/the-lawyer.svg", h: 14 },
};

// "01 · The Problem" and "What is Calm Authority." are shown as "The Problem" and "What is Calm
// Authority": the number and the closing stop belonged to the old layout, the words are unchanged.
const label = (text: string) => text.replace(/^\d+\s*·\s*/, "").replace(/\.$/, "");
// A feature's name was followed by a dash or a stop when it ran on into its sentence; set on its own
// line it needs neither.
const name = (text: string) => text.replace(/\s*[—.]\s*$/, "");

type Cell = {
  title: string;
  paragraphs?: string[];
  stats?: Section["stats"];
  features?: Section["features"];
  bullets?: string[];
  closing?: string[];
  press?: Details["featuredIn"];
};


// A figure such as "5-10x more reach" is set as the figure ("5-10x") with the rest of the phrase
// leading its sentence, so every card opens on a number. The words and their order are unchanged.
function figure(stat: NonNullable<Section["stats"]>[number]) {
  const [first, ...rest] = (stat.accent ?? "").split(" ");
  return { value: first, text: [...rest, stat.text].join(" ") };
}

function Heading({ children }: { children: string }) {
  return (
    <h3 className={`${s.heading} ${p.title}`}>
      {label(children)}
      <i className={s.mark} aria-hidden="true" />
    </h3>
  );
}

function Prose({ cell }: { cell: Cell }) {
  return (
    <>
      {cell.paragraphs?.map((text) => <p key={text}>{text}</p>)}
      {/* A short concluding line with more after it carries the accent; a lone closing paragraph does not. */}
      {cell.closing?.map((text, index, all) => (
        <p key={text} className={index === 0 && all.length > 1 ? p.conclusion : undefined}>
          {text}
        </p>
      ))}
    </>
  );
}

function Part({ cell }: { cell: Cell }) {
  return (
    <>
      {cell.stats?.length ? (
        <ul className={p.stats}>
          {cell.stats.map((stat) => (
            <li key={stat.text} className={p.card}>
              <p className={p.figure}>{figure(stat).value}</p>
              <p>{figure(stat).text}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {cell.features?.length ? (
        <ul className={p.features}>
          {cell.features.map((feature) => (
            <li key={feature.title} className={p.card}>
              <p className={p.name}>{name(feature.title)}</p>
              <p className={s.grey}>{feature.text}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {cell.bullets?.length ? (
        <ul className={`${v.points} ${p.points}`}>
          {cell.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
      {cell.press?.length ? (
        <div className={p.press}>
          {cell.press.map((publication) => (
            <a
              key={publication.label}
              href={publication.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read the ${publication.label} coverage`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={marks[publication.label]?.src ?? publication.logo.src}
                alt={publication.label}
                style={{ height: marks[publication.label]?.h ?? 20 }}
                loading="lazy"
              />
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}

// What goes where, by product, named by the product page's own labels. `first` reads under the
// card's lines on its first view. Each tab is named by its first part; `beside` are the parts set
// to its right with their own headings; `film` keeps the film on the right and the words on the left.
type Tab = { part: string; beside?: string[]; film?: boolean; lead?: boolean };
const plan: Record<string, { first: string; tabs: Tab[] }> = {
  "business-tracker": {
    first: "Built for",
    tabs: [{ part: "What it does", lead: true }, { part: "How it's different from a CRM", film: true }],
  },
  last30days: {
    first: "What it replaces",
    tabs: [{ part: "What it is", beside: ["Useful for", "Where markets form their opinions"] }],
  },
  "calm-authority": {
    first: "03 · Built By",
    tabs: [
      { part: "01 · The Problem" },
      { part: "02 · What is Calm Authority." },
      { part: "Testimonials", beside: ["Featured in"] },
    ],
  },
};

function cellsOf(details: Details): Cell[] {
  return [
    ...details.sections.map((section) => ({ ...section, title: section.label })),
    ...(details.sideSections ?? []).map((section) => ({ ...section, title: section.label })),
    ...(details.featuredIn?.length ? [{ title: "Featured in", press: details.featuredIn }] : []),
  ];
}

// Under the card's lines on its first view: a part's name in bold, then its words.
function First({ cell }: { cell: Cell }) {
  return (
    <div className={`${s.chunks} ${p.first}`}>
      <p className={p.name}>{label(cell.title)}</p>
      {cell.paragraphs?.map((text) => <p key={text}>{text}</p>)}
    </div>
  );
}

// A section. The tab names its first part, so that part carries no heading of its own; the parts
// beside or under it have theirs.
function Panel({ first, beside, film, lead }: { first: Cell; beside: Cell[]; film?: boolean; lead?: string }) {
  const others = beside.map((cell) => (
    <div key={cell.title} className={p.prose}>
      <Heading>{cell.title}</Heading>
      <Prose cell={cell} />
      <Part cell={cell} />
    </div>
  ));
  if (film) {
    return (
      <div className={p.panel} data-kind="film">
        <div className={p.prose}>
          <Prose cell={first} />
          <Part cell={first} />
        </div>
        {others}
      </div>
    );
  }
  // A line that ends in a colon introduces the part beside the words, so it stands directly above it.
  const intro = others.length ? undefined : first.paragraphs?.find((text) => text.trim().endsWith(":"));
  const words = intro ? { ...first, paragraphs: first.paragraphs?.filter((text) => text !== intro) } : first;
  return (
    <div className={p.panel}>
      {lead ? <p className={`${s.heading} ${p.lead}`}>{lead}</p> : null}
      <div className={p.band} data-kind={first.features?.length ? "features" : first.stats?.length ? "figures" : "pair"}>
        <div className={p.prose}>
          <Prose cell={words} />
          {others.length ? <Part cell={first} /> : null}
        </div>
        {others.length ? (
          <div className={p.column}>{others}</div>
        ) : (
          <div className={p.part}>
            {intro ? <p>{intro}</p> : null}
            <Part cell={first} />
          </div>
        )}
      </div>
    </div>
  );
}

function Voices({ voices, under }: { voices: NonNullable<Details["testimonials"]>; under: Cell[] }) {
  return (
    <div className={p.panel}>
      <div className={p.voices}>
        {voices.map((voice) => (
          <blockquote key={voice.quote} className={`${v.quoteCard} ${v.voice}`}>
            <p>{`“${voice.quote}”`}</p>
            <footer>
              <b>{voice.attribution.split(",")[0]}</b>
              {voice.attribution.includes(",")
                ? ` · ${voice.attribution.split(",").slice(1).join(",").trim()}`
                : ""}
            </footer>
          </blockquote>
        ))}
      </div>
      {under.map((cell) => (
        <div key={cell.title} className={p.prose}>
          <Heading>{cell.title}</Heading>
          <Prose cell={cell} />
          <Part cell={cell} />
        </div>
      ))}
    </div>
  );
}

const key = (text: string) =>
  label(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function sectionsOf(id: string): ProductSection[] {
  const details = detailsOf(id);
  if (!details) return [];
  const cells = cellsOf(details);
  const find = (title: string) => cells.find((cell) => cell.title === title);
  return plan[id].tabs.flatMap((tab): ProductSection[] => {
    const beside = (tab.beside ?? []).flatMap((title) => find(title) ?? []);
    if (tab.part === "Testimonials") {
      return details.testimonials?.length
        ? [
            {
              id: "testimonials",
              label: "Testimonials",
              panel: <Voices voices={details.testimonials} under={beside} />,
            },
          ]
        : [];
    }
    const first = find(tab.part);
    if (!first) return [];
    return [
      {
        id: key(first.title),
        label: label(first.title),
        side: tab.film,
        panel: <Panel first={first} beside={beside} film={tab.film} lead={tab.lead ? details.sideQuote : undefined} />,
      },
    ];
  });
}

function firstOf(id: string) {
  const details = detailsOf(id);
  const cell = details ? cellsOf(details).find((item) => item.title === plan[id].first) : undefined;
  return cell ? <First cell={cell} /> : null;
}

const sections = Object.fromEntries(products.map((product) => [product.id, sectionsOf(product.id)]));
const extras = Object.fromEntries(products.map((product) => [product.id, firstOf(product.id)]));

export function ProductsNext() {
  return (
    <div className={s.page} data-products>
      <HomeNextMotion />
      <SoftwareCarousel page links={links} sections={sections} extras={extras} />
    </div>
  );
}
