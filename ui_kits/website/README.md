# Website UI kit — DigiPresence marketing site

An interactive, Apple-style recreation of the DigiPresence marketing website. Open `index.html`.

## Sections (each its own file, exported to `window`)
- `Header.jsx` — sticky translucent (frosted blur) nav; adds a hairline on scroll. `DPHeader`
- `Hero.jsx` — centered hero + animated **presence rings** brand motif. `DPHero`
- `Services.jsx` — three service panels + black proof/stats band. `DPServices`, `DPProof`
- `Showcase.jsx` — filterable selected-work grid with browser mockups. `DPShowcase`
- `Pricing.jsx` — three tiers with a monthly/annual `Switch`. `DPPricing`
- `Footer.jsx` — CTA band, footer, and the "Start a project" modal. `DPCTA`, `DPFooter`, `DPStartModal`
- `icons.jsx` — shared Lucide-style icon set.

## Interactions
Smooth-scroll nav · work filter · pricing monthly/annual toggle · "Start a project" modal with a success state.

Composes DS primitives (`Button`, `Card`, `Tag`, `Switch`, `Stat`, `Badge`, `Input`) from `window.DigiPresenceDesignSystem_a1c841`. Requires the compiled `_ds_bundle.js` at the project root.
