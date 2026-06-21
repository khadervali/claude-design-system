# DigiPresence Design System

A complete brand and design system for **DigiPresence** — a digital-services company that builds websites, runs social media, and places talent for ambitious small businesses. Engineered so design agents and developers can produce on-brand websites, app screens, marketing assets, and decks quickly and consistently.

Aesthetic: **refined / Apple-grade** — enormous whitespace, large confident type, near-monochrome palette, single blue accent, soft flat surfaces, hairline dividers. Restraint is the brand.

> **Status:** Production-ready. Used by the DigiPresence marketing website and client dashboard.

---

## Quick reference

| Surface | Token file | Key variables |
|---|---|---|
| Colors | `tokens/colors.css` | `--ink-900` through `--ink-50`, `--accent-500`, `--paper` |
| Typography | `tokens/typography.css` | `--font-display`, `--font-sans`, `--text-base`, `--tracking-tight` |
| Spacing | `tokens/spacing.css` | `--space-1` (4px) through `--space-40` (160px), `--container-max` |
| Effects | `tokens/effects.css` | `--radius-pill`, `--shadow-md`, `--ease-out`, `--dur` |

---

## The brand in one line

**Be impossible to ignore.** DigiPresence makes a small business feel ten times its size online.

### Product context

- **Audience:** owners of small and growing businesses (clinics, boutiques, restaurants, local SaaS), largely in India, plus the DigiPresence team who manage their accounts.
- **Service lines:** Web & Product · Social & Content · Talent & Consultancy (+ Paid Ads).
- **Surfaces covered:**
  - **Marketing website** — `ui_kits/website/` (Apple-style, fully interactive).
  - **Client dashboard app** — `ui_kits/app/` (login &rarr; presence overview &rarr; content planner).
  - Logos, color, type, spacing, and reusable components for everything else.

---

## Content fundamentals

The voice is **confident, plain-spoken, and warm** — closer to Apple's calm certainty than hype-y agency copy.

| Rule | Standard |
|---|---|
| Person | "we" for DigiPresence, "you / your brand" for the customer. Never "I". |
| Tone | Assured, benefit-first, never boastful. |
| Casing | **Sentence case everywhere** — headlines, buttons, nav. Never Title Case, never ALL CAPS. |
| Headlines | Short, declarative, often a promise. |
| Body | One idea per sentence. Concrete nouns and numbers over adjectives. ~15-25 words max. |
| Buttons | Verb-led and short — *Start a project*, *Get started*, *See our work*, *Choose Growth*. |
| Eyebrows | Quiet category cue in accent blue, sentence case. |
| Numbers | Indian formatting for local money (₹15k, ₹35k). |
| Emoji | None. Ever. |

---

## Visual foundations

### Color

Near-monochrome neutrals + a single confident blue accent. No multi-color "expressive" palette.

| Role | Token | Value | Usage |
|---|---|---|---|
| Primary text | `--ink-900` | `#1d1d1f` | Apple near-black |
| Secondary text | `--ink-600` | `#6e6e73` | Supporting copy |
| Page background | `--paper` | `#fbfbfd` | Light page fill |
| Panels | `--ink-50` | `#f5f5f7` | Section backgrounds |
| **Accent** | `--accent-500` | `#0071e3` | Buttons, primary actions |
| Accent hover | `--accent-450` | `#0077ed` | Button hover |
| Links | `--accent-600` | `#0066cc` | Text links |
| On dark | `--accent-400` | `#2997ff` | Accents on black |
| Hairlines | `--ink-100` | `#e8e8ed` | Borders, dividers |
| Success | `--success` | `#00a85a` | Positive states |
| Warning | `--warning` | `#f08c00` | Warning states |
| Danger | `--danger` | `#d70015` | Error states |

**Background types:** solid Paper/Panel/Black only. No gradient meshes, no noise, no patterns.

### Typography

Apple system stack (SF Pro Display + SF Pro Text) with Inter as the cross-platform fallback.

