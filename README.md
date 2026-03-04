# Dikshant Neupane — Immersive 3D Portfolio

A navigable Three.js universe where six procedurally textured planets represent portfolio sections. Built with **React 18**, **@react-three/fiber**, and **Zustand**.

## Tech Stack

| Layer       | Technology              |
|-------------|-------------------------|
| Framework   | React 18 + Vite 6       |
| 3D Engine   | Three.js (R3F + drei)   |
| State       | Zustand 5               |
| Styling     | CSS Custom Properties    |
| Fonts       | Google Fonts (Syne, Fraunces, Space Mono) |

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:3000
```

## Production Build

```bash
npm run build
npm run preview    # preview the dist/ folder
```

## Project Structure

```
src/
├── components/
│   ├── canvas/         # 3D scene (Experience, Planet, Stars, etc.)
│   └── ui/             # HTML overlays (Loader, Panel, Cursor, etc.)
├── config/             # Colours, planets, camera, panel content
├── hooks/              # useSpringPhysics
├── store/              # Zustand global store
├── styles/             # Global CSS with design tokens
├── utils/              # PRNG, textures, geometry factory
├── App.jsx             # Root composition (Canvas + overlays)
└── main.jsx            # Entry point
```

## Colour Palette — "Obsidian Aurora"

| Token       | Hex       | Role              |
|-------------|-----------|-------------------|
| Primary     | `#00E8A2` | Aurora green      |
| Secondary   | `#FF3D71` | Supernova pink    |
| Tertiary    | `#7C5CFC` | Cosmic indigo     |
| Quaternary  | `#FFB547` | Solar amber       |
| Quinary     | `#00D4FF` | Crystal cyan      |
| Senary      | `#FF8FA3` | Nebula rose       |
| Background  | `#080B16` | Deep obsidian     |
| Text        | `#E4E2DE` | Stardust          |

## License

MIT
