# Model Molder

### A 3D sculpting, warping, and 3D printing studio in your browser

![Model Molder Screenshot](screenshots/main-view.png)

# Description

Model Molder is a web-based 3D sculpting and deformation playground built with Three.js. It was heavily inspired by the Super Mario 64 title screen. You can grab, stretch, poke, and melt 3D models in real time using spring-damper physics, or switch over to permanent clay sculpting to create your own shapes and export them for 3D printing.

You can jump right in with the built-in Default Cat model, or drag and drop your own ".glb", ".gltf", ".fbx", ".obj", or ".zip" files straight into the browser window.

# Usage

You can try out the live site [here](https://chau-2.github.io/cs460student/FINAL/ModelMolder.html).

### Controls

- **Left-Click + Drag on Model:** Stretch, sculpt, or shoot a Poke Ball depending on the active tool.
- **Right-Click + Drag (or drag the background):** Rotate the camera around the model.
- **Scroll Wheel:** Zoom in and out.
- **Drag & Drop File:** Drop a ".glb", ".gltf", ".fbx", ".obj", or ".zip" file anywhere on the page to load your own model.

### Keyboard Shortcuts

- **Space:** Pin your current stretch or clay sculpt edits as the new resting pose.
- **E:** Switch between **Elastic Boing** mode and **Clay Sculpt** mode.
- **Z:** Undo your last sculpt or warp action.
- **R:** Reset the model back to its original shape.
- **M:** Mute or unmute sound effects.

### What You Can Do

- **Elastic Boing & Clay Sculpt:** Pull vertices around like rubber with adjustable Bounciness and Damping sliders, or permanently mold the mesh using Grab, Inflate, and Smooth brushes.
- **Poke Ball & Melt Mode:** Launch bouncy balls that dent the model and send a Jell-O ripple through the surface, or turn on Melt mode to watch the model droop and puddle onto the floor under gravity.
- **Pin & Unpin:** Hit **Space** while holding a stretch to freeze it in mid-air, or lock in your Clay Sculpt changes before switching back to Elastic Boing.
- **Warp Presets & Expressions:** Apply one-click warps (Chubby, Tall Top, Big Chin, Pancake, Conehead, Ultra Wide, Wavy Warp) and facial expressions (Happy, Shocked, Wink, Sleepy, Crying, Love).
- **Clay Filter & Anaglyph 3D:** Toggle a matte, hand-molded clay texture over any model's original colors, or turn on Red/Cyan 3D glasses mode.
- **3D Print Export:** Check if your mesh is printable, scale it to a target size in millimeters, and export ".stl" files for 3D printing, ".glb" models, or ".png" screenshots.

# Visuals

## Elastic Boing & Pinning

![Elastic Boing Demo](screenshots/elastic-boing.png)

## Clay Filter & Sculpting

![Clay Filter Demo](screenshots/clay-filter.png)

## Poke Ball Jell-O Ripple

![Poke Ball Demo](screenshots/poke-ball.png)

# Common problems and solutions

1. **Q:** I uploaded a ".zip" or ".glb" model I found online, and it looks huge, tiny, or off-center. How do I fix it?
   **A:** Use the **Import Scale** slider or click **Optimize** in the **Model Options** panel to automatically scale and recenter the model.
2. **Q:** When I switch from Clay Sculpt back to Elastic Boing, I want the model to bounce around my new sculpt instead of snapping back to the original face. How do I do that?
   **A:** Press **Space** (or click **Pin (Space)** in the Warp Physics panel) to lock your sculpted shape as the new resting pose. Click **Unpin** whenever you want it to spring back to the original model.

# Authors and acknowledgment

This project was made for **CS460 - Computer Graphics** at the University of Massachusetts Boston ("CS460.org"). Special thanks to Professor Daniel Haehn and the CS460 staff for teaching the graphics concepts behind this project (like 3D transformations, lighting, shaders, raycasting, and mesh geometry) and for inspiring the project.

Google Antigravity was used to generate and iterate on the bulk of the codebase, alongside guidance from the open-source Three.js and Web Audio documentation and loader examples ("GLTFLoader", "FBXLoader", "OBJLoader", "STLExporter", and "JSZip").
