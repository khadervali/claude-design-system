---
name: digipresence-design
description: Use this skill to generate well-branded interfaces and assets for DigiPresence, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick start
- **Global styles:** link `styles.css` — it `@import`s tokens, fonts, and base. Use CSS custom properties (e.g. `var(--accent-500)`, `var(--ink-900)`, `var(--radius-pill)`) rather than hard-coded values.
- **Type:** Apple system stack (SF Pro), Inter fallback. Headlines display 600, tight tracking; body 17px.
- **Components:** mirror `components/**` — `Button`, `Card`, `Badge`, `Tag`, `Eyebrow`, `Input`, `Switch`, `Avatar`, `Stat`, `IconButton`. In production, reimplement them or lift the JSX; in HTML mocks, load `_ds_bundle.js` and read from `window.DigiPresenceDesignSystem_a1c841`.
- **Icons:** Lucide (stroke 1.75). Inline mirrors live in `ui_kits/website/icons.jsx`.
- **Whole screens:** start from `ui_kits/website/` (marketing) or `ui_kits/app/` (dashboard).

## Non-negotiables
- Refined / Apple aesthetic: huge whitespace, near-monochrome + one accent blue, soft flat surfaces, hairline dividers, pill buttons. No hard/offset shadows, no gradient meshes, no emoji, no colored left-border cards.
- Sentence case for all copy. Confident, plain-spoken voice. "We" / "you".
- Center-aligned, calm compositions. Let space do the work.
