# Nghi's portfolio

Built with [Astro](https://astro.build). Plain HTML + CSS, a little JS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321

## Build

```bash
npm run build
```

The finished site goes into `dist/`.

## Where things live

- `src/pages/index.astro` – homepage
- `src/components/` – header, project card, tag
- `src/data/projects.ts` – project card content (titles, tags, descriptions, videos)
- `src/styles/tokens.css` – design tokens from Figma
- `public/media/` – compressed card videos (MP4, under 3 MB each)
