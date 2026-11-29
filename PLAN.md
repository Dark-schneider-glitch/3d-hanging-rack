# 3D Hanging Rack Ecommerce Website - Implementation Plan

## Project Overview
A distinctive 3D ecommerce website showcasing a hanging clothing rack. Users can interact with the rack (rotate, take items off, view from different angles). Built with Next.js 16, TypeScript, Tailwind CSS v4, Three.js, and GSAP.

## Design Direction (from frontend-design skill)

### Color Palette
- **Base**: Warm paper/cream tones (`brand-50` to `brand-100`)
- **Text**: Deep charcoal brown (`brand-800`/`brand-900`)
- **Accent**: Antique gold (`accent-gold` `#c9a841`) - for CTAs, highlights
- **Warm accent**: Terracotta warmth (`accent-warm` `#d4884d`) - hover states

### Typography
- **Single family**: Inter (variable weight) for both display and body
- **Scale**: 
  - Display: 4.5rem/1 (72px) — hero headline
  - H1: 3rem/1.1 (48px)
  - H2: 2.25rem/1.2 (36px)
  - Body: 1rem/1.6 (16px)
  - Small: 0.875rem/1.5 (14px)

### Layout Concept
```
MOBILE (≤640px)          DESKTOP (≥1024px)
┌─────────────────┐      ┌───────────────────────────┐
│  Hero: 3D Rack  │      │  Hero: Split — 3D Rack    │
│  (full width)   │      │  left | Copy right        │
├─────────────────┤      ├───────────────────────────┤
│  Features       │      │  Features (3-col grid)    │
│  (stack)        │      │                           │
├─────────────────┤      ├───────────────────────────┤
│  Product Cards  │      │  Product Grid (4-col)     │
│  (carousel)     │      │                           │
└─────────────────┘      └───────────────────────────┘
```

### Principles
- **One memorable motion**: Page-load orchestrated reveal (rack assembles, items hang)
- **No generic hover transitions** — only meaningful interactions
- **Left-aligned** copy, centered 3D canvas
- **Restraint**: Cream background, deep text, gold accent used sparingly
- **Mobile**: Touch drag to rotate rack, tap item to "take off"

## Technical Architecture

### Dependencies to Add
```json
{
  "three": "^0.165.0",
  "@react-three/fiber": "^8.16.0",
  "@react-three/drei": "^9.106.0",
  "gsap": "^3.12.5",
  "@gsap/react": "^2.1.1"
}
```

### Component Structure
```
app/
├── layout.tsx          # Root layout, fonts, providers
├── page.tsx            # Home page - hero + features + products
├── globals.css         # Tailwind + custom styles
├── providers.tsx       # Client providers (GSAP, R3F)
└── components/
    ├── ui/
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   └── Container.tsx
    ├── three/
    │   ├── HangingRack.tsx      # Main 3D scene
    │   ├── RackFrame.tsx        # Rack structure
    │   ├── Hanger.tsx           # Individual hanger
    │   ├── ClothingItem.tsx     # Shirt/dress/pants
    │   ├── SceneControls.tsx    # OrbitControls wrapper
    │   └── InteractionLayer.tsx # Raycaster for clicks
    └── sections/
        ├── Hero.tsx
        ├── Features.tsx
        └── ProductGrid.tsx

lib/
├── three-utils.ts      # Geometry, materials helpers
├── gsap-utils.ts       # Animation helpers
└── constants.ts        # Product data, config
```

## Implementation Phases

### Phase 1: Foundation (30 min)
- [ ] Install 3D/animation dependencies
- [ ] Configure Tailwind v4 with custom theme
- [ ] Set up fonts (Inter variable)
- [ ] Create providers (GSAP, R3F canvas)
- [ ] Base layout and global styles

### Phase 2: 3D Hanging Rack (60 min)
- [ ] Build rack frame geometry (wood/metal)
- [ ] Create hanger components with physics-like swing
- [ ] Model clothing items (shirt, dress, jacket, pants, ladies undergarments, artficial      jwellary)
- [ ] Implement continuous auto-rotation (desktop)
- [ ] Add touch-drag rotation (mobile)
- [ ] Raycaster for item selection
- [ ] "Take off" animation with GSAP

### Phase 3: Hero & Page Layout (30 min)
- [ ] Hero section with split layout (desktop)
- [ ] Page-load orchestrated reveal animation
- [ ] Responsive typography and spacing
- [ ] Reduced motion support

### Phase 4: Features & Products (30 min)
- [ ] Features section (3 columns desktop)
- [ ] Product grid with hover lift
- [ ] Mobile carousel for products
- [ ] "Add to bag" interaction

### Phase 5: Polish & Performance (15 min)
- [ ] Optimize Three.js (instanced meshes, LOD)
- [ ] Lazy-load 3D scene
- [ ] Accessibility (ARIA, focus states)
- [ ] Test mobile/desktop

## Key Interactions

### Desktop
1. **Auto-rotate**: Gentle continuous Y-axis rotation
2. **Hover item**: Item lifts slightly, subtle glow
3. **Click item**: "Take off" - item animates toward camera, rotates to show back, info panel opens
4. **Scroll**: Parallax on rack position

### Mobile
1. **Touch drag**: Rotate rack horizontally
2. **Tap item**: Same "take off" flow
3. **Swipe**: Navigate product carousel

## Performance Targets
- First Contentful Paint < 1.5s
- 3D scene interactive < 3s
- 60fps animations
- Lighthouse Performance > 90

## Accessibility
- `prefers-reduced-motion` disables auto-rotate, reduces GSAP
- Keyboard navigable (focus on canvas, arrow keys rotate)
- Semantic HTML, alt text for 3D content description
- Color contrast AA minimum