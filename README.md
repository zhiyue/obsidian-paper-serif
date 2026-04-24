# Paper Serif

An Obsidian theme for people reading serious Chinese / CJK notes. Serif body, deep-navy text, Bringhurst-style indented blockquotes, paper background. Light mode focused; dark mode keeps Baseline's defaults.

> **Status**: Tested on desktop Obsidian (macOS) only. Mobile is untested; non-macOS desktops should work but the recommended font (see below) must be installed manually.

_Screenshot pending — will be added after first release._

## What it does

- **Noto Serif SC font stack** — CJK and Latin visually equal-height (falls back to Source Han Serif SC / Songti SC / STSong / 宋体)
- **Deep-navy body color `#061e34`** instead of pure black — less harsh for long reading
- **Paper background `#fafaf5`** — warmer than stark white, reduces glare
- **Bringhurst-style blockquotes** — 2.5em left/right indent + subtle `rgba(0,0,0,0.035)` tint, no left bar
- **Golden-ratio headings** — H1 1.7em / H2 1.3em / H3 1.15em / H4 1.05em (φ ≈ 1.618)
- **Wider content area** — 1100px body line width (Obsidian default is 700px), 1300px for wide blocks
- **Readable tables** — links and inline code never wrap mid-identifier; horizontal scrollbar is hidden but scrolling still works
- **Refined inline code** — transparent background + thin `#e8ddc0` border instead of a yellow chip

## Not on the community theme browser

This theme is **not submitted** to the Obsidian community theme catalog. Install manually.

### Manual install

**Option 1 — git clone** (recommended, the folder name lands correctly):

```bash
cd <your-vault>/.obsidian/themes
git clone https://github.com/zhiyue/obsidian-paper-serif.git "Paper Serif"
```

**Option 2 — ZIP download**:

1. On the repo page: **Code → Download ZIP**
2. Extract into `<your-vault>/.obsidian/themes/`
3. **Rename** the extracted folder from `obsidian-paper-serif-main` (GitHub adds the `-main` / `-master` suffix) to `Paper Serif`

Then in Obsidian: **Settings → Appearance → Themes** and select Paper Serif. Also recommended: turn off **Translucent window** so the paper color stays solid.

### Fonts (important on Windows / Android / Linux)

For best CJK rendering, install **Noto Serif SC**. On macOS:

```bash
brew install --cask font-noto-serif-sc
```

Fallback chain if Noto Serif SC isn't installed:

```
Noto Serif SC → Source Han Serif SC → Songti SC → STSong → 宋体 → generic serif
```

- **macOS**: `Songti SC` ships with the OS, so the fallback stays a real serif. Install Noto Serif SC for CJK/Latin visual equal-height.
- **Windows / Android / Linux**: these systems usually don't have any serif CJK font preinstalled. Without Noto Serif SC (or Source Han Serif SC) installed manually, the browser may fall through to sans-serif and the theme will look visually very different from the intended design. **Install Noto Serif SC first.**

## Credits

Derived from **[Baseline](https://github.com/aaaaalexis/obsidian-baseline)** by **[aaaaalexis](https://github.com/aaaaalexis)** (MIT). Paper Serif keeps Baseline's Style Settings integration, component styling, and Live Preview polish, and layers on:

1. Wider content area (`--line-width: 1100px`, `--line-width-wide: 1300px`)
2. Table readability (`white-space: nowrap` on links/code, hidden scrollbar on `.table-wrapper`)
3. Paper Serif style layer — font stack, deep-navy color, indented blockquotes, golden-ratio heading sizes, external-link arrow hidden (both Reading Mode and Live Preview), inline-code restyled

See [`LICENSE.baseline`](LICENSE.baseline) for Baseline's license, [`LICENSE`](LICENSE) for Paper Serif additions (also MIT).

## License

MIT on both layers.
