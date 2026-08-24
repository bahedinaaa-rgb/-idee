# 3D Model Assets

This folder is where future Blender-authored assets belong once the
procedural placeholder geometry (see `src/three/rooms/*.tsx`) is replaced
with real architecture.

## Expected files

- `house.glb` — the overall shell (corridor, entrance, structural walls)
- `kitchen.glb` — kitchen fixtures and cabinetry
- `bathroom.glb` — bathroom fixtures
- `flooring.glb` — flooring sample/showcase geometry
- `joinery.glb` — doors, frames, bespoke woodwork
- `furniture.glb` — shared furniture/prop set

## Workflow

1. Model in Blender.
2. Export as glTF Binary (`.glb`), applying transforms and keeping real-world
   scale (1 unit = 1 metre, matching `src/three/layout.ts`).
3. Compress with `gltf-transform` (Draco or Meshopt) and resize textures to
   the resolutions actually needed on screen — see `gltf-transform optimize`.
4. Place the optimized file here, under `/public/models/`.
5. Load it with `@react-three/drei`'s `useGLTF` inside the relevant
   component in `src/three/rooms/`, replacing the procedural JSX but keeping
   the same component export and props (`RoomComponentProps`) so nothing
   else in the app needs to change.

## Why this matters

`src/three/rooms/index.ts` maps each service/room key to a component. As
long as a replacement component keeps the same name and prop signature, you
can swap procedural geometry for a `useGLTF`-driven model without touching
`House.tsx`, `CameraRig.tsx`, or any UI code.
