---
name: spanset
kind: design-system
version: 1.0.0
description: "SpanSet — industrial brand design system for lifting, height-safety and load-control equipment. Navy + neutrals, sharp corners, Roboto Condensed, engineered authority."
author: SpanSet Design System
license: MIT
---

# SpanSet — Design Tokens

## Brand

SpanSet is a global manufacturer of textile lifting, height-safety, and load-control equipment for industrial use. The brand sits in a B2B niche where trust, certification, and traceability are the value props — not consumer aesthetics. Design must read as engineered, audited, no-nonsense.

## Color

| Token | Value | Usage |
|-------|-------|-------|
| `--ss-primary` | `#004B73` | Dominant brand teal — headers, CTAs, links, active tabs, full-bleed strips |
| `--ss-primary-2` | `#01334D` | Footer bottom bar, hover-darker primary |
| `--ss-primary-tint` | `#E5EFF4` | Pale wash of primary, for hover backgrounds |
| `--ss-black` | `#000000` | Rarely used pure black |
| `--ss-text` | `#212529` | Body copy — near-black, never pure black |
| `--ss-gray` | `#848484` | Secondary text, captions |
| `--ss-gray-mid` | `#C4C4C4` | Disabled, dividers in figures |
| `--ss-border` | `#DEDEDE` | Card borders, table grid |
| `--ss-bg-gray` | `#F6F6F6` | Section backgrounds, subtle zebra |
| `--ss-light-bg` | `#FCFAFA` | Pale warm panel (PDP sidebar) |
| `--ss-white` | `#FFFFFF` | Default surface |
| `--ss-warning` | `#F4B400` | Hi-vis accent (used sparingly) |
| `--ss-danger` | `#8B2222` | Phased-out badges, alerts |
| `--ss-success` | `#2E7D32` | In-stock, certified |

### Color rules

- Avoid gradients. Flat fills only.
- No blue→purple gradients, no pastel washes, no glassmorphism.
- Full-bleed teal strips (`#004B73`) for emphasis sections with white-on-navy copy.

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--ss-font` | `'Roboto Condensed', 'Arial Narrow', sans-serif` | All text — single family system |
| `--ss-mono` | `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` | Code, technical labels |
| `--ss-fs-display` | `56px` | Hero h1 |
| `--ss-fs-h1` | `32px` | Page titles |
| `--ss-fs-h2` | `24px` | Section titles |
| `--ss-fs-h3` | `18px` | Card / component titles |
| `--ss-fs-body` | `15px` | Default paragraph |
| `--ss-fs-small` | `13px` | Meta, captions |
| `--ss-fs-micro` | `11px` | Eyebrow / kicker |
| `--ss-fw-light` | `300` | Figure captions italic |
| `--ss-fw-regular` | `400` | Body copy |
| `--ss-fw-medium` | `500` | — |
| `--ss-fw-bold` | `700` | Headings, eyebrows, CTAs |

### Type rules

- Display headings: Bold 32–56px, tight line-height (1.1–1.2).
- Body: Regular 14–15px, line-height 1.65–1.8.
- Eyebrow/kicker: Bold 11px, letter-spacing 0.18em, uppercase, muted grey or 60%-white-on-primary.
- Italics only for figure captions (300 italic).
- Sentence-case headings — not Title Case.

## Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--ss-pad-page` | `90px` | Horizontal page padding (1440 design) |
| `--ss-gap-1` | `4px` | Tight |
| `--ss-gap-2` | `8px` | |
| `--ss-gap-3` | `12px` | |
| `--ss-gap-4` | `16px` | Standard |
| `--ss-gap-5` | `24px` | Section inner |
| `--ss-gap-6` | `32px` | |
| `--ss-gap-7` | `48px` | Section block |
| `--ss-gap-8` | `72px` | Section separator |

## Radii

| Token | Value | Usage |
|-------|-------|-------|
| `--ss-radius-0` | `0` | Almost everything — cards, buttons, inputs, badges, dropdowns |
| `--ss-radius-1` | `2px` | Very rare — small chips only |

### Radius rules

Sharp 90° corners everywhere. No pills, no rounded cards. Even tabs use a flat 3px solid accent bar.

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--ss-shadow-card` | `0 2px 8px rgba(0,0,0,0.08)` | Rare — not on default cards |
| `--ss-shadow-pop` | `0 8px 32px rgba(0,0,0,0.14)` | Mega-menu, search dropdown |
| `--ss-shadow-deep` | `0 16px 48px rgba(0,0,0,0.18)` | Modals |

### Shadow rules

No shadows on cards by default. Use `1px solid #DEDEDE` borders. Reserve shadow for overlays and menus.

## Borders

| Token | Value |
|-------|-------|
| `--ss-border-thin` | `1px solid var(--ss-border)` |
| `--ss-accent-bar` | `3px solid var(--ss-primary)` |

## Components

### Buttons

- Sharp-edged, 11px vertical × 22px horizontal padding
- Primary: teal fill `#004B73` / white text
- Secondary: white fill / primary border + text
- Ghost: transparent / white border (`rgba(255,255,255,0.55)`) — used on teal strips
- Disabled: white / grey / grey border
- Hover: darken to `#01334D`, 0.15s transition
- No scale, no translation, no shadow grow on hover

### Tabs

- Text-only, 700-bold when active
- 3px primary teal underline for active state
- No pills, no boxed tabs

### Cards

- Flat white, 1px `#DEDEDE` border, no shadow
- Featured cards: 3px primary top border
- Padding: 20px inside cards, 40–48px on section blocks

### Badges

- Flat coloured pill (no rounding despite name)
- 11px bold uppercase + 0.12em tracking
- Phased-out: `#8B2222` on rgba-tinted fill

### Tables

- Alternating zebra (`#F6F6F6` / `#FFFFFF`)
- 1px `#DEDEDE` grid
- 10–12px padding
- Bold left column for spec-pair tables

## Motion

- Hover: colour darken to `#01334D` — no translation, scale, or shadow grow
- Active tab: border-color 0.15s transition
- Mega-menu: opens instantly, no animation
- **No bounce, no spring, no parallax.** Motion is functional only.
- Respect `prefers-reduced-motion` for any non-trivial animation.

## Imagery

- Real product photography on neutral grey — never silhouetted onto coloured backgrounds
- Application/lifestyle photography: muted, warm-grey, industrial
- Phased-out: desaturated 70% with diagonal `#8B2222` "PHASED OUT" tag at 35°
- Placeholders: 45° hatch pattern (`repeating-linear-gradient`) on `#F6F6F6`

## Copy

- Functional, factual, quietly authoritative — like a product engineer wrote it
- Proof over claim — anchor in standards, numbers, concrete consequences
- No hype words ("amazing", "revolutionary", "best-in-class")
- Sentence-case headings
- No emoji in production marketing copy
- Products referenced by name + item number: "SupraPlus-X · Item Number: 2019189"
- Working load limits: "WLL 1 – 10 t" (en-dash, thin space before unit)