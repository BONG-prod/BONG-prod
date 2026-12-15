# BONG-prod 2.1 — Design and information architecture

## Creative direction
A restrained digital studio identity: graphite surfaces, confident typography, a focused violet accent and useful motion. The homepage is a real business card; project detail is kept on the portfolio and case pages instead of being compressed into one long landing page.

## Color
Dark theme: background `#121212`, deep `#0D0D0F`, surfaces `#19191D` / `#202025`, text `#F5F5F7`, muted `#A1A1AA`, purple `#5405F2`, light violet `#956EFF`, soft violet `#BDA7FF`.
Light theme: soft lavender-white `#F4F2FA`, white surfaces, charcoal text and the same violet brand accent.

## Typography and layout
- Unbounded for display headings and the wordmark.
- Golos Text for navigation, controls and paragraph text.
- DM Mono for technical labels and metadata.
- Content max-width 1200 px; responsive gutters; 16–23 px card radii.
- Dark and light themes share the same tokens and information hierarchy.

## Page architecture
- `/`: concise introduction, selected projects, game feature and studio summary. This is the main digital business card.
- `/projects/`: expanded portfolio with concrete, linked projects.
- `/projects/icysell/`, `/projects/bong-runner/`, `/projects/bong-prod/`: individual case studies with overview, challenge, approach, key points, role, stack and next action.
- `/studio/`: identity, principles and working approach.
- `/services/`: desktop, web and automation directions, with examples of deliverables.
- `/stack/`: technology overview grouped by purpose.
- `/process/`: four steps from understanding the task to release.
- `/contact/`: a dedicated contact route.
- `/game/`: the actual playable BONG Runner. It retains its game engine and controls but shares the BONG-prod logo, navigation, purple accent and theme preference.

Routes are emitted as separate HTML entry points by Vite so direct loading and refresh work on GitHub Pages. Internal navigation uses real paths, not hashes.

## React Bits component map
| Component | Placement | Purpose |
|---|---|---|
| Aurora | Homepage hero | Subtle atmospheric depth |
| BlurText | Homepage eyebrow | Short intro |
| GradientText | Key headings | Restrained violet accent |
| TiltedCard | Homepage visual | Controlled perspective |
| SpotlightCard | Portfolio and studio cards | Cursor response |
| Magnet | Primary CTAs | Small pointer movement |
| GlareHover | Process and contact cards | Surface feedback |
| LogoLoop | Stack page | Technology ticker |
| CountUp | Homepage proof points | Verified project/game facts |

## Interaction and accessibility
- Sticky shared navigation, visible active route and mobile menu.
- Shared light/dark preference between the React site and the game.
- Native links for page navigation; each page works on direct visit and refresh.
- Visible keyboard focus, semantic headings and reduced-motion support.
- No fabricated case studies: the portfolio features Icysell Windows, BONG Runner and the BONG-prod website. Broader capabilities remain in the services section until there are concrete public examples to present.
