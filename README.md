# DigiPresence Design System

A complete, original brand and design system for **DigiPresence** — a digital-services company that builds websites, runs social media, and (soon) places talent for ambitious small businesses. The system is engineered so design agents and developers can produce on-brand websites, app screens, marketing assets, and decks quickly and consistently.

> **Origin note.** This system was built from scratch. The attached source repo `https://github.com/khadervali/claude-design-system` was empty at the time of creation, so there were no existing tokens, components, or screens to import — every decision here is original. The product-context examples in the work showcase reference the owner's other repositories (e.g. `suresh-allergies-hospital`, `uma-maheswari-care-system`, `vyaparitrack`, `coolcomfort`, `nearByDine`) as representative client work; explore those to ground future designs in real customers.

---

## The brand in one line
**Be impossible to ignore.** DigiPresence makes a small business feel ten times its size online.

## Product context
- **Audience:** owners of small and growing businesses (clinics, boutiques, restaurants, local SaaS), largely in India, plus the DigiPresence team who manage their accounts.
- **Service lines:** Web & Product · Social & Content · Talent & Consultancy (+ Paid Ads).
- **Surfaces covered by this system:**
  - **Marketing website** — `ui_kits/website/` (Apple-style, fully interactive).
  - **Client dashboard app** — `ui_kits/app/` (login → presence overview → content planner).
  - Logos, color, type, spacing, and reusable React components for everything else.

---

## CONTENT FUNDAMENTALS — how DigiPresence writes

The voice is **confident, plain-spoken, and warm** — closer to Apple's calm certainty than to hype-y agency copy.

- **Person:** "we" for DigiPresence, "you / your brand" for the customer. Never "I".
- **Tone:** assured, benefit-first, never boastful. State the outcome, not the effort.
- **Casing:** **Sentence case everywhere** — headlines, buttons, nav. Never Title Case, never ALL CAPS (no mono eyebrows shouting).
- **Headlines:** short, declarative, often a promise. *"Your brand, impossible to ignore." · "Three ways to show up bigger." · "Numbers that earn their keep."*
- **Body:** one idea per sentence. Concrete nouns and numbers over adjectives. ~15–25 words max per sentence.
- **Buttons:** verb-led and short — *"Start a project", "Get started", "See our work", "Choose Growth"*. Pair secondary actions with a chevron link: *"Learn more ›"*.
- **Eyebrows/kickers:** a quiet category cue in accent blue, sentence case — *"What we do", "Selected work", "Pricing"*. Not uppercase, not mono.
- **Numbers:** Indian formatting where money is local (₹15k, ₹35k), `en-IN` grouping. Lead proof points with the metric (*"3.2× average reach lift"*).
- **Emoji:** none. Ever. The brand expresses warmth through clarity and space, not emoji.
- **Vibe:** premium but accessible. Quietly ambitious. Make the reader feel the work is already half-done.

---

## VISUAL FOUNDATIONS

The aesthetic is **refined / Apple-grade**: enormous whitespace, large confident type, near-monochrome palette, a single blue accent, soft flat surfaces, hairline dividers. Restraint is the brand — color and decoration are rare and intentional.

