# Caffeine Half-Life

A calm, offline-first caffeine tracker and decay curve visualizer for iPhone, iPad, Android phones and tablets, and desktop browsers. Quickly log coffee, tea, soda, or energy drinks to see your live residual caffeine (mg) using a 5-hour half-life model and your estimated safe sleep time.

- Live site (pending first GitHub Pages publish): `https://peterkuo.github.io/caffeine-half/`
- Public directory: `https://peterkuo.github.io/webApps/`

## Features

- **1-tap quick add**: Log Americano, Latte, Espresso, Cold Brew, Tea, Matcha, Cola, Energy Drink, or add a custom drink with custom `mg`, day (`Today` / `Yesterday`), and time.
- **Live half-life curve**: Interactive SVG chart plots past intake, current residual mg, threshold sleep zone, and estimated safe sleep crossing point. Hover or drag along the curve to inspect any timestamp.
- **Safe sleep & daily meter**: Tracks total daily intake against a reference limit (default 400 mg) and shows countdown until residual caffeine drops below your sleep threshold (default 50 mg).
- **Adjustable preferences**: Customize half-life (3.0–10.0 h, quick presets for Fast 3.5h / Average 5h / Slow 7h), sleep threshold (20–150 mg), and daily reference limit (100–600 mg) inside **?**.
- **Out-of-the-box sample day**: First launch includes 3 realistic sample drinks relative to your current clock so you can explore the curve immediately; clear them anytime with one tap and 5-second Undo.
- **JSON backup & restore**: Export all entries and preferences as a local JSON file and restore anytime.
- **Educational note**: Estimates use first-order kinetics `C(t) = dose × 0.5^((t − t₀) / half-life)`. For educational reference only — not medical advice.

## Privacy and page views

All caffeine entries and settings stay strictly in your browser (`localStorage`). Zero accounts, zero backend uploads, zero ads.

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/caffeine-half/` with a fixed title and random cache buster. URL parameters, fragments, entries, and preferences are never sent. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and offline use

Browser tabs check for a new release when opened or reloaded. An installed home-screen app keeps a separate copy and updates only when you choose **? → Check for updates and install**.

With the page focused, press `Ctrl+S`, `⌘S`, or click **? → Download offline HTML** to save a self-contained single HTML file that never updates itself.

For **iPhone / iPad**, open in Safari and tap **Share → Add to Home Screen → Add**. For **Android**, open Chrome’s menu and choose **Install** or **Add to Home screen**.

## Languages

Beta (`v001 · Beta`) ships full **English** and **Traditional Chinese (`zh-TW`)** product UI. Help chrome, version history, and install guides include all 18 languages, and public directory names cover all 18 locales.

## Development

Requires Node.js 22.15+ or 24+ and Git. Run from the project root.

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Open [the local preview](http://127.0.0.1:4173/).

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
