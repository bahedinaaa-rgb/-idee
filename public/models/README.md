# 3D Model Assets

These are the Blender-exported assets that the app actually loads at
runtime (see `src/three/rooms/*.tsx`, all of which now render via
`GLTFRoomBase` except `Renovation.tsx`, which stays fully procedural — see
"Why Renovation is different" below). They are a **grey-box / block-out**
stage — generated procedurally from `blender/build_house.py` so they line
up exactly with `src/three/layout.ts` — not final art.

## Files in this folder

One props-only file per room (floor/walls/lighting stay procedural in
`src/three/rooms/shared/RoomShell.tsx`, shared across every room so
swapping a room's furniture never duplicates the shell):

- `painting.glb`, `kitchen.glb`, `bathroom.glb`, `flooring.glb`,
  `tiling.glb`, `joinery.glb`, `plastering.glb`, `maintenance.glb`,
  `renovation.glb` — one per room (see `blender/build_house.py`'s
  `room_to_file` map).
- `house.glb` — the full scene (shell + every room's props + lighting) in
  one file, for reference/preview; not loaded by the app.

## How the app uses them

`src/three/rooms/shared/GLTFRoomBase.tsx` loads a room's `.glb` with
`@react-three/drei`'s `useGLTF`, clones it, and supports two things by
looking up nodes **by the name they were given in Blender**:

- `hiddenNodeNames` — hides a node so a procedural overlay can take its
  place instead. Used by `Painting.tsx`, `Bathroom.tsx` and
  `Plastering.tsx` to hide their `*_RevealWall` node and render the
  animated before/after shader (`shared/RevealWall.tsx`) in its exact
  position instead — the GLB still supplies every *other* prop in the
  room (paint cans, bathtub, trowel, etc).
- `materialOverrides` — swaps a node's material at runtime. Used by
  `Kitchen.tsx` (cabinet nodes), `Flooring.tsx` (the platform node) and
  `Tiling.tsx` (all 24 tile nodes) to drive the interactive colour
  swatches against the real geometry instead of a hard-coded procedural
  box.

`Joinery.tsx` and `Maintenance.tsx` load their GLB with no overrides at
all — every prop in those rooms comes straight from Blender.

### Why Renovation is different

`Renovation.tsx` stays fully procedural. Its "strongest cinematic moment"
(per the brief) needs the back wall *and* the floor to reveal together,
plus furniture that scales in from zero once the room is active — wiring
that through hidden/overridden GLB nodes would touch nearly every prop in
the room for no visual gain, since `renovation.glb`'s prop set (a sofa box
and a side-table box) duplicates what the procedural version already
draws. If real modelling is added to `Room_renovation_Props` in Blender
later, revisit this the same way the other RevealWall rooms were done.

## Where these came from

Source: `blender/jack_decoration_house.blend`, built and exported headlessly
by `blender/build_house.py` (see `blender/README.md` for how to re-run it).
Every position/size in that script mirrors `src/three/layout.ts` and
`src/three/palette.ts` 1:1, so the exported geometry's room boundaries,
doorway positions and camera-relevant dimensions match the web app exactly.

## Next step: replacing the block-out with real art

1. Open `blender/jack_decoration_house.blend` in Blender.
2. Replace the primitive boxes/cylinders/planes with real modelling and
   materials, per room (each room's furniture lives in a
   `Room_<key>_Props` Collection; the shared floor/walls/light are in the
   sibling `Room_<key>_Shell` Collection and are **not** exported per-room
   — don't move shell objects into `_Props` or they'll end up duplicated
   in the running app).
3. Keep object names stable (`Kitchen_BaseRun`, `Tiling_Tile_2_1`, etc.) —
   the app looks nodes up by exactly these names for the hide/override
   behaviour above. Renaming a node silently drops its override/hide.
4. Re-export via `blender/build_house.py`, or manually: File → Export →
   glTF 2.0 (.glb), real-world scale, apply transforms, select only that
   room's `_Props` collection.
5. Compress with `gltf-transform` (Draco or Meshopt) and resize textures to
   what's actually needed on screen — not done yet, see `blender/README.md`.

## Why this matters

`src/three/rooms/index.ts` maps each service/room key to a component. As
long as a replacement component keeps the same name and prop signature, you
can swap a GLB (or go back to procedural geometry) without touching
`House.tsx`, `CameraRig.tsx`, or any UI code.
