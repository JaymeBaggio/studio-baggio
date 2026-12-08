// The three products shown in "Our software", and the arrow their links share.

export type Product = {
  id: string;
  name: string;
  category: string;
  lines: string[];
  // One of the lines, set bold and blue.
  accentLine?: string;
  link: { label: string; href: string };
};

export const products: Product[] = [
  {
    id: "business-tracker",
    name: "Business Tracker",
    category: "relationship intelligence software",
    lines: [
      "Purpose-built for relationship-led businesses.",
      "Connects engagement, enquiries and existing contacts with intelligence from sources including Companies House, LinkedIn, podcasts and recent press to identify and qualify opportunities.",
      "Helps teams understand who to pursue, why they matter and how to prepare for the conversation."
    ],
    link: { label: "View Business Tracker", href: "/work" }
  },
  {
    id: "last30days",
    name: "Last30Days",
    category: "market intelligence software",
    lines: [
      "An AI research and market intelligence app.",
      "Ask about a competitor, trend, product category, new release, customer concern or live event.",
      "It searches public evidence from the previous 30 days and returns a structured report in under 60 seconds.",
      "Used by over 600 individual and corporate users."
    ],
    accentLine: "Used by over 600 individual and corporate users.",
    link: { label: "View Last30Days", href: "https://last30days.app" }
  },
  {
    id: "calm-authority",
    name: "Calm Authority",
    category: "LinkedIn thought leadership writing system",
    lines: [
      "A LinkedIn writing system for UK Legal & Financial advisers.",
      "It creates a blueprint of your voice and writing style, finds the topics most relevant to your target clients each week and drafts posts from an idea, a link or an article in your own voice.",
      "One adviser reported 52 inbound leads in six months."
    ],
    accentLine: "One adviser reported 52 inbound leads in six months.",
    link: { label: "View Calm Authority", href: "https://www.calmauthority.ai" }
  }
];

export const linkArrow = (
  <svg viewBox="0 0 18 10" width="18" height="10" aria-hidden="true">
    <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
