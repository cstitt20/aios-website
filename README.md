# AIOS — Company Website

Marketing site for **AIOS**, an AI-native operating system for the physical world.
Static HTML/CSS/JS, no build step, no dependencies.

**Live:** https://cstitt20.github.io/aios-website/

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — problem/solution, six-layer architecture, markets, defense, business model |
| `product.html` | Product — what ships, how it works, layer deep-dive, comparison matrix, licensing |
| `development.html` | Development — technology stack, phase-by-phase roadmap, Op Checks, platform swaps |
| `404.html` | Not-found page (served by GitHub Pages) |

## Structure

```
.
├── index.html
├── product.html
├── development.html
├── 404.html
└── assets/
    ├── site.css      # design system: tokens, nav, buttons, section primitives, footer
    ├── site.js       # nav height measurement + mobile menu
    └── favicon.svg
```

Anything used by more than one page lives in `assets/site.css`. Page-specific
layout stays in that page's own `<style>` block. If you find yourself copying a
rule into a second page, move it to `site.css` instead.

## Design system

Defined once as custom properties in `assets/site.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--black` | `#020408` | Page background |
| `--navy` | `#071020` | Raised panels (terminal, layer deep-dive) |
| `--blue` | `#1A6FFF` | Primary accent — trust blue |
| `--violet` | `#7B2FFF` | Secondary — Arbiter / defense |
| `--green` | `#00FF94` | Success / complete states |
| `--red` | `#FF5050` | Failure / "today's approach" |
| `--text` | `#F0F4FF` | Body text |
| `--muted` | `#8892AA` | Secondary text |
| `--card` | `#0A1628` | Card background |
| `--card2` | `#0D1E3A` | Raised card background |
| `--border` | `rgba(26,111,255,0.18)` | Hairlines |

Type: **Space Grotesk** for headlines, **Inter** for body, **JetBrains Mono**
for code, data and eyebrows. Loaded from Google Fonts.

Navigation is the same four items on every page:
`Logo → Architecture · Product · Development · Contact` (Contact is the
`nav-cta` outline button). Below 900px it collapses into a hamburger menu.

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying

Pushing to `main` publishes automatically via GitHub Pages. There is no build
step — the repo root is served as-is.

## Notes

- No JavaScript framework, no bundler, no `node_modules`. Everything is hand-written.
- The hero animation on `index.html` scales to the device pixel ratio and stops
  entirely when the visitor has `prefers-reduced-motion: reduce` set.
- Contact links point to `chris@chris.vet`.
