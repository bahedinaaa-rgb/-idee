# 3D Model Assets

This folder holds the Blender-exported assets for the experience. They are
currently a **grey-box / block-out** stage — generated procedurally from
`blender/build_house.py` so they line up exactly with `src/three/layout.ts`
— not final art. The app itself still renders the hand-written procedural
geometry in `src/three/rooms/*.tsx`; these `.glb` files are not wired into
the running app yet (see "Next step" below).

## Files in this folder

- `house.glb` — the full corridor shell + all nine rooms + entrance
- `kitchen.glb` — the Kitchen Fitting room only
- `bathroom.glb` — the Bathroom Fitting room only
- `flooring.glb` — the Flooring showcase room only
- `joinery.glb` — the Joinery room only

(`painting`, `tiling`, `plastering`, `maintenance` and `renovation` are
built into `house.glb` but not yet exported as standalone files — add them
to `room_to_file` in `blender/build_house.py` if a standalone file is
needed for one of them.)

## Where these came from

Source: `blender/jack_decoration_house.blend`, built and exported headlessly
by `blender/build_house.py` (see `blender/README.md` for how to re-run it).
Every position/size in that script mirrors `src/three/layout.ts` and
`src/three/palette.ts` 1:1, so the exported geometry's room boundaries,
doorway positions and camera-relevant dimensions match the web app exactly.

## Next step: replacing the block-out with real art

1. Open `blender/jack_decoration_house.blend` in Blender.
2. Replace the primitive boxes/cylinders/planes with real modelling and
   materials, per room (each room lives in its own `Room_<key>` Collection).
   Keep object names stable where practical — the web app can look objects
   up by name after loading (see below).
3. Re-export via `blender/build_house.py`, or manually: File → Export →
   glTF 2.0 (.glb), real-world scale, apply transforms.
4. Compress with `gltf-transform` (Draco or Meshopt) and resize textures to
   what's actually needed on screen.
5. Load it with `@react-three/drei`'s `useGLTF` inside the relevant
   component in `src/three/rooms/`, replacing the procedural JSX but
   keeping the same component export and props (`RoomComponentProps`) so
   nothing else in the app needs to change. For rooms with interactive
   material swatches (Kitchen, Flooring, Tiling), traverse the loaded
   scene with `scene.getObjectByName(...)` (object names are preserved
   from Blender, e.g. `Kitchen_BaseRun`) and swap `.material` on the
   selected mesh instead of hard-coding a `meshStandardMaterial` color.

## Why this matters

`src/three/rooms/index.ts` maps each service/room key to a component. As
long as a replacement component keeps the same name and prop signature, you
can swap procedural geometry for a `useGLTF`-driven model without touching
`House.tsx`, `CameraRig.tsx`, or any UI code.
