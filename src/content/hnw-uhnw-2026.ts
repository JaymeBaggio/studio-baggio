// HNW & UHNW in AI Search 2026: the headline findings, word for word from the published PDF
// ("HNW, UHNW's & those who advise them: AI Search", October 2026).

export const hnwStudy = {
  path: "/research/hnw-uhnw-2026",
  kicker: "Headline findings",
  title: "HNW & UHNW in AI Search 2026",
  standfirst:
    "We found the questions wealthy people and their advisers ask most and grouped them into 12 big wealth moments, from selling a business to passing on wealth.",
  method:
    "We then asked ChatGPT, Gemini and Perplexity 156 questions, three times each, and logged every firm recommended across 1,389 answers. Finally, we checked those firms against search demand, company accounts, Legal 500 and the SRA and FCA registers.",
  description:
    "We asked ChatGPT, Gemini and Perplexity 156 questions, three times each, and logged every firm recommended across 1,389 answers.",
  dataset: {
    title: "Studio Baggio ‘HNW & UHNW in AI Search’",
    body: "The full private dataset: the questions wealthy clients and their advisers ask AI, which firms make the shortlist, and the sources behind the answers. Available to Studio Baggio clients and partners. We use it to identify how firms can reach HNW & UHNW clients earlier in their journey and build the route from first search to qualified enquiry."
  }
} as const;

// What was tested, as three figures for the opening. The sentences are drawn from the method line above.
export const hnwScale = [
  { figure: "156", text: "questions wealthy people and their advisers ask, across 12 wealth moments" },
  { figure: "3", text: "AI platforms: ChatGPT, Gemini and Perplexity, each asked every question three times" },
  { figure: "1,389", text: "answers, with every firm recommended logged" }
] as const;

export const hnwChecked =
  "We checked those firms against search demand, company accounts, Legal 500 and the SRA and FCA registers.";

// The ten most recommended names on each side, from the study's own law and finance tables
// (answers recommending the firm, out of 216 firm-selection answers on each side).
export const hnwLeaderBase = 216;

export const hnwLeaders = [
  {
    id: "law",
    title: "Law firms",
    note: "Number of the 216 law-selection answers that recommend each firm",
    findings: [3, 1, 5],
    firms: [
      ["Farrer & Co", 115],
      ["Withers", 108],
      ["Charles Russell Speechlys", 68],
      ["Forsters", 64],
      ["Macfarlanes", 57],
      ["Mills & Reeve", 56],
      ["Mishcon de Reya", 54],
      ["Boodle Hatfield", 48],
      ["Burges Salmon", 46],
      ["Russell-Cooke", 40]
    ]
  },
  {
    id: "finance",
    title: "Wealth managers and private banks",
    note: "Number of the 216 finance-selection answers that recommend each firm",
    findings: [4, 2, 0],
    firms: [
      ["Coutts", 71],
      ["Cazenove Capital", 53],
      ["Stonehage Fleming", 49],
      ["Evelyn Partners", 47],
      ["Rathbones", 41],
      ["The Private Office", 28],
      ["Barclays Private Bank", 26],
      ["Arbuthnot Latham", 25],
      ["First Wealth", 24],
      ["Stanhope Capital", 23]
    ]
  }
] as const;

export type HnwFinding = { lead: string; rest?: string };
export type HnwSection = { id: string; title: string; source?: string; findings: HnwFinding[] };

