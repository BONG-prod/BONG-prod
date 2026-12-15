# BONG-prod — multi-page digital portfolio

The site is a React + Vite multi-page application published at the repository root through GitHub Pages.

## Routes

- `/` — home / digital business card.
- `/projects/` — portfolio overview.
- `/projects/icysell/` — Icysell Windows case.
- `/projects/bong-runner/` — BONG Runner case.
- `/projects/bong-prod/` — BONG-prod website case.
- `/studio/` — studio profile and principles.
- `/services/` — desktop, web and automation directions.
- `/stack/` — technologies.
- `/process/` — workflow.
- `/contact/` — contact page.
- `/game/` — playable BONG Runner, using the shared BONG-prod navigation and theme.

Every React route has its own HTML entry point. This keeps direct links, refreshes, page titles and search metadata working on GitHub Pages without relying on hash navigation or a client-side 404 redirect.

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

Vite writes all static pages to `web/dist`. The Pages workflow copies that output to the site root and copies the existing interactive game into `/game/`.

## Design system

See [DESIGN.md](./DESIGN.md) for visual tokens, typography, responsive behavior, navigation and React Bits usage.

## React Bits

The site uses source components in `src/components/reactbits/`: Aurora, BlurText, GradientText, TiltedCard, SpotlightCard, Magnet, GlareHover, LogoLoop and CountUp. The React Bits source license is retained in that directory.
