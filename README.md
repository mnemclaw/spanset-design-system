# SpanSet Design System

A production-grade design system for **SpanSet** — global manufacturer of textile lifting, height-safety and load-control equipment. Compatible with **Claude Design** and **Open Design**.

## What's included

| File | Purpose |
|---|---|
| `index.html` | UI Kit entry point — React page switcher (Homepage, PDP, Category, Listing, Comparison, Search) |
| `spanset-components.jsx` | Foundation: `SS` color tokens, `Logo`, `Header` (mega-menu + search), `Hero`, `Footer`, `ProductPage` |
| `spanset-pages.jsx` | `HomePage`, `CategoryPage`, `ProductListingPage`, `SlingsTablePage`, sidebar, filters, cards, pagination |
| `spanset-search.jsx` | `SearchResultsPage` with facet panel + swimlane results |
| `colors_and_type.css` | Drop-in CSS custom properties (`--ss-*`) + semantic element styles |
| `assets/` | Brand logos (white-knockout wordmark for dark backgrounds) |
| `DESIGN.md` | Machine-readable design-token spec (Open Design / Claude Design compatible) |
| `SKILL.md` | Agent skill manifest for Hermes / Claude Code |

## Quick start

1. Open `index.html` in any browser — it loads React + Babel from CDN, no build step needed.
2. Use the toolbar at the top to switch between core screens.
3. Reference `colors_and_type.css` for token values, or read `DESIGN.md` for the full spec.

## Visual rules

- **Sharp corners.** No `border-radius` on cards, buttons, badges, inputs.
- **No shadows on cards.** Use `1px solid #DEDEDE` borders. Reserve shadow for menus only.
- **Full-bleed teal strips** for emphasis sections — bg `#004B73`, white-on-navy copy.
- **Page padding** `0 90px` (1440 design grid).
- **All text** `'Roboto Condensed', sans-serif`. Headings 700, body 400, eyebrow 700 + 0.18em tracking + uppercase.

## Use with Claude Design

Add the `DESIGN.md` file as a design system reference when prompting Claude Design. The token spec tells the model exactly which colors, type, spacing, and component rules to follow.

## Use with Open Design

1. Copy this directory into `~/.open-design/design-systems/spanset/`
2. The system appears in the design-system picker as "SpanSet"
3. Select it alongside any skill (e.g. `web-prototype`, `saas-landing`)

## Brand context

SpanSet operates in a **B2B industrial** niche — trust, certification, traceability, and durability are the value props. Design must read as **engineered, audited, no-nonsense**.

- Copy is functional, factual, quietly authoritative
- Proof over claim — anchor benefits in standards (EN 1492-2, LOLER), numbers (7:1 safety factor), concrete consequences
- No hype words, no emoji in production copy, sentence-case headings
- Flat fills only — no gradients, no glassmorphism

## Known compromises

- Image assets are placeholder hatch-pattern blocks — wire real product photography in production
- Header uses emoji utility icons (📦 🗂 📰) as swimlane labels; replace with monoline SVGs
- Search results data is in-file mock data

## License

MIT