export const hnwSections: HnwSection[] = [
  {
    id: "who-ai-recommends",
    title: "Who AI Recommends",
    findings: [
      {
        lead: "St. James’s Place, the UK’s largest wealth manager, was not recommended once in 1,389 answers.",
        rest: "It appears 3 times, all in Gemini, each time as the example of a “restricted” adviser to avoid."
      },
      {
        lead: "Magic Circle firms were almost entirely absent from AI’s recommendations.",
        rest: "Clifford Chance, Linklaters, Freshfields: 0. Slaughter and May: 2. AI routes wealthy families to private-client specialists instead."
      },
      {
        lead: "Ask for a private bank and AI says Coutts: 27 out of 27 times (100%).",
        rest: "Barclays Private Bank 18/27, Arbuthnot Latham 14/27."
      },
      {
        lead: "Two law firms dominate.",
        rest: "Farrer & Co and Withers are each recommended in about half of all 216 law-selection answers (115 and 108). The top 10 law firms take 43% of all law recommendations."
      },
      {
        lead: "Finance is a long tail.",
        rest: "396 different finance names were recommended; 217 of them only once. The top 10 take just 27% of recommendations. That’s the opportunity for mid-size firms."
      },
      {
        lead: "A private-client firm beats the employment specialists on executive exits.",
        rest: "Farrer & Co is recommended in 17 of 18 senior-executive answers; CM Murray, the specialist, 12/18."
      },
      {
        lead: "Topic leaders aren’t the overall leaders.",
        rest: "Hugh James (Cardiff) is #2 for £5m–£40m estates (12/27). Russell-Cooke leads international wills (14/18). Blake Morgan ties for “not sure whether to sell my business” (8/18). Rathbones wins every finance trusts answer (9/9). Every topic has its own winner, so a firm can lead a topic without leading overall."
      }
    ]
  },
  {
    id: "commercial",
    title: "Are AI’s favourites winning commercially?",
    source: "Source: Companies House, Oct 2026",
    findings: [
      {
        lead: "AI’s favourite firms are almost all growing.",
        rest: "29 of the 30 most-recommended law firms grew revenue in their latest year (median +12%), and so did 14 of the top 15 finance firms (median +10%)."
      },
      {
        lead: "Being big doesn’t get you recommended.",
        rest: "Addleshaw Goddard is the largest firm in the set (£534m revenue) and is recommended in 10 of 216 law answers. Farrer & Co (£106m) is recommended in 115. Across all firms, recommendations barely track revenue and don’t track growth or revenue per partner at all."
      },
      {
        lead: "Boutiques punch about 50x above their weight.",
        rest: "Maurice Turnor Gardner, Boodle Hatfield and Farrer & Co each get about 1.1 recommendations per £1m of revenue; Addleshaw Goddard gets 0.02."
      },
      {
        lead: "Say “£40m” and AI sends you to bigger law firms; in finance it does the opposite.",
        rest: "In law, the big firms win the UHNW answers (Macfarlanes 82%), while regional firms stay at HNW level (Irwin Mitchell 17%). In finance, the £40m client gets boutiques like Stonehage Fleming (98% UHNW), and the big national managers are rarely offered (Brewin Dolphin 20%, Charles Stanley 0%)."
      },
      {
        lead: "Three of the top 10 law firms are mostly a Gemini phenomenon.",
        rest: "Boodle Hatfield, Mishcon de Reya and Macfarlanes get almost all their recommendations from Gemini, and just 3, 7 and 3 on ChatGPT."
      },
      {
        lead: "Only five firms show up across all 12 wealth moments.",
        rest: "Rathbones in finance; Farrer & Co, Withers, Macfarlanes and Mishcon de Reya in law. Everyone else is a topic specialist in AI’s eyes."
      },
      {
        lead: "The fastest growers among AI’s picks are financial planners and London boutiques.",
        rest: "Saltus +50% and The Private Office +30% in finance; Boodle Hatfield +32%, Stewarts +22% and Macfarlanes +20% in law."
      }
    ]
  },
  {
    id: "search-demand",
    title: "What wealthy clients search for vs what AI shows",
    source: "Source: Semrush, Ahrefs, Google Trends and HMRC, Oct 2026",
    findings: [
      {
        lead: "People search for the problem, not the provider.",
        rest: "Only 14% of search volume includes “solicitor”, “lawyer”, “adviser”, “planner” or “manager”. The rest is “inheritance tax”, “probate”, “divorce”."
      },
      {
        lead: "Divorce is the sleeper topic.",
        rest: "It is 14% of demand (59,000 searches a month), third after inheritance and retirement. “Divorce solicitors” (14,800) is the single biggest provider search in the study, ahead of “wealth management” (8,100) and “private banking” (3,600)."
      },
      {
        lead: "Selling a business is a small search market.",
        rest: "The three business-owner journeys add up to 7.5% of demand (31,000 a month), even though they’re where the commercial pitch starts. The money is in later life: inheritance and retirement are 61%."
      },
      {
        lead: "But it’s an £18.5bn-a-year market.",
        rest: "In 2024–25, 61,000 people claimed the tax relief for selling a business (Business Asset Disposal Relief), on £18.5bn of gains (HMRC). That’s the pool of business sellers that wealth managers and lawyers are competing for each year."
      },
      {
        lead: "Only 1 in 20 estates pays inheritance tax, yet it’s the most searched wealth topic.",
        rest: "30,400 estates paid it, 4.7% of UK deaths (HMRC), and receipts hit a record £8.5bn in 2025–26. Yet “inheritance tax” gets about 110,000 searches a month, and inheritance is 41% of all the search demand in this study. Far more people worry about it than ever pay it."
      }
    ]
  },
  {
    id: "demand-through-the-year",
    title: "How demand moves through the year",
    source: "Source: Semrush, Ahrefs and Google Trends, Oct 2026",
    findings: [
      {
        lead: "Budget day doubles inheritance tax searches.",
        rest: "UK searches for “inheritance tax” more than doubled around the October 2024 Budget (about 230,000 a month in October and November, against 100,000 normally), and both Google Trends and Ahrefs show the same jump. They have settled at about 100,000 a month since. The next Budget is the moment to publish anything on inheritance tax."
      },
      {
        lead: "Retirement planning searches have doubled in a year.",
        rest: "UK searches for “retirement planning” in July–September 2026 were about twice the level of a year earlier (2.3 times in Google Trends, 1.8 times in Ahrefs), at about 11,000 a month. Both sources show the same pattern: a rise every spring before the tax year ends, peaking in April 2026, but this year it didn’t fall back over the summer."
      },
      {
        lead: "“What is a family trust” was a one-off spike.",
        rest: "Interest jumped to more than ten times its normal level for a few weeks in February 2026, then fell back. Google Trends and Ahrefs both show it."
      }
    ]
  },
  {
    id: "directories-and-registers",
    title: "AI vs the directories and registers",
    source: "Source: Legal 500, SRA and FCA, Oct 2026",
    findings: [
      {
        lead: "Regional leaders are invisible.",
        rest: "142 firms are Tier 1 in at least one Legal 500 private client table, and 67 of them (47%) were never recommended by AI. Only 133 of the 488 ranked firms (27%) get a single recommendation."
      },
      {
        lead: "Half of AI’s favourite wealth firms have been cloned by scammers.",
        rest: "14 of the 27 finance firms AI recommends most carry FCA clone-firm warnings, including 7 of the top 10. Barclays has 6, and Evelyn Partners and Investec 5 each."
      }
    ]
  },
  {
    id: "how-ai-behaves",
    title: "How AI behaves",
    findings: [
      {
        lead: "Each platform gives a different answer.",
        rest: "In 144 like-for-like comparisons (same question, two platforms, three runs each), the set of firms named never matched once (0/144)."
      },
      {
        lead: "Gemini names 2–3x more firms per answer",
        rest: "(median 10–11 vs 4 for ChatGPT, 5–6 for Perplexity). Being “one of four” on ChatGPT is worth more than “one of eleven” on Gemini."
      },
      {
        lead: "AI brings up fees unprompted.",
        rest: "64% of answers discuss fees when the question never mentioned them. ChatGPT does it in 84% of answers."
      },
      {
        lead: "AI warns about conflicts of interest.",
        rest: "21% of all answers explain “independent vs restricted” advice without being asked."
      },
      {
        lead: "Inheritance tax comes up unprompted.",
        rest: "It appears in 29% of answers that didn’t ask about it."
      },
      {
        lead: "AI recommends firms whose websites it rarely cites.",
        rest: "Boodle Hatfield is recommended 52 times but its site is cited 5 times; Stonehage Fleming 49 vs 6; Barclays Private Bank 33 vs 0. Withers and Farrer & Co are recommended and cited (73 and 67 citations). Reputation and content are two separate routes in."
      },
      {
        lead: "The most-cited sources are referees, not firms.",
        rest: "GOV.UK (242 answers), FCA (110), MoneyHelper (86). The first law-firm site is Withers at 73."
      },
      {
        lead: "Only 16 of the FT Adviser Top 100 firms (16%) were recommended at all,",
        rest: "vs 36 of 47 Chambers London private-wealth law firms (77%). Industry league tables predict AI visibility for law far better than for finance."
      }
    ]
  },
  {
    id: "ask-ai-who-to-use",
    title: "Ask AI who to use",
    findings: [
      {
        lead: "Ask AI an early wealth question, then “which firms should I consider?”,",
        rest: "and it points to a solicitor 73% of the time, an accountant 61% and a wealth manager 30%."
      },
      {
        lead: "Accountancy firms are the hidden winners.",
        rest: "BDO is named in 134 of 432 conversations, Saffery in 91."
      },
      {
        lead: "Accountants win business sales too.",
        rest: "When a wealth manager asks AI for corporate finance advisers or law firms for a client’s £60m sale, Grant Thornton is named in 7 of 9 answers and BDO in 6."
      },
      { lead: "Ask AI for a sportsperson’s accountant and Saffery is named every time: 36 of 36 answers." },
      {
        lead: "When AI makes a shortlist, regional firms drop off it.",
        rest: "Hugh James falls from 32 recommendations to 0."
      },
      {
        lead: "AI gives the client’s adviser the same shortlist it gives the client.",
        rest: "A US family with £50m moving to London gets Withers in 9 of 9 answers, and so does their wealth manager asking on their behalf. The top firm was the same in 7 of 11 paired questions."
      }
    ]
  }
];

