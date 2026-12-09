# Studio Baggio website: design system

Drafted 9 December 2026 from measurements of all 18 live pages at 1512×801 and 360×800, and from the rules Jayme has given. Home and Services are the reference: where pages disagree, their choice is the system. Lines marked **Open** need her decision; the pick shown is a recommendation only.

## Type

One family: Aileron. Regular throughout. Bold only for buttons, links, names and labels.

| Role | Desktop | Phone | Weight | Notes |
|---|---|---|---|---|
| Opening title (Home, Services only) | 113/124 | 36/44 | Regular | Blue square 24px |
| Page title | 48/56 | 36/44 | Regular | Blue square 8px, drawn in |
| Section title | 48/56 | 36/44 | Regular | Blue square 8px, drawn in |
| Card title, a name | 24/32 | 24/32 | Bold | Blue square 4px |
| Card title, a headline or finding | 24/32 | 24/32 | Regular | No square |
| Lead line | 24/32 | 24/32 | Regular | One per section opening |
| Text | 16/24 | 16/24 | Regular | Supporting text in grey |
| Label, link, person's name | 16/24 | 16/24 | Bold | |
| Button | 16/24 | 12/16 in the bar, 16/24 in the page | Bold, capitals, 0.06em | |
| Menu link | 14/16 | n/a (Menu button) | Regular, capitals | |
| Wordmark | 20/24 | 20/24 | Regular | |
| Headline figure (stat cards) | 80/80 | 80/80 | Regular | Home only |

No letter-spacing on titles. No size outside this table. Three text sizes on a page (48, 24, 16) plus the bar.

## Colour

| Name | Value | Use |
|---|---|---|
| Ink | `#111111` | Titles, main text, the bar button |
| Grey | `#4f4f4f` | Supporting text |
| Blue | `#2563eb` | The square, quotes, the in-page button, link hover, the words she marks |
| Paper | `#ffffff` | Sections, cards |
| Soft | `#f4f4f4` | Alternate sections, quote boxes, quiet cards on white |

Nothing else. No blue-grey, no navy bands, no tints of blue, no gradients.

## Space

Steps: 8, 24, 48, 96.

| Thing | Desktop | Phone |
|---|---|---|
| Frame | 1280 wide, 116 from the edge at 1512 | 16 gutters |
| Bar | 64 high, fixed, on every page from the first frame | 64 |
| Section padding | 96 top and bottom | 72 |
| One-frame page | 24 under the bar, no footer, no scroll | scrolls, footer shown |
| Title to content | 48 | 48 |
| Card padding | 24 | 24 |
| Gap between cards | 24 | 24 |
| Gap between columns | 48 | n/a |
| Inside a card, between lines | 8 | 8 |

Sections alternate paper and soft.

## Parts

**Bar.** White, wordmark left, seven links, black "Book an introductory call" right. Menu button on narrower screens.

**Buttons.** 40 high on desktop, 44 on phones, square corners, bold capitals. Black in the bar. Blue in the page, one per screen. No outline buttons.

**Cards.** Fill and shadow, never a line round the box. Square corners.
- Standard: white, shadow `0 1px 2px rgba(17,17,17,.08), 0 24px 48px -28px rgba(17,17,17,.3)`, padding 24.
- Small (carousel side cards): white, shadow `0 1px 2px, 0 10px 24px -14px`.
- Quiet: soft grey fill, no shadow, on a white section.
- Hover: lifts, shadow deepens; a blue line draws in along the top from the left (280ms). No blue line at rest, except the centre card of a carousel.

**Quotes.** Blue italic in a soft grey box. Name bold, role grey. Never on a coloured rule.

**Links.** Bold words. No underline, no arrow, no movement. Black at rest and blue on hover; on Research cards "View results" is blue at rest (her mark).

**Lists.** Small blue square, 16/24 text.

**Carousels.** Arrows top right, readable as plain HTML, sideways swipe on phones.

**Footer.** One design on every scrolling page.

**Pictures.** Real things only: product screens, the film, publication logos.

## Motion

Titles draw in left to right (1.3s). Content fades in, never slides. Nothing is visible before its entrance. Magnetic pull on buttons only. Reduced motion shows everything at once.

## Words

Titles are short noun phrases. No small line above a title. One action everywhere: "Book an introductory call".

## Open

1. **Page title size.** 48 on Work, Press, About, Last30Days, Research; 72 on HNW and Contact. Pick: 48 everywhere.
2. **Card titles.** Bold with a square on Home and Services; regular with none on Research, Press, HNW, Last30Days. Pick: names bold, headlines and findings regular (as in the table).
3. **Footer.** One row on Home and Services; three columns elsewhere. Pick: the three-column footer everywhere.
4. **HNW charts.** Bars use a blue gradient. Pick: flat blue on grey.

## Faults against this system, 9 December 2026

**Pages still on the old design (8).** Insights index, every Insights article, the Calm Authority case page, three research reports (UK law, UK sports law, UK financial advice), Research data usage, Privacy. Between them: up to 16 text sizes and 37 text styles on one page, four weights, small spaced-capitals labels, lines round cards, outline buttons, navy bands, blue-grey text `rgb(48,56,74)`, pale blue panels, 15px body text, and an "Enquire now" button on the law and financial advice reports.

**Drift between the new pages.**
1. Page title: 72 on HNW and Contact, 48 on the rest.
2. Title letter-spacing: -0.01em on Research, HNW and Contact, none elsewhere.
3. Blue square after a 48 title: 11px on Research and About, 8px elsewhere.
4. Section titles: 24 with a square on Last30Days and on Press ("Media enquiries"), 48 elsewhere.
5. Card titles: bold with a square (Home, Services), bold with none (Products), regular with none (Research, Press, HNW, Last30Days).
6. Card shadows: four recipes. Research and HNW use their own; Home uses two.
7. Card padding: 48 on "Why this matters now" (Research, HNW), 24 elsewhere. That card also keeps a blue top edge at rest.
8. The same four studies are white cards with 24 titles on Research and grey boxes with 16 bold titles on Services.
9. Section padding: 48 on Research and HNW's opening, 96 elsewhere; on phones 24 against 72.
10. Phone gutters: 24 on Research, HNW and About, 16 elsewhere.
11. Phone page title: 54 on HNW, 44 on Contact, 36 elsewhere.
12. Blue button height: 44 on Last30Days, 40 elsewhere on desktop; on phones 40 on Research, HNW and About, 44 elsewhere.
13. Footer: one row on Home and Services, three columns elsewhere.
14. Supporting text: grey everywhere except Last30Days, where all text is black.
15. About: a card with a blue rule down its left side, four stacked hairlines and a vertical divider.
16. HNW: gradient chart bars, one rounded corner (12px, the carousel), an opening box with a blue top rule, a small "Headline findings" line above the title.
17. Home: a loose blue sentence under the "Working with Studio Baggio" cards; the first card keeps a blue top line at rest; a 15px capitals line in the opening.
18. Enquire on a 360 phone: the email in the bar runs 7px past the screen edge.

**In the code.** The values live in five places: the homepage set (`--hn-*`), a separate set for the Research index, another for the HNW report, another for the footer, and 193 older variables in `globals.css` (27,000 lines, 349 different font sizes). A page built on a different set drifts.
