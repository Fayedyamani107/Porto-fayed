---
name: Syntactic Portfolio System
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#89ceff'
  on-secondary: '#00344d'
  secondary-container: '#00a2e6'
  on-secondary-container: '#00344e'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  code-snippet:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap: 120px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
---

## Brand & Style

This design system is engineered to project the persona of a high-end Fullstack Engineer: precise, innovative, and systematically organized. The aesthetic draws heavily from **Modern SaaS** and **Developer Tool** environments, prioritizing clarity and technical sophistication.

The style utilizes a **Dark-Mode-First** approach, combining **Minimalism** with subtle **Glassmorphism**. High-contrast accents are used sparingly to guide the eye toward key accomplishments and calls to action. The interface should feel like a premium IDE—functional, dense with information but never cluttered, and inherently reliable.

## Colors

The palette is built on a foundation of deep, layered neutrals to provide a sophisticated backdrop for code snippets and project visuals.

- **Primary (Electric Indigo):** Used for primary actions, active states, and high-impact highlights. It represents the "energy" of the code.
- **Secondary (Cyber Blue):** Used for secondary accents, links, and categorical distinction in skills or tags.
- **Neutral/Surface:** A range of slates and charcoals. The background is a near-black navy to reduce eye strain, while surfaces use slightly lighter values to create a sense of depth.
- **Glass Effects:** Semi-transparent overlays use a 40% opacity version of the surface color with a 12px background blur to maintain legibility.

## Typography

The typography strategy balances technical precision with high readability.

- **Headlines:** Use **Geist** for its geometric, monolinear quality that feels modern and engineered. Large display headings should use tighter letter spacing for a "designed" feel.
- **Body:** **Inter** is utilized for all long-form text. Its high x-height and neutral tone ensure that technical descriptions remain accessible to recruiters and hiring managers.
- **Labels & Code:** **JetBrains Mono** is reserved for metadata, skills tags, and code snippets. This reinforces the developer identity and provides clear visual distinction for "technical" data points.

## Layout & Spacing

The layout follows a **Fluid Grid** system with generous vertical breathing room to prevent information density from becoming overwhelming.

- **The Grid:** A 12-column desktop grid with a 1200px max-width container. Projects usually span 4 or 6 columns depending on hierarchy.
- **Rhythm:** Use an 8px base unit. Section spacing is intentionally large (120px+) to allow the user to focus on one project or experience block at a time.
- **Responsibility:** On mobile, margins tighten to 20px, and grid columns collapse to a single-column stack. Typography scales down specifically for the `headline-lg` level to maintain balance.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layering** and **Glassmorphism** rather than traditional heavy shadows.

- **Level 0 (Background):** Deepest navy/charcoal (#020617).
- **Level 1 (Cards/Sections):** Subtle slate tint (#0F172A) with a 1px border of 10% white to define the edge.
- **Level 2 (Hover/Active):** Glass effect. Use a background blur (12px) and a slightly more prominent border (20% white) to make elements appear as if they are floating closer to the user.
- **Shadows:** If used, they should be extremely diffused (30px-60px blur) and tinted with the primary Indigo color at 5-10% opacity to create a "glow" effect rather than a "drop" shadow.

## Shapes

The shape language is "Softly Technical." We avoid the aggressive sharp corners of older enterprise software while also avoiding the overly bubbly look of consumer social apps.

- **Main Elements:** Containers, project cards, and input fields use a **0.5rem (8px)** corner radius.
- **Large Components:** Sections or large hero containers use **1.5rem (24px)** for a more modern, architectural feel.
- **Interactive Elements:** Buttons and skill tags use a full **Pill** shape to differentiate them from structural content containers.

## Components

### Project Cards
Cards should have a dark background with a subtle "inner glow" border. Imagery should be slightly desaturated, returning to full color only on hover. Project titles use `headline-sm` with the primary accent color used for link icons.

### Skill Tags (Pills)
Small, non-interactive pills using `label-sm` typography. They should have a dark background and a border matching the primary or secondary color at low opacity.

### Experience Timeline
A vertical line (2px width) in a muted neutral color. Active or current roles are marked with a glowing primary-colored dot. Each entry contains a `label-sm` for dates and a `headline-sm` for the job title.

### Buttons
- **Primary:** Solid Electric Indigo with white text. High contrast.
- **Secondary:** Transparent background with an Indigo border (Ghost style). 
- **Ghost:** No border or background; text turns Indigo on hover.

### Input Fields
Darker than the surface color, with a 1px border that illuminates (primary color) when focused. Use `code-snippet` font for placeholders to maintain the developer vibe.

### Terminal/Code Block
A custom component for displaying code snippets. It should have a header bar with three decorative dots (mimicking macOS window controls) and use syntax highlighting that aligns with the design system's accent colors.