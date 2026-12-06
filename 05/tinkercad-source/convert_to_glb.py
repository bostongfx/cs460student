"""Run with Blender --background --factory-startup --python <this file>."""
from pathlib import Path
import bpy

source = Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
# Tinkercad OBJ is Z-up, as is Blender. glTF export handles the Y-up conversion.
bpy.ops.wm.obj_import(filepath=str(source / 'tinker.obj'), forward_axis='Y', up_axis='Z')


def linear(value):
    return value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4


for material in bpy.data.materials:
    if not material.name.startswith('color_'):
        continue
    # Tinkercad's material name stores the original 24-bit sRGB color as an integer.
    # Match that color instead of interpreting the MTL's RGB numbers as linear light.
    packed = int(material.name.removeprefix('color_'))
    rgb = [linear(((packed >> shift) & 255) / 255) for shift in (16, 8, 0)]
    material.diffuse_color = (*rgb, 1)
    for node in material.node_tree.nodes:
        if node.type == 'BSDF_PRINCIPLED':
            node.inputs['Base Color'].default_value = (*rgb, 1)

bpy.ops.export_scene.gltf(
    filepath=str(source.parent / 'FlowerBouqet-colored.glb'),
    export_format='GLB',
)
