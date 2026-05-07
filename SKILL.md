---
name: spanset-design
description: Use this skill to generate well-branded interfaces and assets for SpanSet — global manufacturer of textile lifting, height-safety and load-control equipment. Contains design guidelines, color tokens, typography, spacing, and a full React UI kit for prototyping production interfaces, mocks, sales decks, and marketing collateral.
user-invocable: true
---

Read the DESIGN.md and README.md files within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key entry points:
- `DESIGN.md` — machine-readable design-token spec (colors, type, spacing, radii, shadows, components, motion, copy rules)
- `README.md` — brand overview, quick start, visual rules, usage guides
- `colors_and_type.css` — drop-in CSS custom properties (`--ss-*`) + semantic element styles
- `assets/` — logos (`SpanSet-logo.svg` white-knockout for dark bg, `SpanSet-logo-home.svg` for homepage)
- `index.html` — full React UI kit for the website surface (header, hero, PDP, listing, search, footer)
- `spanset-components.jsx` — foundation components: SS color tokens, Logo, Header, Hero, Footer, ProductPage
- `spanset-pages.jsx` — page compositions: HomePage, CategoryPage, ProductListingPage, SlingsTablePage
- `spanset-search.jsx` — search UX: SearchResultsPage with faceted navigation