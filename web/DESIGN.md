# BONG-prod 2.2 — Art direction & design system

## Creative direction

**Digital studio, not a template gallery.** BONG-prod should feel like a small independent product studio with a considered point of view: clear typography, a purposeful grid, real project details, and motion that responds to the content.

The visual language combines:
- Editorial hierarchy: large headlines, short metadata labels, generous negative space.
- Product UI: small interface studies and product-like panels instead of generic gradients on every card.
- Bento composition: deliberately uneven card sizes and image-to-copy ratios.
- Tactile interactions: cursor light, subtle tilt, glare, magnetic buttons and restrained reveals.
- A consistent brand accent: violet used as a signal, not as a fill for every surface.

The React Bits Pro library is used as design inspiration, not as a source of copied paid templates. Specific reference patterns include the large typographic treatment in Hero 48, the project index approach in Showcase 10, the transformation thinking in Bento 42, the six-cell interface grid in Features 20 and the compact scroll-aware navigation in Navigation 17. These are translated into original BONG-prod compositions and code.

## Brand palette

### Dark (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#121212` | Main canvas |
| `--bg-deep` | `#0D0D10` | Alternating studio sections |
| `--surface` | `#19191E` | Cards and panels |
| `--surface-2` | `#202027` | Raised surfaces |
| `--surface-3` | `#292830` | Hover and inset state |
| `--text` | `#F5F4F8` | Main text |
| `--muted` | `#AAA7B2` | Paragraph copy |
| `--dim` | `#77737F` | Captions and metadata |
| `--purple` | `#5405F2` | Main brand signal |
| `--purple-bright` | `#7E42FF` | Interactive emphasis |
| `--purple-light` | `#A985FF` | Soft glow and hover |
| `--purple-soft` | `#C9B7FF` | Labels and small type |

Violet occupies a small percentage of the canvas. Neutral surfaces, text contrast and whitespace do the structural work.

### Light

Soft lavender-white canvas (`#F3F1F8`), white card surfaces, near-black type, muted gray copy, and the same violet accent. Dark and light modes share layout and component behavior.

## Typography

- **Space Grotesk:** large headlines, page titles and project names.
- **Manrope:** body copy, navigation and interface labels.
- **DM Mono:** technical captions, indices, metadata and small uppercase labels.
- **Unbounded:** wordmark only, used sparingly.

Headline tracking is tight, body copy is relaxed, and uppercase mono labels are reserved for short metadata. No decorative labels should compete with the primary message.

## Layout

- Main content max-width: 1240 px.
- Desktop gutter: 64 px; intermediate: 48 px; mobile: 32–36 px.
- Main grid: 12 columns for the portfolio showcase.
- Card radius: 16–22 px.
- Borders: low-contrast one-pixel lines.
- Shadows: broad and soft, mostly used to separate layered product visuals.
- Sections: 76–120 px vertical rhythm depending on density.

## Page architecture and visual composition

### Home — digital business card
1. Editorial split hero with a compact identity label, oversized two-line statement and a layered studio/product visual.
2. A proof strip containing only grounded counts: 3 public cases, 10 game worlds, 3 work directions.
3. Asymmetrical portfolio showcase: one large desktop case, one game case, one horizontal website case.
4. A distinct BONG Runner feature with its actual cover art and a direct Play action.
5. A philosophy section explaining the studio's approach without pretending to be a large agency.
6. Contact banner with one obvious next step.

### Portfolio
- Bento-style 12-column grid.
- Each project has its own visual language: a desktop UI study for Icysell, the actual game cover for Runner, and a browser/window composition for the website.
- The case list is explicit and limited to documented public projects.
- Tags and technical labels remain secondary to the project name and description.

### Case studies
Every case has:
- Breadcrumb and project-specific title.
- A distinct visual artifact, rather than an interchangeable gradient card.
- Overview and role/technology facts.
- Challenge and approach chapters.
- A short list of concrete features.
- One honest note about project status and a clear next action.

No client names, performance numbers, testimonials or completion claims are invented.

### Studio / Services / Stack / Process / Contact
Each route uses its own composition while preserving the same grid, typography, navigation, surface tokens and footer. Repeated sections are not simply copied from the homepage.

### BONG Runner
The game retains its original game engine, Canvas scene and controls. The shell, logo, navigation, colors, typography and theme preference are aligned to BONG-prod so the game reads as another project in the same ecosystem.

## React Bits component map

| Component | Placement | Purpose |
|---|---|---|
| Aurora | Home hero | Low-contrast ambient backdrop |
| BlurText | Hero eyebrow | Brief entrance |
| GradientText | Selected headline words | Violet emphasis, used sparingly |
| SpotlightCard | Project and studio cards | Pointer-responsive surface |
| Magnet | Primary action | Controlled pointer movement |
| GlareHover | Contact and process actions | Tactile hover response |
| LogoLoop | Technology page | Animated but secondary technology strip |
| CountUp | Proof strip | Grounded project facts |

Motion is not required to understand or use any content. `prefers-reduced-motion` is respected.

## Interaction rules

- Navigation uses real paths, not hash-only anchors.
- Active route is visible; mobile navigation is collapsible.
- Light/dark preference is shared with BONG Runner via the same local-storage key.
- Hover response is subtle and never the only way to reveal information.
- All links, buttons and controls have visible keyboard focus.
- Decorative preview panels are clearly treated as visual studies, not as literal product screenshots.

## Responsive behavior

- Desktop: two-column hero, 12-column portfolio bento, three-column services and editorial split case layouts.
- Tablet: hero visual moves below the headline; cards reflow to one or two columns.
- Mobile: single-column project cards, stacked case chapters, compact nav and full-width primary actions.
- No horizontal overflow; controls remain usable on touch screens.

## Performance and delivery

- React/Vite multi-page build with individual HTML entries for every route.
- GitHub Pages artifact checks each page and the game before deployment.
- Real project routes load directly and survive refresh.
- Below-the-fold imagery is lazy-loaded.
- Decorative motion is limited to key surfaces; no competing full-page WebGL backgrounds.
