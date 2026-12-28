# Paper Serif

An Obsidian theme for reading serious Chinese / CJK notes. Serif body, deep-navy ink, Bringhurst-style indented blockquotes, warm paper background, and readable CJK tables. Light mode focused; dark mode keeps Baseline's defaults.

## What it does

- **Noto Serif SC font stack** — CJK and Latin visually equal-height (falls back to Source Han Serif SC / Songti SC / STSong / 宋体)
- **Deep-navy body color `#061e34`** instead of pure black — less harsh for long reading
- **Paper background `#fafaf5`** — warmer than stark white, reduces glare
- **Bringhurst-style blockquotes** — 2.5em desktop (`1.1em` on phones) left/right indent + subtle `rgba(0,0,0,0.035)` tint, no left bar
- **Golden-ratio headings** — H1 1.7em / H2 1.3em / H3 1.15em / H4 1.05em (`1.5em` H1 on phones)
- **Wider desktop content area** — 1100px body line width / 1300px wide blocks on desktop & tablets (`body:not(.is-phone)`)
- **Readable CJK tables** — `min-width: 5em` (`7em` first column) + `overflow-wrap: break-word` prevents vertical 1-character columns; thin horizontal scrollbar only appears on very wide tables; subtle zebra rows & header borders
- **Refined inline code & links** — transparent inline code with thin `#e8ddc0` border; external-link `↗` arrow hidden in both Reading Mode and Live Preview

## Install

### Option 1 — BRAT (recommended for Mac & iPhone, auto-updates)

1. In Obsidian: **Settings → Community plugins → Browse**, install and enable **BRAT** (Obsidian42 - BRAT).
2. Open **Settings → BRAT → Add beta theme**, enter:
   ```text
   https://github.com/zhiyue/obsidian-paper-serif
   ```
3. Go to **Settings → Appearance → Themes** and select **Paper Serif**.
4. Recommended: turn off **Translucent window** so the paper background stays solid.

Whenever a new release is pushed to this repo, BRAT updates the theme automatically on both desktop and mobile.

### Option 2 — Manual install (`git clone`)

```bash
cd <your-vault>/.obsidian/themes
git clone https://github.com/zhiyue/obsidian-paper-serif.git "Paper Serif"
```

Or download `theme.css` and `manifest.json` from the latest [GitHub Release](https://github.com/zhiyue/obsidian-paper-serif/releases) into `<your-vault>/.obsidian/themes/Paper Serif/`.

### Recommended Fonts

- **macOS**: `brew install --cask font-noto-serif-sc`
- **iOS / iPadOS**: install static OpenType **`Noto Serif CJK SC`** (Regular / Medium / Bold) via an iOS `.mobileconfig` font profile (iOS `com.apple.font` rejects variable TTF files), then restart Obsidian.
- **Windows / Linux / Android**: install **Noto Serif SC** (or **Noto Serif CJK SC**) manually so the theme renders in a true CJK serif instead of falling back to sans-serif.

### Customization (Style Settings)

Install the **Style Settings** community plugin to customize Paper Serif visually under **Settings → Style Settings → Paper Serif** (paper background, ink color, font scale, line height, letter spacing, desktop line width, blockquote indent — EN & 中文 labels included).

## Development & Maintenance

Edit files under `src/layers/` (never edit generated `theme.css` directly):

```text
src/
├── header.css                  # Theme banner & license header
├── base/baseline.lock.json     # Pinned upstream Baseline version, URL & SHA-256
└── layers/
    ├── 01-layout.css           # --ps-* theme tokens & desktop line-width overrides
    ├── 02-table-readable.css   # CJK table layout & visual styling
    ├── 03-paper-serif.css      # Paper background, typography, blockquotes, links, code
    ├── 04-mobile.css           # iPhone narrow-screen adjustments
    └── 05-style-settings.css   # Bilingual Style Settings schema
```

Build (automatically downloads & verifies pinned Baseline into `.cache/`) and install locally into a vault:

```bash
node build.mjs
node build.mjs --install ~/kb
```

## Credits & License

Derived from **[Baseline](https://github.com/aaaaalexis/obsidian-baseline)** by **[aaaaalexis](https://github.com/aaaaalexis)** (MIT). See [`LICENSE.baseline`](LICENSE.baseline) for Baseline's license and [`LICENSE`](LICENSE) for Paper Serif additions (MIT).
