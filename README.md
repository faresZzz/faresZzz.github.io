# faresZzz.github.io

Personal research site of Farès Zaghouane, built with Astro as a static site for GitHub Pages
(https://fareszzz.github.io).

## What is where

- `/` research home: the three research projects, experience, learning, degrees.
- `/research/<project>/`: one page per project. It opens with the project in a few lines
  (established, still open), then tells it as one story with its figures.
- `/industry/`: a separate page for hiring managers, with its own one-page CV. The two versions do not link to each other.

## How the figures are made

Figures are SVG drawn at build time by Astro components in `src/components/fig/`, from the
projects' own data (`src/data/sld/`, with the source file and its sha256 in `SOURCES.md`) or from
numbers quoted from the project reports, named in each component's header. Figures marked
"illustration" are computed from equations, not from experiments. Animations are short loops and
stop when the reader asks for reduced motion.

Design system: `src/styles/carnet.css` (one dark page, figures drawn directly on it, Literata and IBM
Plex). The industry page is light and self-contained, with its styles inside `src/pages/industry/index.astro`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The two CV PDFs in `public/` are built from LaTeX sources kept outside the repository.
