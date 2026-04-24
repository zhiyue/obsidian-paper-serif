# Changelog

All notable changes to Paper Serif are documented here. Format loosely follows [Keep a Changelog](https://keepachangelog.com/); dates in ISO 8601.

## [1.0.0] — 2026-04-24

Initial release.

### Foundation

- Baseline v3.2.9 by aaaaalexis — included verbatim as SECTION 1 of `theme.css` (MIT). See `LICENSE.baseline` for the original license text.

### Paper Serif additions (SECTION 2 of `theme.css`)

- **Font stack**: Noto Serif SC → Source Han Serif SC → Songti SC → STSong → 宋体 → serif, applied to body, headings, and sidebar UI surfaces.
- **Body color**: deep-navy `#061e34` on paper background `#fafaf5`.
- **Blockquotes (Bringhurst-style)**: 2.5em left/right indent, subtle `rgba(0,0,0,0.035)` tint, no left bar. Reading Mode uses `padding-inline`; Live Preview uses `border-width: 0 2.5em` on `.cm-line.HyperMD-quote` with transparent border so the background reads as one uniform tint.
- **Headings (golden-ratio)**: H1 1.7em, H2 1.3em, H3 1.15em, H4 1.05em; `inline-title` matches H1.
- **Links**: `--link-color` / `--link-external-color` overridden to `#061e34` (avoids Baseline's default purple accent leaking into text).
- **External-link arrow** hidden in Reading Mode *and* Live Preview (`.external-link { background-image: none !important }` — covers both the Reading `<a>` host and the Live Preview empty-span host).
- **Inline code**: transparent background + thin `#e8ddc0` border instead of a solid accent chip.
- **Content width**: `--line-width: 1100px` / `--line-width-wide: 1300px` (up from Baseline defaults of 700px / 50rem).
- **Tables**: `white-space: nowrap` on links and inline code to keep identifiers together; horizontal scrollbar on `.table-wrapper` visually hidden via `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` (scrolling function preserved).
- **Chinese typography**: `text-spacing-trim: space-all`, `line-break: strict`, `overflow-wrap: anywhere` applied to the markdown surface.

### Notes

- Light mode focused. Dark mode falls back to Baseline's defaults without any Paper Serif overrides.
- Tested on desktop Obsidian (macOS) only. Non-macOS desktops and mobile are untested.
- Not submitted to the Obsidian community theme browser — manual install only.
