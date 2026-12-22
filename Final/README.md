3D Car Showroom

CS460 Final Project - Fall 2026 - Jonathan Chery

My final project is a 3D car configurator that is fully customizable and runs within the browser! It is built with Three.js.
I got the idea to make this project because I had recently just bought a The car is a BMW M3 (G80) 6-speed manual in Dravit 
Grey with Kyalami Orange carbon bucket seats and black 826M wheels. The initial model with the color of the interior and exterior 
is my exact spec of the car so that is the default. You are allowed to rotate it, change the paint, wheels, calipers, window tint,
and seat color and there is a feature where you can sit inside of the car with a turnable radius for the interior of the car. 

LIVE DEMO: https://anonymousmisery.github.io/cs460student/Final/

TEASER: https://anonymousmisery.github.io/cs460student/Final/?teaser

FEATURES:

Exterior
 - Paint: real BMW colors (Dravit Grey, Isle of Man Green, Sao Paulo Yellow, Toronto Red, Portimao Blue, Brooklyn Grey, Skyscraper
   Grey, Alpine White, Black Sapphire, Frozen Portimao Blue, Frozen Pure Grey), plus a custom color picker
 - Finish: Gloss or Matte (Frozen)
 - Wheels: Black, Bronze or Chrome
 - Calipers: M Red, M Blue, Black or M Carbon Ceramic Gold
 - Window tint: slider from light to dark
Interior
 - Bucket seats: Black, Kyalami Orange, Silverstone, Yas Marina Blue or Tartufo, plus a custom color picker
 - Interior view: puts the camera in the driver's seat so you can drag to look around the cabin
Scene
 - Turntable: the car spins on a showroom platform, with adjustable speed
 - Lighting presets: Studio, Sunset and Night
 - Light controls: move the main light (X, Y, Z) and change its intensity
 - Reflections: environment map reflections on the paint, which can be turned off
 - Anaglyph 3D: red/cyan stereo mode for 3D glasses
 - Wireframe: shows the car's mesh just incase users are interested to see the structuring of the car model
 - Rotate 180°: flips the car around with quaternion slerp
My M3 Preset
 - One button sets everything back to my actual car: Dravit Grey (gloss), black wheels, M Red calipers and Kyalami Orange buckets!

CONTROLS:

 - Orbit around the car
 - Zoom
 - Pan
 - Look around inside
 - Leave the interior
 - Left click and drag
 - Scroll wheel
 - Right click and drag
 - Click Interior then drag
 - Click Exit Interior

TECH AND TOOLS USED: 
- Three.js : Scene, camera, renderer, lights, materials, turntable
- GLTFLoader + DRACOLoader : Loading the compressed car model
- OrbitControls : Camera movement, outside and inside the car
- RoomEnvironment + PMREMGenerator : Studio reflections on the paint and glass
- AnaglyphEffect : Red/cyan 3D mode
- Tweakpane : The control panel
- Stats.js : FPS counter
- glTF-Transform : Compressing the model before upload

LANGUAGES: JavaScript, HTML and CSS, all in one index.html. Every library loads from a CDN.

HOW TO USE IT:

Loading and scaling the model of the 3D M3, the car is loaded withGLTFLoader and DRACOLoader. 
Its bounding box is measured, then it's rotated, scaled to the real G80 length and I had the layout
made easier for me by using a template of the G80 M3 from sketchfab. Next was finding the cars parts
The model's materials have generic names (Material.001, Material.029). I found which material is 
the paint, wheels, calipers, seats and glass by highlighting each material one at a time, and mapped them in the code.

Interior screens. The dashboard screens and steering wheel inserts came in red in the original model, so the code sets 
them to gloss black to match a real G80.

Rotate 180 degrees The car sits on its own pivot inside the turntable group and with a button from the UI interface
the car will do a rotation with rapid speed and does it smoothly by using quaternion slerps. 
