# BONG-prod 2.0 — Design specification

## 1. Creative direction

A restrained, editorial digital-studio identity: minimal layout, confident type, precise spacing and a focused violet accent. The page should feel like a polished product website, not a gallery of unrelated effects.

**Design principles**
- One clear focal point per viewport.
- Strong hierarchy before decoration.
- Motion communicates hierarchy or feedback; it never competes with content.
- Real project imagery and links take precedence over abstract placeholders.
- Desktop and mobile are deliberately composed separately.

## 2. Color system

### Dark theme (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#121212` | Main page background |
| `--bg-deep` | `#0D0D0F` | Alternating deep sections |
| `--surface` | `#19191D` | Cards and panels |
| `--surface-2` | `#202025` | Raised surfaces |
| `--surface-3` | `#26262C` | Hover / inset surface |
| `--text` | `#F5F5F7` | Primary copy |
| `--muted` | `#A1A1AA` | Supporting copy |
| `--dim` | `#72727D` | Metadata |
| `--purple` | `#5405F2` | Main brand accent and CTA |
| `--purple-light` | `#956EFF` | Hover and fine highlights |
| `--purple-soft` | `#BDA7FF` | Small accents and labels |

The saturated purple is reserved for calls to action, active states, selected words and controlled ambient glow. Large surfaces stay neutral.

### Light theme

The optional light theme uses a soft lavender-white canvas (`#F4F2FA`), white cards, charcoal typography and the same `#5405F2` primary accent. The hierarchy and component behavior remain unchanged.

## 3. Typography

- **Unbounded:** display headings, wordmark and a few high-value labels.
- **Golos Text:** paragraphs, controls, card copy and navigation.
- **DM Mono:** section indices, metadata, stack labels and technical captions.

Display type uses tight tracking and short line lengths. Paragraphs should remain comfortable to read and should not be forced into all-caps styling.

## 4. Layout and spacing

- Maximum content width: 1200 px.
- Desktop side gutters: 36 px or more.
- Mobile side gutters: 17–22 px.
- Main section spacing: 124 px desktop, 86 px mobile.
- Card radius: 16–20 px.
- Borders are subtle and low-contrast; shadows are broad and used sparingly.
- Project cards use a two-column grid on desktop and a single column on narrow screens.

## 5. Page architecture

1. **Header:** compact brand, anchor navigation, theme control and GitHub entry point. Sticky with a translucent backdrop.
2. **Hero:** a concise proposition, one primary CTA, one secondary CTA, restrained Aurora background and one TiltedCard visual.
3. **Selected projects:** four focused cases with real repository/site/game links where available. Card click opens a detail dialog.
4. **Proof points:** three count-up facts grounded in the actual project set: ten BONG Runner worlds, four featured cases, three work areas.
5. **Studio principles:** explain clarity, craft and usefulness using three Spotlight cards.
6. **Capabilities:** Desktop, Web and Automation.
7. **Technology loop:** draggable/animated React Bits LogoLoop, with hover labels and muted marks.
8. **Process:** Understand → Design → Build → Refine.
9. **Contact CTA:** one clear GitHub contact route, violet ambient light and GlareHover feedback.
10. **Footer:** concise navigation, repository link and brand signature.

## 6. React Bits component map

| Component | Placement | Purpose |
|---|---|---|
| Aurora | Hero backdrop | Subtle atmospheric movement in brand colors |
| BlurText | Hero eyebrow | Short entrance animation |
| GradientText | Hero and section headings | Controlled accent treatment |
| TiltedCard | Hero visual | Perspective and parallax for project artwork |
| SpotlightCard | Project / studio cards | Cursor-following radial light and border response |
| Magnet | Primary CTAs | Small magnetic movement around pointer |
| GlareHover | Process cards / contact CTA | Sheen on hover or focus |
| LogoLoop | Technology section | Continuous technology ticker |
| CountUp | Proof points | Animate verified numeric facts |

Do not stack multiple continuous WebGL/canvas backgrounds. Aurora is isolated to the hero; other sections use CSS surfaces and low-cost component interaction.

## 7. Interaction states

- Buttons: default, hover, active and visible keyboard focus.
- Cards: subtle pointer light and minimal image scale; no large rotations in the project grid.
- Project dialogs: close button, Escape key and backdrop click; body scrolling is locked while open.
- Navigation: anchor scroll and collapsible mobile menu.
- Theme: user preference persists in local storage.
- External links: open in a new tab with safe `rel` attributes.

## 8. Responsive behavior

- Above 1080 px: two-column hero, two-column projects, three-column capabilities and four-column process.
- 780–1080 px: tightened gutters and reduced hero type; process becomes two columns.
- 440–780 px: single-column hero and projects, stacked studio layout, mobile navigation.
- Below 440 px: buttons become full-width, process becomes single-column and display typography scales down.
- No horizontal overflow; interactive hover behaviors must not be required for content access.

## 9. Accessibility and performance

- Keep semantic headings, landmarks, descriptive button labels and visible focus.
- Respect `prefers-reduced-motion`; decorative motion must not block content.
- Use lazy loading on below-the-fold project images.
- Run Aurora only in the hero region and avoid competing animated canvases.
- Keep the existing GitHub Pages base path and the standalone `/game/` route.
- Verify the production build and the assembled Pages output before deployment.
