# BONG-prod — Independent Digital Studio

React + Vite website for the BONG-prod portfolio.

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

Vite builds into `web/dist`. GitHub Actions publishes the React site at the repository root and keeps the standalone BONG Runner at `/BONG-prod/game/`.

## Design system

See [DESIGN.md](./DESIGN.md) for the visual direction, layout, design tokens, responsive behavior and motion rules.

## React Bits

The site uses React Bits source components in `src/components/reactbits/`:

- Aurora — the atmospheric hero background.
- BlurText — entrance animation for the studio eyebrow.
- GradientText — restrained violet accents.
- TiltedCard — interactive hero artwork.
- SpotlightCard — project and studio cards.
- Magnet — primary buttons.
- GlareHover — process cards and contact CTA.
- LogoLoop — technology ticker.
- CountUp — verified project/game statistics.

React Bits source license is retained in `src/components/reactbits/REACT-BITS-LICENSE.md`. The project adds the `motion` package for BlurText and CountUp.
