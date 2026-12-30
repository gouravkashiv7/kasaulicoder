# KasauliCoder Brand Outline

This document outlines the core brand identity, color palette, typography, and design system used across the KasauliCoder platform.

## 1. Brand Concept & Theme

- **Name**: KasauliCoder
- **What we are**: A software company for founders and small businesses. We design, build and support products, automations and websites.
- **Headline**: Software built around the people who use it
- **Voice**: Plain English, specific and honest. Say what something does, what it costs and what can wait. No jargon, invented numbers or promises about rankings or revenue.
- **Visual Design**: Warm and light by default, with strong headings, generous spacing and soft glass panels. Visitors can switch to two dark themes.

## 2. Color Palette

Colors are CSS variables in `app/globals.css`, which is the source of truth. In code, use the names (`bg-background`, `text-primary`), not the hex values, so every theme works.

| Role | Light (default) `theme-light` | Brand `theme-brand` | Dark violet `theme-dark-violet` |
| --- | --- | --- | --- |
| `background` | `#fffbf5` warm off-white | `#0a1214` | `#110b22` |
| `foreground` (text) | `#1c1917` | `#e8f4f5` | `#eee8f7` |
| `primary` (buttons, links, icons) | `#92400e` amber | `#06d6e0` cyan | `#b06cf7` violet |
| `primary-content` (text on primary) | `#fffbeb` | `#0a1214` | `#ffffff` |
| `secondary` (gradients, accents) | `#0f766e` teal | `#6366f1` indigo | `#f472b6` pink |
| `card` | `rgba(255, 251, 245, 0.85)` | `rgba(20, 35, 38, 0.6)` | `rgba(35, 22, 60, 0.65)` |
| `glass` | `rgba(255, 251, 245, 0.75)` | `rgba(10, 18, 20, 0.75)` | `rgba(17, 11, 34, 0.72)` |
| `glass-border` | `rgba(217, 119, 6, 0.25)` | `rgba(6, 214, 224, 0.18)` | `rgba(176, 108, 247, 0.22)` |

- **Muted text**: the `foreground` color at lower opacity, such as `text-foreground/75` for paragraphs.
- Check every new screen in all three themes.

---

## 3. Typography

- **Display & Headings**: **Outfit** (`var(--font-outfit)`)
  - _Characteristics_: Modern, geometric, and premium. Used heavily weighted (`font-black`, `font-bold`) for high impact.
- **Body & Sans-Serif Default**: **Plus Jakarta Sans** (`var(--font-plus-jakarta)`)
  - _Characteristics_: Professional, clean, and highly legible across all devices.
- **Monospace**: **JetBrains Mono** (`var(--font-jetbrains-mono)`)
  - _Characteristics_: Optimized for code legibility. Stylistically fits the "cyber" theme perfectly.

---

## 4. UI Design System & Utilities

### Glassmorphism

Used for panels and cards over a background:

- **Utilities**: `glass-morphism`, `glass-panel` and `glass-card`, with a blur of 8px to 12px.
- **Borders**: thin and semi-transparent, using `glass-border` or `border-foreground/10`.

### Glows

Use sparingly, for one important element at a time:

- **Utilities**: `neon-glow` (primary) and `neon-glow-secondary`.

### Gradients

- **Text**: `primary` to `secondary`, on a few words of a main heading.
- **Backgrounds**: `hero-gradient` and `bg-glow-radial`, which follow the theme.

### Interactions & Animation

- **Hover States**: Cards moving slightly upward (`hover:-translate-y-1` or `hover:y-[-5px]`), buttons scaling up slightly (`hover:scale-105`), border colors transitioning to a brighter primary.
- **Keyframes**: Slow pulsing (`animate-pulse-slow`) and gradient fluid flows (`animate-gradient`).

### Shapes & Radii

- **Rounding**: Standard UI elements use `rounded-lg` (0.5rem) to `rounded-xl` (0.75rem). Larger containers use `rounded-2xl` or `rounded-3xl`.

### Iconography

- **Material Symbols Outlined**: Clean, legible outline icons (e.g., `terminal`, `rocket_launch`, `schema`) used alongside the primary accent color.
