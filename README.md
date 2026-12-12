# Curbox — Documentation

The documentation site for [Curbox](https://github.com/nethical6/curbox), a free and open-source (FOSS) Android app for reducing screentime and building healthier digital habits.

Built with **Astro + Starlight** and **MDX**. The look follows the Curbox app and curbox.app: a black page, warm off-white text, one mint accent and dot patterns. All pages are written in ASD-STE100 Simplified Technical English, so that every reader can follow them.

This is the documentation subsite only. It is published to **GitHub Pages** and served at **[curbox.app/docs](https://curbox.app/docs)**. The marketing landing page lives in the main site repo (`curbox-app.github.io`, which holds the `curbox.app` custom domain); this repo is a separate project repo named `docs`, which GitHub Pages automatically serves under the `/docs` path.

---

## 🌿 Tech Stack

| Tool | Purpose |
|------|---------|
| [Astro](https://astro.build) | Framework — zero-JS-by-default |
| [Starlight](https://starlight.astro.build) | Documentation theme & sidebar |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling |
| [MDX](https://mdxjs.com) | Markdown + JSX for docs |
| [Pagefind](https://pagefind.app) | Static, offline-first search |
| [GitHub Pages](https://pages.github.com) | Deployment (via `.github/workflows/deploy.yml`) |

---

## 📁 Directory Structure

```
docs/
├── public/
│   └── favicon.svg             # The Curbox mark on mint
├── src/
│   ├── assets/
│   │   ├── curbox-logo-*.svg   # The Curbox mark for the header
│   │   └── screens/            # App screenshots (PNG, 720 px wide)
│   ├── components/
│   │   ├── Screen.astro        # Phone frame with numbered labels
│   │   ├── Flow.astro          # Screens in a row
│   │   ├── Where.astro         # The taps to a feature
│   │   └── overrides/          # Starlight PageTitle and SiteTitle
│   ├── content/
│   │   ├── config.ts           # Content collection schema (docs only)
│   │   └── docs/               # Starlight content (MDX)
│   │       ├── getting-started/
│   │       ├── reducers/
│   │       ├── unlock-challenges/
│   │       ├── focus/
│   │       ├── usage/
│   │       ├── settings/
│   │       └── help/
│   ├── pages/
│   │   └── index.astro         # The home page
│   ├── styles/
│   │   └── custom.css          # The theme
│   └── utils/
│       └── base-url.ts
├── astro.config.mjs            # `base: '/docs'`, sidebar, SEO/JSON-LD
├── DOCS_WRITING_GUIDE.md       # How to write a page
├── tailwind.config.cjs
└── tsconfig.json
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321/docs/)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🚢 Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

The `/docs` path comes from the `base: '/docs'` setting in `astro.config.mjs` combined with this repo being named `docs`. **Do not add a `CNAME` file to this repo** — the `curbox.app` custom domain belongs to the main `curbox-app.github.io` repo. Adding one here would attempt to claim the apex domain and break routing.

---

## 🎨 Design System

The docs use the same look as the Curbox app and [curbox.app](https://curbox.app). All values are in `src/styles/custom.css`.

**Palette**

| Token | Dark (main) | Light |
| --- | --- | --- |
| Page | `#000000` | `#F5F5F3` |
| Text | `#F5F5F3` | `#0D100F` |
| Muted text | `#8A8A87` | `#5F6461` |
| Accent (mint) | `#86D7C4` | `#11705F` |
| Raised surface | `#121615` | `#ECEDE8` |
| Hairline | `rgba(245,245,243,.11)` | `rgba(13,16,15,.1)` |

**Typography**
- Titles: Bricolage Grotesque, 700 and 800, tight letter spacing
- Body: Inter, 17 px, line height 1.7
- Code: Space Mono

**Patterns**
- Dots, like the dot art in the app: the home page year grid, dotted step lines, the mint dot on the current sidebar item.
- Screenshots in a phone frame, with numbered mint labels (`<Screen>`).
- Sentence case everywhere. No all-caps labels.

---

## 🤝 Contributing

See [CONTRIBUTING](https://github.com/nethical6/curbox/blob/main/CONTRIBUTING.md) for the main app, or open an issue in this repo to improve the documentation. Writing conventions are documented in [`DOCS_WRITING_GUIDE.md`](./DOCS_WRITING_GUIDE.md).

## 📄 License

GPL-3.0 — see [LICENSE](./LICENSE).
