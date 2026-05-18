# Copilot Instructions: Cyber-3D Portfolio

## Project Overview
A React + Three.js-based interactive 3D portfolio with a cyberpunk aesthetic. It features scroll-controlled morphing 3D geometries, audio synthesis effects, and modal overlays for certificates and contact information.

**Tech Stack:** React 19, TypeScript, Three.js (via @react-three/fiber), Vite, Tailwind CSS + Tailwind Vite plugin, GSAP, Web Audio API

## Architecture Patterns

### 1. Three.js Canvas with React Overlay Pattern
The app uses `@react-three/fiber` to manage 3D content in a shared Canvas, with HTML overlays via `Scroll` from `@react-three/drei`:
- **3D Content** (`SceneContent`): Morphing geometries, particles, grid background
- **HTML Overlay** (`Overlay`): Rendered as HTML on top via `<Scroll html>`
- **Global Modals** (outside Canvas): Contact/Certificate modals with `motion/react` animations

**Key insight:** Separate 3D rendering from UI state. Use `useState` for modal visibility, pass callbacks to 3D components for events (e.g., certificate selection).

### 2. Scroll-Driven State & Geometry Morphing
`useScroll()` from drei tracks scroll position (0 to 1 across 3 pages). This drives:
- **Geometry morphing** (`MorphingGeometry.tsx`): Interpolates between TorusKnot (0-0.33) → Icosahedron (0.33-0.66) → Sphere (0.66+)
- **Position/rotation changes:** Camera position, emissive glow, wireframe toggle based on scroll offset
- **Section visibility:** Certificates component visibility tied to `exploded` state derived from scroll

See `useFrame` loop in `MorphingGeometry.tsx` for the morph logic. Uses `damp()` from `maath/easing` for smooth interpolation instead of linear changes.

### 3. Singleton Audio Manager Pattern
`audioManager` (in `utils/audio.ts`) is a singleton managing Web Audio API context:
- Synthesizes sounds procedurally (no audio files)
- Methods: `init()`, `playHover()`, `playClick()`, `toggleMute()`
- Always call `audioManager.init()` on first user interaction (needed for audio context initialization)
- Used in event handlers: `onMouseEnter={() => audioManager.playHover()}`, `onClick={() => audioManager.playClick()}`

**Pattern:** Import and call directly; no hooks needed. Example:
```tsx
import { audioManager } from './utils/audio';
audioManager.playClick();
```

### 4. Animation Library Stack
- **`motion/react`** (Framer Motion v12): Declarative animations for modals, buttons; use `AnimatePresence` for exit animations
- **`gsap`** (v3.14): Used in audio effects but available for timeline-heavy animations if needed
- **`maath/easing`**: Smooth damping (`damp`, `damp3`) in `useFrame` loops—prefer this over manual lerp for organic motion

## Development Workflows

### Build & Run
```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server (port 3000, host 0.0.0.0)
npm run build        # Build to dist/
npm run preview      # Preview production build locally
npm run lint         # TypeScript type-checking only (no eslint)
npm run clean        # Remove dist/ folder
```

### Environment Setup
- Requires `GEMINI_API_KEY` in `.env.local` (used in vite.config.ts via `process.env.GEMINI_API_KEY`)
- Note: AI Studio disables HMR via `DISABLE_HMR` env var; file watching is also disabled during agent edits

### TypeScript Config Notes
- `target: "ES2022"`, `module: "ESNext"`, `jsx: "react-jsx"`
- Path alias: `@/*` points to workspace root
- `noEmit: true` — TypeScript only for type-checking; Vite handles transpilation

## Component Structure & Naming Conventions

### File Layout
- **Components** live in `src/components/`; one component per file, named PascalCase (e.g., `MorphingGeometry.tsx`)
- **Utilities** in `src/utils/`; named camelCase (e.g., `audio.ts`)
- **Styles** via Tailwind (inline className) or `src/index.css` for global resets

### Component Export Pattern
Export named components; App imports as named imports:
```tsx
// Components/Scene.tsx
export const SceneContent = ({ onCertSelect }) => { ... };

// App.tsx
import { SceneContent } from './components/Scene';
```

### Props Pattern for 3D Components
3D components receive state-setter callbacks from `App.tsx`:
- `MorphingGeometry`: `onExplode: (bool) => void` (sets visibility of certificates)
- `Certificates`: `visible: boolean`, `onSelect: (cert) => void` (updates modal state)
- `Overlay`: Modal state + setters for `isCVOpen`, `isContactOpen`, etc.

## Styling & Visual Language

### Cyber Aesthetic Conventions
- Primary color: **Cyan** (`#00ffff`, `cyan-500` in Tailwind)
- Accent: **Purple** (for gradients), **Hot Pink** (`#ff0088`)
- Background: **Deep black** (`#050505`, `#0a0a0a`, `#111`)
- Borders: Cyan with low opacity: `border-cyan-500/30`, `border-cyan-400/50`
- Glow effects: `shadow-[0_0_50px_rgba(6,182,212,0.15)]` (cyan neon shadow)

### Common Patterns
- **Pulsing indicators:** `animate-pulse` on status dots
- **Backdrop blur:** `backdrop-blur-xl` on modals
- **Text decoration:** Monospace font for terminal/code: `font-mono`, `tracking-widest` for letter-spacing
- **Hover states:** `group` wrapper with `group-hover:` utilities for coordinated changes

Example:
```tsx
<button className="group hover:bg-cyan-500/20 transition-all">
  <Icon className="group-hover:scale-110 transition-transform" />
  TEXT
</button>
```

## Critical Cross-Component Communication

1. **Scroll State → Geometry:** `useScroll()` in `MorphingGeometry` reads scroll position directly
2. **Geometry State → Overlay:** `exploded` state in `SceneContent` controls `Certificates` visibility
3. **User Interaction → Modal:** Overlay buttons set `isCVOpen`, `isContactOpen`, `selectedCert` in App state
4. **Modal Dismissal:** Click handler calls state-setter + `audioManager.playClick()` to provide feedback

## Common Gotchas & Tips

- **Canvas Camera:** Default `camera={{ position: [0, 0, 10], fov: 35 }}` in App; adjust Z position if 3D objects appear cropped
- **Performance:** `dpr={[1, 1.5]}` limits pixel ratio for performance on high-DPI screens
- **React Root Persistence:** `main.tsx` checks for existing root (`window._reactRoot`) to prevent duplicate createRoot calls—do not bypass this
- **Event Bubbling in Modals:** Use `onClick={(e) => e.stopPropagation()}` on modal content to prevent closing on internal clicks
- **Audio Context Resume:** Must call `audioManager.resume()` after user interaction in Safari
- **Geometry Memory:** Reusing `useMemo` geometries (`torusGeo`, `icoGeo`, `sphereGeo`) avoids recreating on render

## When Adding New Features

1. **3D Elements:** Add to `SceneContent` group, use `useScroll()` if tied to scroll position, fire state callbacks upward
2. **Modals:** Use `motion/react` with `AnimatePresence`, ensure `onClick` has `audioManager.playClick()`, place outside Canvas
3. **Animations:** Prefer `damp()` in `useFrame` for 3D; `motion/react` for UI overlays
4. **Audio Feedback:** Call `audioManager.playClick()` on interactions for consistency