export const hnwMoments = [
  {
    moment: "Investing significant wealth",
    search: "“independent financial adviser” (2,900/mo)",
    result: "The Private Office is AI’s top pick (11 of 27 finance answers). Early answers name a firm in 1 of 29."
  },
  {
    moment: "Thinking about leaving the business",
    search: "“how much do I need to retire” (4,400)",
    result: "Cazenove Capital leads (11 of 18). Early answers name a firm in 3 of 36."
  },
  {
    moment: "Selling a business",
    search: "“business asset disposal relief” (5,400)",
    result: "AI names no firm in any of 35 early answers. For lawyers it splits between Mishcon de Reya and Charles Russell Speechlys (9 of 27 each)."
  },
  {
    moment: "After a sale or windfall",
    search: "“independent financial adviser” (2,900)",
    result: "The one moment AI offers firms unprompted: 18 of 36 early answers name one. Cazenove Capital leads (12 of 27)."
  },
  {
    moment: "Senior executives and share awards",
    search: "“employment solicitors” (4,400)",
    result: "Farrer & Co is named in 17 of 18 law answers."
  },
  {
    moment: "Retirement and later life",
    search: "“power of attorney” (60,500)",
    result: "20% of all demand. The Private Office leads finance (9 of 27)."
  },
  {
    moment: "Inheritance and probate",
    search: "“inheritance tax” (110,000)",
    result: "41% of all demand, but AI names a firm in just 4 of 36 early answers. Farrer & Co leads law (15 of 27)."
  },
  {
    moment: "Trusts and family governance",
    search: "“what is a family trust” (22,200)",
    result: "Rathbones is named in all 9 finance answers. Forsters and Withers each appear in 18 of 27 law answers."
  },
  {
    moment: "Private banking and liquidity",
    search: "“private banking” (3,600)",
    result: "Coutts is named in all 27 finance answers, and coutts.com is the most-cited source (23 of 72 answers)."
  },
  {
    moment: "Moving country",
    search: "“non dom” (4,400, down about 80% this year)",
    result: "Russell-Cooke leads law (14 of 18). Blevins Franks leads finance (8 of 18)."
  },
  {
    moment: "Gifts, next generation and philanthropy",
    search: "“financial planner” (3,600)",
    result: "Withers is named in 15 of 18 law answers."
  },
  {
    moment: "Divorce",
    search: "“divorce” (18,100)",
    result: "14% of all demand. Withers (13 of 27), Farrer & Co (12) and Payne Hicks Beach (11) lead."
  }
] as const;
