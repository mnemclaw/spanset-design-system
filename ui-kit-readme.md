# SpanSet — Website UI Kit

A high-fidelity React recreation of the SpanSet website surface. Use the toolbar at the top of `index.html` to switch between core screens.

## Files

| File | Contents |
|---|---|
| `index.html` | Entry. Loads the three JSX modules and renders a page-switcher. |
| `spanset-components.jsx` | Foundation: `SS` color tokens, `Logo`, `Header` (with mega-menu + search), `Hero`, `Footer`, `ProductPage` (PDP). Also re-export hooks for the others. |
| `spanset-pages.jsx` | `HomePage`, `CategoryPage`, `ProductListingPage` (with sidebar + filters), `SlingsTablePage` (comparison-table style listing). Also `CategorySidebar`, `FilterBar`, `GridProductCard`, `Pagination`, `CustomerServiceForm`. |
| `spanset-search.jsx` | `SearchShowcaseA/B` and `SearchResultsPage` with facet panel + swimlane results. |

## Visual rules

Every component uses the `SS` palette from `spanset-components.jsx` (mirrors `colors_and_type.css` at the project root). When extending:

- **Sharp corners.** No `border-radius` on cards, buttons, badges, inputs.
- **No shadows on cards.** Use `1px solid #DEDEDE` borders. Reserve shadow for menus (search dropdown, mega-menu).
- **Full-bleed teal strips** for advantage / cross-sell sections — set bg `#004B73` and switch to white-on-navy with rgba(255,255,255,0.6) eyebrow text.
- **Page padding** is `0 90px` (1440 design grid).
- **All text** is `'Roboto Condensed', sans-serif`. Headings 700, body 400, eyebrow 700 + 0.18em tracking + uppercase.

## Known compromises

- Image assets are placeholder hatch-pattern blocks — wire real product photography in production.
- Header uses emoji utility icons (📦 🗂 📰) for swimlanes; replace with monoline SVGs.
- Search results data is in-file fake data; backend wiring is out of scope for this kit.
