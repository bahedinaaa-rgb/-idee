"""
Blender scene builder for the Jack Decoration cinematic experience.

Run headless with Blender's own Python:

    blender --background --python blender/build_house.py

This constructs a grey-box / block-out version of the showroom corridor
and all nine rooms, using EXACTLY the same measurements as
src/three/layout.ts and src/three/palette.ts, so the result lines up
1:1 with the web experience's camera path and room boundaries. It is a
starting point for an artist to open in Blender and replace with real
modelling/texturing -- not final art.

Coordinate convention
----------------------
The Three.js/R3F app is Y-up (Three.js convention). Blender is Z-up.
Every position/size below is expressed in the app's (x, y, z) convention
and converted with `to_blender()` so that after Blender's glTF exporter
re-applies its own Y-up conversion on export, the resulting GLB lines up
with the coordinates already used in src/three/layout.ts without any
changes to the app code.

Output
------
- blender/jack_decoration_house.blend  (master source file, all rooms)
- public/models/house.glb              (full corridor + all rooms)
- public/models/<room>.glb             (one file per room collection,
  matching the filenames already documented in public/models/README.md)
"""

import math
import os

import bpy

# ---------------------------------------------------------------------------
# Layout constants (mirrors src/three/layout.ts)
# ---------------------------------------------------------------------------

CORRIDOR_WIDTH = 5.2
CORRIDOR_HEIGHT = 3.3
ZONE_DEPTH = 9
ENTRANCE_Z = 14
FIRST_ROOM_Z = 0
CAMERA_OFFSET_Z = 3.8  # keep in sync with src/three/layout.ts

ROOM_ORDER = [
    "painting",
    "kitchens",
    "bathrooms",
    "flooring",
    "tiling",
    "joinery",
    "plastering",
    "maintenance",
    "renovation",
]

ROOM_TITLES = {
    "painting": "Painting & Decorating",
    "kitchens": "Kitchen Fitting",
    "bathrooms": "Bathroom Fitting",
    "flooring": "Flooring",
    "tiling": "Tiling",
    "joinery": "Joinery",
    "plastering": "Plastering",
    "maintenance": "Property Maintenance",
    "renovation": "Full Property Renovation",
}

ZONES = [
    {"key": key, "index": i, "centerZ": FIRST_ROOM_Z - i * ZONE_DEPTH}
    for i, key in enumerate(ROOM_ORDER)
]

DIVIDER_BOUNDARIES = (
    [{"z": FIRST_ROOM_Z + ZONE_DEPTH / 2, "opening": True}]
    + [{"z": z["centerZ"] - ZONE_DEPTH / 2, "opening": True} for z in ZONES[:-1]]
    + [{"z": ZONES[-1]["centerZ"] - ZONE_DEPTH / 2, "opening": False}]
)

# ---------------------------------------------------------------------------
# Palette (mirrors src/three/palette.ts)
# ---------------------------------------------------------------------------

PALETTE = {
    "corridorFloor": "#171512",
    "corridorWall": "#1c1b19",
    "corridorCeiling": "#101010",
    "gold": "#c9a45c",
    "ivory": "#e8e4dc",
    "charcoal": "#2b2c30",
    "glassTint": "#0d1114",
}

ZONE_ACCENT = {
    "painting": "#b98a55",
    "kitchens": "#3a4a4d",
    "bathrooms": "#33474d",
    "flooring": "#7a5a3a",
    "tiling": "#4b5a63",
    "joinery": "#5a3f2a",
    "plastering": "#8a8478",
    "maintenance": "#40454c",
    "renovation": "#c9a45c",
}

# after-reveal finish colours used by RevealWall in each room (see
# src/three/rooms/*.tsx `afterColor` props)
AFTER_COLOR = {
    "painting": "#d9c9a3",
    "bathrooms": "#dfe6e6",
    "plastering": "#efece3",
    "renovation_wall": "#efe9dc",
    "renovation_floor": "#8a6a45",
}

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(REPO_ROOT, "public", "models")
BLEND_PATH = os.path.join(REPO_ROOT, "blender", "jack_decoration_house.blend")


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def to_blender(x, y, z):
    """Three.js (x, y, z) [Y-up] -> Blender (x, y, z) [Z-up]."""
    return (x, -z, y)


