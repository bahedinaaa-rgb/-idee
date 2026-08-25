# Jack Decoration — Cinematic 3D Experience

An interactive, cinematic walkthrough of Jack Decoration Ltd's renovation
and decorating services, built with Next.js, React Three Fiber and
Three.js. Instead of a scrolling brochure site, visitors click **Enter
Experience** and move through a stylised showroom corridor, discovering
one of the company's nine trades per room, before continuing to a
conventional portfolio, about, contact and quote section below.

## Tech stack

- **Next.js 16** (App Router, TypeScript, Turbopack build)
- **React 19**
- **Three.js** + **@react-three/fiber** + **@react-three/drei** + **@react-three/postprocessing**
- **Zustand** for experience/camera state
- **Tailwind CSS v4** for the UI layer
- No external font/CDN dependency — the build is fully self-contained.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Project structure

```
src/
  app/                 Next.js routes, layout, metadata, /api/quote
  components/           UI: intro screen, HUD, room overlay, before/after
    sections/           Portfolio, About, Contact, Quote form (DOM sections)
  data/                 company.ts, services.ts, portfolio.ts — single
                         source of truth consumed by both the 3D scene
                         and the UI
  store/                Zustand store: entered/room index/quality/materials
  three/                All R3F/Three.js code
    layout.ts           Corridor + room-zone geometry & camera waypoints
    CameraRig.tsx        Cinematic camera lerp/easing
    House.tsx            Assembles corridor shell + all rooms + dividers
    rooms/                One component per service ("room"), a shared
                          RevealWall (before/after shader) and RoomShell
  lib/                  Device-quality + WebGL + reduced-motion detection,
                         quote form validation
public/
  images/placeholders/  Generated abstract before/after imagery (SVG)
  models/                Where future Blender-exported .glb files go
```

## What's real vs. placeholder

- **Company details, services, and the quote form** are fully functional
  and use only the facts provided (name, address, phone, email, company
  number, director, and the nine trades).
- **Portfolio entries and before/after imagery** are representative
  placeholders (procedurally generated SVGs), not real project
  photography — the reference site (jackdecoration.uk) was not reachable
  from this environment, and the brief asked not to invent specific
  project claims. `src/data/portfolio.ts` documents the intended
  replacement workflow.
- **All 3D geometry is procedural** (boxes, cylinders, shader planes) —
  see `public/models/README.md` for how to swap in real Blender-exported
  `.glb` assets without touching the camera, data or UI layers.
- **The quote form** posts to `/api/quote`, validates server-side, and —
  because no email/CRM provider is configured yet — honestly reports that
  the request was *not* delivered rather than faking a success message.
  Set `QUOTE_WEBHOOK_URL` to forward submissions to a real endpoint.

## Accessibility & performance

- `prefers-reduced-motion` and missing WebGL both fall back to
  `SimpleExperience`, a static, fully accessible list of the same nine
  services with the same before/after imagery — no 3D required.
- A one-time device probe (`src/lib/devicePerformance.ts`) picks a
  quality tier (shadows/postprocessing/DPR) suited to the device.
- The 3D canvas is code-split via `next/dynamic` (`ssr: false`) so it
  never blocks the initial page render or SEO metadata.
