"""
Render a handful of preview stills from the built house.blend, using the
exact same camera waypoints as src/three/layout.ts, purely to sanity-check
the block-out visually. Not part of the app's asset pipeline.

    blender --background blender/jack_decoration_house.blend --python blender/render_preview.py
"""

import math
import os

import bpy
from mathutils import Vector

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO_ROOT, "blender", "previews")

CORRIDOR_WIDTH = 5.2
ZONE_DEPTH = 9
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
ZONES = {key: FIRST_ROOM_Z - i * ZONE_DEPTH for i, key in enumerate(ROOM_ORDER)}


def to_blender(x, y, z):
    return (x, -z, y)


def look_at(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def boost_lighting_for_preview():
    """The authored scene uses moody, low-key lighting matching the app's
    dark aesthetic (meant to be seen through the app's tuned exposure /
    bloom / tone-mapping pipeline). For a plain QA render, that reads as
    near-black. Boost it here, in the throwaway preview render only --
    the saved .blend keeps its original authored light levels."""
    for light in bpy.data.lights:
        if light.type == "SUN":
            light.energy *= 1.5
        else:
            light.energy *= 2.5
    if bpy.context.scene.world:
        bg = bpy.context.scene.world.node_tree.nodes.get("Background")
        if bg:
            bg.inputs[1].default_value = 0.35
    bpy.context.scene.view_settings.view_transform = "Standard"
    bpy.context.scene.view_settings.exposure = 0.5


def render_room(room_key, filename):
    center_z = ZONES[room_key]
    cam_pos_three = (0, 1.7, center_z + CAMERA_OFFSET_Z)
    look_at_three = (0, 1.5, center_z - 1)

    cam_data = bpy.data.cameras.new(f"PreviewCam_{room_key}")
    cam_data.lens_unit = "FOV"
    cam_data.angle = math.radians(50)
    cam_obj = bpy.data.objects.new(f"PreviewCam_{room_key}", cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)
    cam_obj.location = to_blender(*cam_pos_three)
    look_at(cam_obj, to_blender(*look_at_three))
    bpy.context.scene.camera = cam_obj

    scene = bpy.context.scene
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 800
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = os.path.join(OUT_DIR, filename)

    try:
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    except Exception:
        scene.render.engine = "BLENDER_EEVEE"

    bpy.ops.render.render(write_still=True)
    print(f"Rendered {filename}")

    bpy.data.objects.remove(cam_obj, do_unlink=True)
    bpy.data.cameras.remove(cam_data)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    boost_lighting_for_preview()
    for room_key in ("painting", "kitchens", "bathrooms", "flooring", "renovation"):
        render_room(room_key, f"{room_key}.png")
    print("Done.")


if __name__ == "__main__":
    main()
