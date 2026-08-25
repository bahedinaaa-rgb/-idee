# Blender scenes

Headless-generated Blender source for the Jack Decoration cinematic
experience: a grey-box block-out of the full corridor + all nine rooms,
built to the exact same measurements as `src/three/layout.ts`. The
exported `.glb` files in `public/models/` are **loaded live by the app**
(see `src/three/rooms/*.tsx` and `public/models/README.md`) — this is not
just a future-facing placeholder, it's the actual current source of most
of the room geometry on screen.

## Files

- `build_house.py` — builds the scene from scratch (in Blender's own
  Python/`bpy`), saves `jack_decoration_house.blend`, and exports
  `public/models/house.glb` (everything, for reference) plus one
  props-only `.glb` per room (`painting.glb`, `kitchen.glb`,
  `bathroom.glb`, `flooring.glb`, `tiling.glb`, `joinery.glb`,
  `plastering.glb`, `maintenance.glb`, `renovation.glb`).
- `render_preview.py` — opens the saved `.blend` and renders a few Eevee
  stills purely for visual QA (not part of the asset pipeline; it
  temporarily boosts the scene's authored low-key lighting so shapes are
  actually visible in a flat, un-tonemapped render).
- `jack_decoration_house.blend` — the generated source file. Open this in
  the Blender GUI to start replacing primitives with real modelling.
- `previews/` — QA renders (`painting.png`, `kitchens.png`, `bathrooms.png`,
  `flooring.png`, `renovation.png`).

## Requirements

- Blender 4.x (`apt-get install blender` on Debian/Ubuntu, or download from
  blender.org).
- `numpy` importable by Blender's bundled/linked Python (the apt package on
  Ubuntu uses the system `python3.12`; `python3.12 -m pip install numpy` if
  the glTF exporter complains about a missing `numpy` module).
- Draco compression is **not** required — this repo's export skips it,
  since the apt-packaged Blender build doesn't ship `libextern_draco.so`.
  A full/official Blender.org build does; re-enable
  `export_draco_mesh_compression_enable=True` in `export_glb()` if using one.

## Usage

```bash
# Rebuild the .blend and re-export all GLBs into public/models/
blender --background --python blender/build_house.py

# Render QA preview stills into blender/previews/
blender --background blender/jack_decoration_house.blend --python blender/render_preview.py
```

## Coordinate system

The web app is Three.js/R3F, which is Y-up. Blender is Z-up. Every helper
in `build_house.py` takes positions in the **app's** (x, y, z) convention
and converts with `to_blender(x, y, z) -> (x, -z, y)`. Blender's own glTF
exporter re-applies the opposite conversion on export, so the resulting
`.glb` files line up with `src/three/layout.ts` without any changes to the
app's coordinates.

## Keeping this in sync with the app

`CORRIDOR_WIDTH`, `CORRIDOR_HEIGHT`, `ZONE_DEPTH`, `ENTRANCE_Z`,
`FIRST_ROOM_Z` and `CAMERA_OFFSET_Z` at the top of `build_house.py` are a
hand-kept mirror of the same constants in `src/three/layout.ts`. If you
change the camera path or room spacing in one place, update the other —
there's no build-time check that they match.

## Current state vs. next step

Every room's props (paint cans, kitchen cabinets and taps, bathroom
fixtures, flooring samples, a tile grid, a door and shelving, a plaster
trowel/bucket, a ladder and toolbox) are real, named Blender objects
exported per room — this is not a single "signature prop" stand-in
anymore, it's the actual furniture set the app renders. The floor, side
walls and doorway dividers stay procedural in the app (`RoomShell.tsx`,
`DividerWall.tsx`) rather than being exported, so they're not duplicated
between every room's GLB and the shared shell.

This is still a grey-box stage: primitive boxes/cylinders/planes, not
final modelling or textures. Open `jack_decoration_house.blend`, replace
primitives with real modelling room by room (working inside each
`Room_<key>_Props` collection, keeping object names stable), and
re-export — see `public/models/README.md` for exactly how the exported
`.glb` files are consumed by `GLTFRoomBase` in the running app, including
which nodes it looks up by name for the before/after reveal walls and the
interactive colour swatches.