| Token | Value |
|---|---|
| `--font-display` | `-apple-system, BlinkMacSystemFont, "Inter", ...` |
| `--font-sans` | Same stack (SF Pro Text) |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, ...` |
| `--weight-display` | `600` (semibold) |
| `--text-base` | `17px` (Apple body) |
| `--text-6xl` | `80px` (hero) |
| `--tracking-tighter` | `-0.025em` |
| `--leading-tight` | `1.07` |
| `--leading-normal` | `1.47` |

### Spacing & layout

4px base grid. Content maxes around **1100px** centered with 22px gutters. Vertical section rhythm ~112px.

### Effects

- **Corner radii:** cards `xl` (24px) / `2xl` (30px), inputs `md` (14px), buttons **pill** (980px).
- **Shadows:** soft, diffuse, low-contrast — `0 6px 22px rgba(0,0,0,.07)` etc.
- **Borders:** 1px hairlines in `--ink-100`/`--ink-200`. Dividers, not boxes.
- **Motion:** easing `cubic-bezier(0.16,1,0.3,1)` (emphasized) and `(0.28,0.11,0.32,1)` (standard).
- **Glass:** `backdrop-filter: blur(20px)` for sticky chrome only.

---

## Iconography

- **System:** [Lucide](https://lucide.dev) — thin, rounded, consistent line icons. Stroke weight 1.75, 24px grid.
- **In this repo:** inline Lucide-style glyphs at `ui_kits/website/icons.jsx`. In production, install `lucide-react`.
- **Logo mark:** the "presence signal" (dot broadcasting concentric arcs) is the only custom glyph.
- **No emoji. No Unicode dingbats as icons.**

---

## Index — what's in this system

### Root

| File | Purpose |
|---|---|
| `styles.css` | Single global entry point. `@import` manifest — consumers link this. |
| `base.css` | Light reset + brand defaults (body, headings, links, selection, focus). |
| `README.md` | This file. |
| `SKILL.md` | Agent skill front matter for Claude Code / AI agents. |

### Tokens (`tokens/`)

| File | Contents |
|---|---|
| `colors.css` | Full palette: ink neutral scale, surfaces, accent blue, status colors, semantic aliases. |
| `typography.css` | Font stacks, weights, type scale (12px-96px), line heights, letter spacing. |
| `spacing.css` | 4px grid scale, layout constraints (container max, gutters, section rhythm). |
| `effects.css` | Radii, shadows, motion durations and easings, focus ring. |

### Assets (`assets/`)

| File | Description |
|---|---|
| `logo-lockup.svg` | Primary horizontal logo (mark + wordmark) |
| `logo-lockup-inverse.svg` | Lockup for dark backgrounds |
| `logo-stacked.svg` | Stacked vertical logo |
| `logo-stacked-inverse.svg` | Stacked for dark backgrounds |
| `logo-mark.svg` | Presence signal icon (standalone) |
| `logo-mark-inverse.svg` | Mark on dark |
| `logo-mark-accent.svg` | Mark in accent blue |
| `logo-wordmark.svg` | Text-only DigiPresence wordmark |

### Components (`components/`)

React primitives (namespace `window.DigiPresenceDesignSystem_a1c841`):

| Category | Components |
|---|---|
| Core | `Button`, `IconButton`, `Card`, `Badge`, `Tag`, `Eyebrow` |
| Forms | `Input`, `Switch` |
| Data | `Avatar`, `Stat` |

### Guidelines (`guidelines/`)

14 HTML specimen cards showing type, color, spacing, shadows, logos, and card anatomy. Viewable in a browser or design system viewer.

### UI Kits (`ui_kits/`)

| Kit | Entry | Description |
|---|---|---|
| Website | `ui_kits/website/index.html` | Apple-style interactive marketing site (Header, Hero, Services, Pricing, Showcase, Footer, CTA modal) |
| App | `ui_kits/app/index.html` | Client dashboard (login, overview with stats + presence score + activity feed, content planner) |

### Auto-generated files

- `_ds_bundle.js` — compiled JS bundle of all components and UI kits
- `_ds_manifest.json` — component and starting point registry
- `_adherence.oxlintrc.json` — lint configuration

Do not edit these by hand.

---

## Usage

### In HTML / static sites

```html
<link rel="stylesheet" href="path/to/DigiPresence Design System/styles.css">
```

All CSS custom properties are available. Use the class-based components or write your own using the tokens.

### In React

Load `_ds_bundle.js` to access components via `window.DigiPresenceDesignSystem_a1c841`:

```js
const { Button, Card } = window.DigiPresenceDesignSystem_a1c841;
```

For production, reimplement the components from the JSX source in `components/`.

### Key CSS custom properties

```css
/* Colors */
color: var(--ink-900);        /* primary text */
color: var(--text-secondary); /* secondary text */
background: var(--paper);     /* page background */
background: var(--ink-50);    /* section panel */
color: var(--accent-500);     /* primary button */

/* Typography */
font-family: var(--font-heading);
font-size: var(--text-4xl);   /* 48px */
letter-spacing: var(--tracking-tight);

/* Spacing */
padding: var(--space-6);      /* 24px */
margin-top: var(--space-12);  /* 48px */

/* Effects */
border-radius: var(--radius-pill);
box-shadow: var(--shadow-md);
transition: all var(--dur) var(--ease-out);
```

---

## Non-negotiables

- Refined / Apple aesthetic: huge whitespace, near-monochrome + one accent blue, soft flat surfaces, hairline dividers, pill buttons. No hard shadows, no gradient meshes, no emoji.
- Sentence case for all copy. Confident, plain-spoken voice. "We" / "you".
- Center-aligned, calm compositions. Let space do the work.
