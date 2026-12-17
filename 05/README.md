# CS460 Assignment 5

The code deliverables are ready in this folder:

- `index.html` loads `poly.glb` and `edited.glb` side-by-side with Three.js, OrbitControls, AnaglyphEffect, Tweakpane controls, normal visualization, material switching, quaternion/slerp rotation, and Stats.js.
- `ar.html` loads the TinkerCad scene and DigitalRealm asset on a Hiro marker.
- `ar.html` also displays the selected DigitalRealm water-well and mortar/pestle PNG previews as image planes when Hiro is detected.
- `webgpu.html` loads `poly.glb` with Babylon.js WebGPU.
- `webgpu_bonus.html` applies a Babylon.js PBR metallic/roughness, clear-coat, emissive material to `poly.glb` with an environment texture.
- `UEFN_BONUS.md` documents the Fortnite/UEFN import and screenshot steps for `edited.glb`.
- `aframe-ar.js`, `patt.hiro`, and `camera_para.dat` are local AR.js runtime, Hiro marker, and camera calibration assets used by `ar.html`.

## Required local assets

Place the following files in this folder before testing:

```text
poly.glb          # original PolyCam export
edited.glb        # edited Blender glTF binary export
edited.stl        # edited Blender STL export
assignment.blend  # saved Blender scene
tinker_scene.glb    # TinkerCad scene for ar.html
DRE_PRM_AP01_02_sahel_water_well_Well_LOD0_fabrice_20260504.png # DigitalRealm water-well preview
DRE_PRM_AP01_04_Mortar_Pestle_LOD0_fabrice_20260812.png # DigitalRealm mortar/pestle preview
```

The assignment also requires evidence that cannot be generated in code: a PolyCam scan, Blender editing screenshots, a MakerSpace print photograph, an AR webcam screenshot, and (optionally) the UEFN bonus screenshot. Rename the exported files above or update the references in the HTML files if different names are used.

See [SUBMISSION_CHECKLIST.md](./SUBMISSION_CHECKLIST.md) for the completion status and remaining physical/submission steps.
