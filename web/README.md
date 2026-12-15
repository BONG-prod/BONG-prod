# BONG-prod — Independent Digital Studio

React + Vite multi-page portfolio for BONG-prod.

## Pages

- `/` — digital business card and introduction.
- `/projects/` — editorial portfolio / project showcase.
- `/projects/icysell/` — Icysell Windows case study.
- `/projects/bong-runner/` — BONG Runner case study.
- `/projects/bong-prod/` — BONG-prod website case study.
- `/studio/` — studio principles and approach.
- `/services/` — desktop software, web experiences and automation.
- `/stack/` — technologies and tools.
- `/process/` — how projects move from idea to delivery.
- `/contact/` — contact and project discussion.
- `/game/` — playable BONG Runner, visually integrated with the main site.

Every route has its own HTML entry point. Direct navigation, refreshes, titles and page metadata work on GitHub Pages without hash-only navigation.

## Local development

```bash
cd web
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Vite writes static pages to `web/dist`. GitHub Actions combines that output with the BONG Runner game and publishes the result to GitHub Pages.

## Design system

See [DESIGN.md](./DESIGN.md) for the full art direction, design tokens, component map, layout rules, and responsive behavior.

## React Bits

The site uses React Bits source components from `src/components/reactbits/`: Aurora, BlurText, GradientText, SpotlightCard, Magnet, GlareHover, LogoLoop and CountUp. The library is used selectively; content and navigation remain readable without motion. The original React Bits source license is retained in the component directory.

## Portfolio integrity

The showcase presents three concrete projects: Icysell Windows, BONG Runner and the BONG-prod website. Broader capabilities remain on the services page until there are additional public case studies to document.