def hex_to_rgb(hex_color):
    hex_color = hex_color.lstrip("#")
    r, g, b = (int(hex_color[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    return r, g, b


_material_cache = {}


def get_material(hex_color, roughness=0.6, metallic=0.0, name=None):
    key = (hex_color, roughness, metallic)
    if key in _material_cache:
        return _material_cache[key]
    mat_name = name or f"mat_{hex_color.lstrip('#')}_{int(roughness * 100)}_{int(metallic * 100)}"
    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    r, g, b = hex_to_rgb(hex_color)
    bsdf.inputs["Base Color"].default_value = (r, g, b, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    if "Metallic" in bsdf.inputs:
        bsdf.inputs["Metallic"].default_value = metallic
    _material_cache[key] = mat
    return mat


def get_or_create_collection(name, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    coll = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(coll)
    return coll


def link_only(obj, collection):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    collection.objects.link(obj)


def add_box(name, size, pos_three, collection, hex_color, roughness=0.6, metallic=0.0, rot_z_deg=0):
    """size = (width_x, height_y, depth_z) in the app's Three.js convention."""
    w, h, d = size
    bpy.ops.mesh.primitive_cube_add(size=2.0, location=to_blender(*pos_three))
    obj = bpy.context.active_object
    obj.name = name
    # Blender local axes after to_blender mapping: x stays width, y becomes
    # depth (was three z), z becomes height (was three y).
    obj.scale = (w / 2, d / 2, h / 2)
    if rot_z_deg:
        obj.rotation_euler = (0, 0, math.radians(rot_z_deg))
    obj.data.materials.append(get_material(hex_color, roughness, metallic))
    link_only(obj, collection)
    return obj


def add_cylinder(name, radius, height, pos_three, collection, hex_color, roughness=0.5, metallic=0.2, rot_x_deg=0, rot_z_deg=0):
    """rot_x_deg=0 stands the cylinder upright (its axis along three.js Y /
    Blender Z), matching an unrotated <cylinderGeometry> in three.js.
    rot_x_deg=90 tips it to lie flat (axis along three.js -Z / Blender Y)."""
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=height, location=to_blender(*pos_three))
    obj = bpy.context.active_object
    obj.name = name
    obj.rotation_euler = (math.radians(rot_x_deg), 0, math.radians(rot_z_deg))
    obj.data.materials.append(get_material(hex_color, roughness, metallic))
    link_only(obj, collection)
    return obj


def add_plane(name, width, height, pos_three, collection, hex_color, roughness=0.5, metallic=0.0, facing="z", rot_y_deg=0):
    """A vertical (facing='z', i.e. normal along three.js +Z, optionally
    turned by rot_y_deg to match a <mesh rotation={[0, Y, 0]}> in the React
    component) or horizontal (facing='y', normal along three.js +Y, i.e. a
    floor/ceiling patch) plane, matching the width/height args order used
    by the corresponding <planeGeometry args={[w, h]} />."""
    bpy.ops.mesh.primitive_plane_add(size=2.0, location=to_blender(*pos_three))
    obj = bpy.context.active_object
    obj.name = name
    if facing == "z":
        obj.scale = (width / 2, height / 2, 1)
        # three.js rotation.y turns the wall about the vertical (three Y /
        # Blender Z) axis; three.js rotation.x=90 (this base orientation)
        # is Blender's X-rotation applied first, then the Y-turn in
        # Blender's Z axis (since three Y == Blender Z).
        obj.rotation_euler = (math.radians(90), 0, math.radians(-rot_y_deg))
    else:  # horizontal, e.g. floor/ceiling
        obj.scale = (width / 2, height / 2, 1)
    obj.data.materials.append(get_material(hex_color, roughness, metallic))
    link_only(obj, collection)
    return obj


def add_sphere(name, radius, pos_three, collection, hex_color, roughness=0.2, metallic=0.8):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=radius, location=to_blender(*pos_three))
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(get_material(hex_color, roughness, metallic))
    link_only(obj, collection)
    return obj


def add_tap(name, pos_three, collection, hex_color="#c9c8c4", height=0.22, reach=0.16):
    """A simple L-shaped tap/faucet: a vertical riser + a horizontal spout,
    both thin metallic cylinders, sharing one origin point."""
    riser = add_cylinder(
        f"{name}_Riser", 0.014, height, (pos_three[0], pos_three[1] + height / 2, pos_three[2]),
        collection, hex_color, roughness=0.2, metallic=0.9,
    )
    spout = add_cylinder(
        f"{name}_Spout", 0.012, reach, (pos_three[0], pos_three[1] + height, pos_three[2] + reach / 2),
        collection, hex_color, roughness=0.2, metallic=0.9, rot_x_deg=90,
    )
    return riser, spout


def add_handle(name, pos_three, collection, hex_color=None, length=0.12, rot_z_deg=0):
    """A small horizontal cabinet/door handle bar."""
    return add_cylinder(
        name, 0.012, length, pos_three, collection,
        hex_color or PALETTE["gold"], roughness=0.25, metallic=0.7, rot_x_deg=90, rot_z_deg=rot_z_deg,
    )


def add_point_light(name, pos_three, collection, energy=200, color=(1.0, 0.95, 0.85)):
    light_data = bpy.data.lights.new(name=f"{name}_data", type="POINT")
    light_data.energy = energy
    light_data.color = color
    obj = bpy.data.objects.new(name, light_data)
    obj.location = to_blender(*pos_three)
    collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------------------
# Scene reset
# ---------------------------------------------------------------------------

def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = "METRIC"


# ---------------------------------------------------------------------------
# Shell: corridor floor/ceiling + divider walls with doorway openings
# ---------------------------------------------------------------------------

def build_shell(root):
    coll = get_or_create_collection("Corridor", root)

    corridor_start_z = ENTRANCE_Z + 6
    corridor_end_z = ZONES[-1]["centerZ"] - ZONE_DEPTH / 2 - 1
    corridor_length = corridor_start_z - corridor_end_z
    corridor_center_z = (corridor_start_z + corridor_end_z) / 2

    add_plane(
        "Corridor_Floor",
        CORRIDOR_WIDTH + 0.3,
        corridor_length + 4,
        (0, 0, corridor_center_z),
        coll,
        PALETTE["corridorFloor"],
        roughness=0.9,
        facing="y",
    )
    add_plane(
        "Corridor_Ceiling",
        CORRIDOR_WIDTH + 0.3,
        corridor_length + 4,
        (0, CORRIDOR_HEIGHT, corridor_center_z),
        coll,
        PALETTE["corridorCeiling"],
        roughness=0.95,
        facing="y",
    )

    # entrance door frame + light spill (mirrors Hallway.tsx)
    entrance_coll = get_or_create_collection("Entrance", root)
    add_box(
        "Entrance_DoorFrame",
        (1.6, 2.4, 0.08),
        (0, 1.2, ENTRANCE_Z + 0.05),
        entrance_coll,
        PALETTE["charcoal"],
        roughness=0.4,
        metallic=0.3,
    )
    add_box(
        "Entrance_Door",
        (1.3, 2.2, 0.04),
        (0, 1.2, ENTRANCE_Z),
        entrance_coll,
        "#0e0f11",
        roughness=0.3,
        metallic=0.4,
    )
    add_box(
        "Entrance_ConsoleTop",
        (1.0, 0.06, 0.4),
        (1.6, 0.45, ENTRANCE_Z - 1),
        entrance_coll,
        PALETTE["gold"],
        roughness=0.3,
        metallic=0.5,
    )
    add_point_light("Entrance_Light", (0, 2.2, ENTRANCE_Z), entrance_coll, energy=300)

    # divider walls with doorway openings between zones
    divider_coll = get_or_create_collection("Dividers", root)
    door_width, door_height, thickness = 2.3, 2.5, 0.2
    side_width = (CORRIDOR_WIDTH - door_width) / 2

    for i, boundary in enumerate(DIVIDER_BOUNDARIES):
        z = boundary["z"]
        if not boundary["opening"]:
            add_box(
                f"Divider_{i}_EndCap",
                (CORRIDOR_WIDTH, CORRIDOR_HEIGHT, thickness),
                (0, CORRIDOR_HEIGHT / 2, z),
                divider_coll,
                PALETTE["corridorWall"],
                roughness=0.8,
            )
            continue
        add_box(
            f"Divider_{i}_Left",
            (side_width, CORRIDOR_HEIGHT, thickness),
            (-(door_width / 2 + side_width / 2), CORRIDOR_HEIGHT / 2, z),
            divider_coll,
            PALETTE["corridorWall"],
            roughness=0.8,
        )
        add_box(
            f"Divider_{i}_Right",
            (side_width, CORRIDOR_HEIGHT, thickness),
            (door_width / 2 + side_width / 2, CORRIDOR_HEIGHT / 2, z),
            divider_coll,
            PALETTE["corridorWall"],
            roughness=0.8,
        )
        add_box(
            f"Divider_{i}_Lintel",
            (door_width, CORRIDOR_HEIGHT - door_height, thickness),
            (0, (CORRIDOR_HEIGHT + door_height) / 2, z),
            divider_coll,
            PALETTE["corridorWall"],
            roughness=0.8,
        )
        add_box(
            f"Divider_{i}_Trim",
            (door_width + 0.1, 0.06, thickness + 0.02),
            (0, door_height, z),
            divider_coll,
            PALETTE["gold"],
            roughness=0.3,
            metallic=0.5,
        )


def build_room_shell(zone, coll):
    center_z = zone["centerZ"]
    accent = ZONE_ACCENT[zone["key"]]
    half_w = CORRIDOR_WIDTH / 2

    add_plane(
        f"{zone['key']}_Floor",
        CORRIDOR_WIDTH,
        ZONE_DEPTH,
        (0, 0, center_z),
        coll,
        PALETTE["corridorFloor"],
        roughness=0.85,
        facing="y",
    )
    add_box(
        f"{zone['key']}_WallLeft",
        (0.15, CORRIDOR_HEIGHT, ZONE_DEPTH - 0.4),
        (-half_w, CORRIDOR_HEIGHT / 2, center_z),
        coll,
        accent,
        roughness=0.7,
        metallic=0.08,
    )
    add_box(
        f"{zone['key']}_WallRight",
        (0.15, CORRIDOR_HEIGHT, ZONE_DEPTH - 0.4),
        (half_w, CORRIDOR_HEIGHT / 2, center_z),
        coll,
        accent,
        roughness=0.7,
        metallic=0.08,
    )
    add_point_light(
        f"{zone['key']}_Light",
        (0, CORRIDOR_HEIGHT - 0.3, center_z),
        coll,
        energy=180,
        color=(1.0, 0.95, 0.85),
    )


# ---------------------------------------------------------------------------
# Per-room props (mirrors src/three/rooms/*.tsx, simplified to the
# signature pieces of each room rather than every prop)
# ---------------------------------------------------------------------------

def build_painting(z, coll):
    add_plane(
        "Painting_RevealWall",
        8.2,
        2.8,
        (-2.5, 1.9, z),
        coll,
        AFTER_COLOR["painting"],
        roughness=0.4,
        facing="z",
        rot_y_deg=90,
    )
    for i, x in enumerate((-1.4, -0.9, -0.4)):
        add_cylinder(
            f"Painting_Can_{i}",
            0.22,
            0.5,
            (x, 0.25, z + 3),
            coll,
            PALETTE["gold"] if i == 1 else PALETTE["ivory"],
        )
    add_box("Painting_Tray", (0.7, 0.12, 1.0), (1.4, 0.06, z + 3.2), coll, PALETTE["charcoal"])
    add_cylinder("Painting_Roller", 0.09, 0.9, (1.4, 0.35, z + 2.9), coll, PALETTE["ivory"], rot_x_deg=90)
    add_plane("Painting_DropCloth", 1.8, 1.6, (0.9, 0.0, z + 3), coll, "#efe9dc", facing="y")


def build_kitchens(z, coll):
    cabinet = "#2b2c30"
    worktop = "#e9e3d6"
    add_box("Kitchen_BaseRun", (3.6, 0.9, 0.7), (0, 0.45, z + 1), coll, cabinet, roughness=0.45, metallic=0.1)
    add_box("Kitchen_Worktop", (3.7, 0.06, 0.78), (0, 0.95, z + 1), coll, worktop, roughness=0.25)
    # sink + hob cut into the worktop, and a tap behind the sink
    add_box("Kitchen_Sink", (0.6, 0.05, 0.4), (0.8, 0.97, z + 1), coll, "#12141a", roughness=0.2, metallic=0.6)
    add_box("Kitchen_Hob", (0.55, 0.02, 0.45), (-0.9, 0.98, z + 1), coll, "#0c0c0e", roughness=0.15, metallic=0.7)
    add_tap("Kitchen_Tap", (0.8, 0.98, z + 0.75), coll)
    for i, x in enumerate((-1.2, 0, 1.2)):
        add_box(f"Kitchen_WallCabinet_{i}", (1.0, 0.7, 0.35), (x, 2.35, z + 1.3), coll, cabinet, roughness=0.45, metallic=0.1)
        add_handle(f"Kitchen_WallCabinet_{i}_Handle", (x, 2.05, z + 1.13), coll, rot_z_deg=90)
    add_plane("Kitchen_Splashback", 3.6, 0.55, (0, 1.6, z + 1.35), coll, "#d8d3c6", facing="z")
    add_box("Kitchen_Island", (2.2, 0.9, 1.0), (0, 0.45, z - 1.6), coll, cabinet, roughness=0.45, metallic=0.1)
    add_box("Kitchen_IslandTop", (2.3, 0.06, 1.08), (0, 0.95, z - 1.6), coll, worktop, roughness=0.25)
    for i, x in enumerate((-0.6, 0.6)):
        add_handle(f"Kitchen_Island_Handle_{i}", (x, 0.65, z - 1.15), coll, rot_z_deg=90)
    for i, x in enumerate((-0.5, 0.5)):
        add_cylinder(f"Kitchen_Pendant_{i}", 0.18, 0.22, (x, 3.4, z - 1.6), coll, PALETTE["gold"], roughness=0.3, metallic=0.6)


def build_bathrooms(z, coll):
    add_plane("Bathroom_RevealWall", 8.2, 2.8, (2.5, 1.9, z), coll, AFTER_COLOR["bathrooms"], roughness=0.3, facing="z", rot_y_deg=-90)
    add_box("Bathroom_Tub", (1.7, 0.5, 0.8), (-1.2, 0.28, z - 1.6), coll, "#f2f1ec", roughness=0.2)
    add_box("Bathroom_VanityBase", (1.3, 0.5, 0.5), (-1.4, 0.25, z + 2), coll, "#3a3a3e", roughness=0.5)
    add_box("Bathroom_VanityTop", (1.3, 0.08, 0.55), (-1.4, 0.5, z + 2), coll, PALETTE["charcoal"], roughness=0.3, metallic=0.2)
    add_cylinder("Bathroom_Sink", 0.24, 0.08, (-1.4, 0.56, z + 2), coll, "#f5f4ef", roughness=0.15)
    add_tap("Bathroom_Tap", (-1.4, 0.6, z + 1.85), coll, height=0.18, reach=0.12)
    add_plane("Bathroom_Mirror", 0.7, 0.9, (-1.4, 1.5, z + 2.3), coll, "#8fa5ab", roughness=0.05, metallic=0.6, facing="z")
    add_box("Bathroom_ToiletBase", (0.42, 0.42, 0.55), (1.1, 0.22, z + 2.2), coll, "#f2f1ec", roughness=0.2)
    add_box("Bathroom_ToiletTank", (0.42, 0.28, 0.16), (1.1, 0.55, z + 2.4), coll, "#f2f1ec", roughness=0.2)
    add_plane("Bathroom_ShowerGlass", 1.0, 2.0, (1.1, 1.2, z - 1.6), coll, "#bcd4d6", roughness=0.05, facing="z")
    add_cylinder("Bathroom_ShowerHead", 0.08, 0.02, (1.1, 2.15, z - 1.9), coll, "#c9c8c4", roughness=0.2, metallic=0.8)
    add_cylinder("Bathroom_ShowerArm", 0.014, 0.3, (1.1, 2.15, z - 2.0), coll, "#c9c8c4", roughness=0.2, metallic=0.8, rot_x_deg=90)


def build_flooring(z, coll):
    add_box("Flooring_Platform", (4.0, 0.16, 4.0), (0, 0.08, z), coll, "#b98a55", roughness=0.5)
    samples = [
        ("Natural Oak", "#b98a55"),
        ("Walnut", "#5a3a28"),
        ("Herringbone", "#8f6640"),
        ("Stone Grey", "#9a978f"),
        ("Luxury Vinyl", "#3f3a34"),
    ]
    n = len(samples)
    for i, (label, hex_color) in enumerate(samples):
        angle = (i / (n - 1) - 0.5) * 2.6
        x = math.sin(angle) * 2.6
        sz = z - 2.6 + math.cos(angle) * 0.6
        add_box(f"Flooring_Sample_{i}_{label.replace(' ', '')}", (0.5, 1.0, 0.06), (x, 0.5, sz), coll, hex_color)


def build_tiling(z, coll):
    tile = "#e7e5df"
    cols, rows = 6, 4
    # The tile wall in the web app is a rotated grid on the room's left
    # wall; tiles are placed on the X=-half_corridor plane, spanning Y
    # (height) and Z (depth) to match TilingRoom.tsx's rotated group.
    for gx in range(cols):
        for gy in range(rows):
            local_u = gx * 0.7 - 2  # along room depth (three.js local z after rotation)
            local_v = gy * 0.7 + 0.6  # height
            add_box(
                f"Tiling_Tile_{gx}_{gy}",
                (0.03, 0.64, 0.64),
                (-half_corridor(), local_v, z + local_u),
                coll,
                tile,
                roughness=0.25,
            )


def half_corridor():
    return CORRIDOR_WIDTH / 2 - 0.1


def build_joinery(z, coll):
    wood = "#5a3f2a"
    add_box("Joinery_FrameLeft", (0.12, 2.3, 0.14), (-1.4, 1.15, z), coll, wood)
    add_box("Joinery_FrameRight", (0.12, 2.3, 0.14), (-0.4, 1.15, z), coll, wood)
    add_box("Joinery_FrameTop", (1.1, 0.12, 0.14), (-0.9, 2.28, z), coll, wood)
    add_box("Joinery_DoorSlab", (0.9, 2.05, 0.06), (-0.85, 1.05, z + 0.1), coll, "#7a5636", roughness=0.4)
    add_sphere("Joinery_Handle", 0.035, (-0.55, 1.05, z + 0.14), coll, PALETTE["gold"], roughness=0.2, metallic=0.8)
    add_box("Joinery_Architrave", (0.12, 1.8, 0.03), (1.0, 1.0, z + 0.05), coll, PALETTE["ivory"], roughness=0.4)
    for i, y in enumerate((0.3, 0.9, 1.5)):
        add_box(f"Joinery_Shelf_{i}", (1.1, 0.05, 0.35), (1.9, y, z - 1.5), coll, "#6b4a30", roughness=0.5)
    add_box("Joinery_ShelfSideL", (0.05, 1.8, 0.35), (1.4, 0.9, z - 1.5), coll, "#6b4a30", roughness=0.5)
    add_box("Joinery_ShelfSideR", (0.05, 1.8, 0.35), (2.4, 0.9, z - 1.5), coll, "#6b4a30", roughness=0.5)


def build_plastering(z, coll):
    add_plane("Plastering_RevealWall", 5.6, 2.8, (0, 1.9, z - 4), coll, AFTER_COLOR["plastering"], roughness=0.7, facing="z")
    add_box("Plastering_Trowel", (0.35, 0.02, 0.16), (1.6, 0.9, z + 2.6), coll, "#c8c8c8", roughness=0.3, metallic=0.7)
    add_cylinder("Plastering_Bucket", 0.3, 0.55, (-1.6, 0.3, z + 2.6), coll, PALETTE["ivory"], roughness=0.6, metallic=0)


def build_maintenance(z, coll):
    for i, y in enumerate((0.3, 0.9, 1.5)):
        add_box(f"Maintenance_Rung_{i}", (0.5, 0.04, 0.04), (-1.6, y, z - 1), coll, PALETTE["gold"], roughness=0.4, metallic=0.4)
    add_box("Maintenance_RailL", (0.04, 1.8, 0.04), (-1.83, 0.9, z - 1), coll, "#8a8478", roughness=0.5, metallic=0.3)
    add_box("Maintenance_RailR", (0.04, 1.8, 0.04), (-1.37, 0.9, z - 1), coll, "#8a8478", roughness=0.5, metallic=0.3)
    add_box("Maintenance_Toolbox", (0.6, 0.35, 0.3), (0.9, 0.22, z + 2.2), coll, "#40454c", roughness=0.5)
    add_plane("Maintenance_RepairPatchWall", 1.0, 0.8, (2.1, 1.6, z - 3.4), coll, "#efece3", roughness=0.7, facing="z")


def build_renovation(z, coll):
    add_plane("Renovation_BackWall", 6.2, 2.9, (0, 1.9, z - 4), coll, AFTER_COLOR["renovation_wall"], roughness=0.5, facing="z")
    add_plane("Renovation_Floor", 4.5, 8.0, (0, 0.02, z), coll, AFTER_COLOR["renovation_floor"], roughness=0.6, facing="y")
    add_box("Renovation_Sofa", (1.6, 0.7, 0.7), (-1.1, 0.35, z + 1.5), coll, "#8a8478", roughness=0.6)
    add_box("Renovation_SideTable", (0.8, 0.5, 0.8), (1.3, 0.25, z + 1.9), coll, PALETTE["gold"], roughness=0.4, metallic=0.2)


ROOM_BUILDERS = {
    "painting": build_painting,
    "kitchens": build_kitchens,
    "bathrooms": build_bathrooms,
    "flooring": build_flooring,
    "tiling": build_tiling,
    "joinery": build_joinery,
    "plastering": build_plastering,
    "maintenance": build_maintenance,
    "renovation": build_renovation,
}


# ---------------------------------------------------------------------------
# Lighting / world
# ---------------------------------------------------------------------------

def build_world_lighting(root):
    world = bpy.data.worlds.new("JackDecoration_World")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.02, 0.02, 0.02, 1.0)
    bg.inputs[1].default_value = 0.15

    sun_data = bpy.data.lights.new("Sun", type="SUN")
    sun_data.energy = 1.5
    sun_data.color = (1.0, 0.96, 0.87)
    sun = bpy.data.objects.new("Sun", sun_data)
    sun.location = to_blender(6, 10, ENTRANCE_Z + 4)
    sun.rotation_euler = (math.radians(55), 0, math.radians(25))
    root.objects.link(sun)


# ---------------------------------------------------------------------------
# Build + export
# ---------------------------------------------------------------------------

def build_all():
    reset_scene()
    root = bpy.context.scene.collection

    build_world_lighting(root)
    build_shell(root)

    for zone in ZONES:
        room_coll = get_or_create_collection(f"Room_{zone['key']}", root)
        shell_coll = get_or_create_collection(f"Room_{zone['key']}_Shell", room_coll)
        props_coll = get_or_create_collection(f"Room_{zone['key']}_Props", room_coll)
        build_room_shell(zone, shell_coll)
        ROOM_BUILDERS[zone["key"]](zone["centerZ"], props_coll)

    bpy.context.view_layer.update()


def export_glb(filepath, collection_names=None):
    bpy.ops.object.select_all(action="DESELECT")
    if collection_names is None:
        bpy.ops.object.select_all(action="SELECT")
        use_selection = False
    else:
        for coll_name in collection_names:
            coll = bpy.data.collections.get(coll_name)
            if not coll:
                continue
            for obj in coll.objects:
                obj.select_set(True)
        use_selection = True

    kwargs = dict(
        filepath=filepath,
        export_format="GLB",
        use_selection=use_selection,
        export_apply=True,
        export_lights=collection_names is None,
        export_cameras=False,
    )
    # Draco requires libextern_draco.so, which this apt-packaged Blender
    # build does not ship; export without it (still a small file for this
    # primitive-only block-out) rather than fail the whole export.
    bpy.ops.export_scene.gltf(**kwargs)


def main():
    os.makedirs(MODELS_DIR, exist_ok=True)
    build_all()

    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"Saved {BLEND_PATH}")

    export_glb(os.path.join(MODELS_DIR, "house.glb"))
    print("Exported house.glb")

    # Props-only exports (no floor/walls/light -- the app keeps its own
    # procedural RoomShell for those, uniform across every room, so a
    # loaded GLB only needs to contribute the room-specific furniture).
    room_to_file = {
        "painting": "painting.glb",
        "kitchens": "kitchen.glb",
        "bathrooms": "bathroom.glb",
        "flooring": "flooring.glb",
        "tiling": "tiling.glb",
        "joinery": "joinery.glb",
        "plastering": "plastering.glb",
        "maintenance": "maintenance.glb",
        "renovation": "renovation.glb",
    }
    for room_key, filename in room_to_file.items():
        export_glb(
            os.path.join(MODELS_DIR, filename),
            collection_names=[f"Room_{room_key}_Props"],
        )
        print(f"Exported {filename}")

    print("Done.")


if __name__ == "__main__":
    main()
