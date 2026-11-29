# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Available npm scripts:

- `npm run dev` — Start the development server (Next.js in dev mode)
- `npm run build` — Build the production app
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Architecture

This is a Next.js 16 app with TypeScript and Tailwind CSS v4. The project is a 3D ecommerce hanging rack website that showcases a clothing rack from multiple angles with GSAP and Three.js interactions.

### Key directories

- `app/` — Next.js app router routes and pages
- `components/` — Reusable React components (ui, 3d, product)
- `lib/` — Utility functions and configurations
- `styles/` — Global styles and Tailwind configuration
- `public/` — Static assets

### Design approach (from frontend-design skill)

- **Color**: Warm paper/cream base (`brand-50` to `brand-100`), deep charcoal brown text (`brand-800`/`brand-900`), antique gold accent (`accent-gold` `#c9a841`), terracotta warmth (`accent-warm` `#d4884d`)
- **Typography**: Inter variable font for both display and body; scale: display 72px, H1 48px, H2 36px, body 16px/1.6
- **Layout**: Mobile-first, left-aligned copy, centered 3D canvas; desktop split hero (3D left | copy right), 3-col features, 4-col product grid
- **Principles**: One memorable motion (page-load rack assembly), no generic hover transitions, restraint in decoration, reduced motion respected

## Getting Started

```bash
# Install dependencies
npm install

# Add 3D and animation dependencies
npm install three @react-three/fiber @react-three/drei gsap @gsap/react

# Start development
npm run dev

# Open http://localhost:3000
```

## 3D & Animation Stack

- **Three.js** (`three`) — Core 3D
- **React Three Fiber** (`@react-three/fiber`) — React renderer for Three.js
- **React Three Drei** (`@react-three/drei`) — Useful helpers (OrbitControls, Html, etc.)
- **GSAP** (`gsap`) — Animation engine
- **GSAP React** (`@gsap/react`) — React integration (useGSAP)

### Key animation patterns
- Page load: single orchestrated moment (rack assembles, items hang via GSAP timeline)
- Rack rotation: continuous gentle Y-rotation on desktop, touch-drag on mobile
- Item lift: hover/press raises rack items with GSAP
- "Take off" interaction: item animates toward camera, rotates to show back, info panel opens
- Reduced motion support respected via `prefers-reduced-motion`

## Project Structure (planned)

```
app/
├── layout.tsx
├── page.tsx
├── globals.css
├── providers.tsx
└── components/
    ├── ui/
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   └── Container.tsx
    ├── three/
    │   ├── HangingRack.tsx
    │   ├── RackFrame.tsx
    │   ├── Hanger.tsx
    │   ├── ClothingItem.tsx
    │   ├── SceneControls.tsx
    │   └── InteractionLayer.tsx
    └── sections/
        ├── Hero.tsx
        ├── Features.tsx
        └── ProductGrid.tsx

lib/
├── three-utils.ts
├── gsap-utils.ts
└── constants.ts
```

See `PLAN.md` for detailed implementation phases and technical specifications.