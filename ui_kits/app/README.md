# App UI kit — DigiPresence client dashboard

An interactive recreation of the DigiPresence client dashboard, where a business owner tracks how their brand is showing up. Open `index.html`.

## Flow & files
- `shell.jsx` — `DPLogin` (sign-in), `DPSidebar` (nav), `DPTopbar` (page chrome).
- `screens.jsx` — `DPOverview` (greeting, stat cards, circular **presence score**, recent activity) and `DPContent` (weekly content planner with per-platform post chips).
- `index.html` — wires login → dashboard, with sidebar navigation between views.

## Interactions
Sign in → dashboard · sidebar view switching · the analytics/audience/settings tabs are intentionally left as placeholders (kit, not full product).

Composes DS primitives from `window.DigiPresenceDesignSystem_a1c841` and reuses `../website/icons.jsx`. Requires the compiled `_ds_bundle.js` at the project root.