- **Color** — Ink `#1d1d1f` (near-black text), Paper `#fbfbfd` (page), Panel `#f5f5f7` (sectioning), pure Black `#000` for dramatic full-bleed bands, and a single **accent blue** (`#0071e3` buttons, `#0066cc` links, `#2997ff` on dark). Status colors (success/warning/danger) exist but appear sparingly. There is **no multi-color "expressive" palette** — that would dilute the brand. See `tokens/colors.css`.
- **Type** — the Apple **system stack**: SF Pro Display for headlines, SF Pro Text for body, with **Inter** as the cross-platform fallback (loaded from Google Fonts). Display weight 600, tight tracking (`-0.02` to `-0.03em`), generous sizes (hero up to 80–96px). Body at **17px**, line-height 1.47. See `tokens/typography.css`.
- **Spacing & layout** — 4px base grid; content maxes around **1100px** centered with 22px gutters; vertical section rhythm ~80–96px. Compositions are **centered and calm**, not asymmetric — hero text and section intros are center-aligned.
- **Backgrounds** — solid Paper/Panel/Black only. **No gradient meshes, no noise, no patterns.** Atmosphere comes from whitespace and one soft brand motif: the **presence rings** (concentric pulsing circles echoing the logo) used in the hero.
- **Corner radii** — soft and generous: cards `xl` (24px) / `2xl` (30px), inputs `md` (14px), buttons fully **pill** (980px).
- **Cards** — flat. Three styles: *default* (hairline `#e8e8ed` + soft shadow), *panel* (grey fill, no border/shadow), *inverse* (black). **No hard/offset shadows, no colored left-borders.**
- **Shadows** — soft, diffuse, low-contrast (`0 6px 22px rgba(0,0,0,.07)` etc.). A dedicated `--shadow-nav` for the floating translucent header. Depth without heaviness.
- **Borders** — 1px hairlines in `--ink-100`/`--ink-200`. Dividers, not boxes.
- **Transparency & blur** — the sticky header and modals use `backdrop-filter: blur(20px)` over translucent Paper — the signature Apple "frosted" chrome. Used only for floating chrome, never decoratively.
- **Motion** — smooth and understated. Easing `cubic-bezier(0.16,1,0.3,1)` (emphasized) and `(0.28,0.11,0.32,1)` (standard). Buttons: subtle background lighten on hover, gentle `scale(0.97)` press. Cards: 2px lift + shadow on hover. Modals: fade + rise. The hero rings pulse slowly (disabled under `prefers-reduced-motion`). No bounces, no spinners-as-decoration.
- **Hover states** — links underline; nav links darken ink-700 → ink-900; primary buttons lighten to `#0077ed`; cards lift.
- **Press states** — scale down slightly (0.97 buttons, 0.92 icon buttons). No color inversion.
- **Focus** — soft 4px accent-blue ring (`--shadow-focus`), no hard outline.
- **Imagery** — clean and product-forward. Browser/phone mockups with a single brand-tinted panel; real client photography where available (warm, bright, true-to-life — not heavily filtered, not b&w). Avoid stock-y abstract 3D.

---

## ICONOGRAPHY

- **System:** DigiPresence standardizes on **[Lucide](https://lucide.dev)** — thin, rounded, consistent line icons that sit naturally beside the SF/Inter type. Stroke weight **1.75**, 24px grid, round caps and joins.
- **In this repo:** the kits include an inline, self-contained mirror of the needed Lucide-style glyphs at `ui_kits/website/icons.jsx` (exported to `window` as `IconGlobe`, `IconShare`, `IconArrowRight`, `IconCheck`, `IconChevron`, etc.) so the kits render without a network dependency. **In production, install `lucide-react`** and use the real set — the inline icons match its style 1:1.
- **Logo mark:** the "presence signal" (a dot broadcasting concentric arcs) is the only custom-drawn glyph and is reserved for branding — never used as a UI icon.
- **No emoji. No Unicode dingbats as icons.** Status uses small colored dots (see `Badge dot`), not emoji.
- **Color:** icons inherit `currentColor` — ink-700 in body, accent-blue in interactive/feature contexts, white on dark.

---

## INDEX — what's in this system

**Root**
- `styles.css` — the single global entry point (consumers link this). `@import` manifest only.
- `base.css` — light reset + brand defaults.
- `README.md` — this file. · `SKILL.md` — Agent-Skill front matter for Claude Code.

**`tokens/`** — `colors.css` · `typography.css` · `spacing.css` · `effects.css` (radii, borders, shadows, motion).

**`fonts/`** — `fonts.css` (Inter fallback import; SF Pro is the system primary).

**`assets/`** — logos: `logo-lockup[-inverse].svg` (primary horizontal combination mark), `logo-stacked[-inverse].svg`, `logo-mark[.svg/-inverse/-accent]`, `logo-wordmark.svg`.

**`components/`** — reusable React primitives (namespace `window.DigiPresenceDesignSystem_a1c841`):
- `core/` — `Button`, `IconButton`, `Card`, `Badge`, `Tag`, `Eyebrow`
- `forms/` — `Input`, `Switch`
- `data/` — `Avatar`, `Stat`

**`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**`ui_kits/`**
- `website/` — interactive Apple-style marketing site (`index.html` + section components).
- `app/` — client dashboard (`index.html` + `shell.jsx` + `screens.jsx`).

> The compiler auto-generates `_ds_bundle.js`, `_ds_manifest.json`, and `_adherence.oxlintrc.json`. Never edit those by hand.
