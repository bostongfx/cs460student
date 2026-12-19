# VowScape — CS460 Final Project Plan

**Working title:** VowScape: Design the Day, Bring It to Life  
**Framework:** Three.js with JavaScript, HTML, and CSS  
**Planning date:** November 27, 2026  
**Fast Forward:** December 1, 2026  
**Final delivery target:** December 17, 2026

This is a project proposal and implementation guide. Features described as planned are not yet implemented. Follow any additional rubric or submission instructions provided in class or Canvas.

## 1. Project vision

VowScape is an interactive browser-based 3D wedding design experience. Users customize an outdoor ceremony garden, arrange furniture and decorations, and enter a connected glass-and-ivory reception pavilion. The planned character system will let users add guests and start a dancing celebration inside the pavilion.

The central experience is a visible transformation: an empty or preset garden becomes a personalized wedding, followed by a camera transition into an indoor animated celebration.

### Proposed project description

> VowScape lets users design and explore a wedding venue in 3D. Users place tables, chairs, flowers, and ceremony decorations, customize colors and lighting, discover a connected glass-and-ivory pavilion behind the garden, and bring its indoor reception to life with animated guests. The project applies object picking, hierarchical transformations, materials, lighting, skeletal animation, skinning, and quaternion interpolation using Three.js.

### Intended audience

People who enjoy imagining wedding spaces and experimenting with layout, color, and atmosphere. This is a creative graphics project, not a professional capacity, accessibility, or construction planning system.

## 2. Scope and priorities

The first release uses one connected wedding venue with two areas: an outdoor ceremony garden and an indoor reception pavilion. Both are assembled in the same Three.js scene. The current visual layout is the retained baseline; additional standalone venues and large crowds are extensions.

| Priority | Features |
| --- | --- |
| Essential: venue | Orbit/zoom camera, ground and aisle, ceremony arch, tables with chairs, flowers, shadows, connected pavilion, entrance picking, indoor/outdoor camera transitions |
| Essential: editor | Add, select, move, rotate, remove, and reset supported objects |
| Essential: appearance | Linen and flower colors, daylight/evening lighting |
| Essential: characters | At least one compatible rigged character with an idle state and a dance animation; add/remove and place a small number of guests |
| Essential: animation demonstration | Working skinning, controllable playback, and a deliberate quaternion SLERP example that can be explained |
| Target polish | Two compatible dance clips, smooth idle/dance transition, independent guest timing, skeleton display, short camera preview |
| Stretch | Layout save/load, screenshot export, additional character styles, music, more decorations, AR |

A single character style with outfit-color variations is an acceptable first guest collection. Different character meshes and additional dances follow only after the complete workflow works.

## 3. Current prototype and prior experience

`index.html` in this folder is a procedural Three.js prototype of the connected garden and reception pavilion. The garden contains an aisle, arch, ceremony chairs, four table arrangements, centerpieces, borders, trees, and string lights. Behind and to the right sits a glass-and-ivory pavilion with warm windows, a pitched roof, pendant lights, and the indoor 6 × 6 dance floor. A stone path connects the areas; the former outdoor floor is lawn with a floral accent.

Working controls include orbit/zoom, garden pan, linen/flower colors, daylight/evening switching, reset view, and an exterior overhead layout view. Clicking the pavilion entrance or **Enter reception** animates the camera to an interior cutaway. **Return to garden** restores the exterior and building shell. Roof and front facade hide indoors, while side and rear windows remain visible. Indoor pan is disabled and camera limits change for the reception view.

Browser verification on November 27 confirmed that the garden renders, linen and flower controls update colors, and daylight/evening lighting switches. Orbit/zoom input, reset, and the new overhead layout control were exercised. No browser warnings or errors were recorded during the check. Pavilion exterior/interior rendering, entrance raycast clicking, button entry/return, and evening lighting were also verified. The narrow-screen layout was visually inspected; wider viewport and additional device checks remain. It does not yet implement object editing, guests, skinning, or dancing.

| Previous work | Existing technique | VowScape application |
| --- | --- | --- |
| `../01/` | XTK scene and Three.js bonus cube | Scene, camera, renderer, render loop |
| `../02/` | Cube bouquet, animated petals and stems, color controls, add/remove/reset | Reusable objects, interface controls, procedural motion |
| `../03/` | Raycasting to a plane, Shift-click creation, resizing, OrbitControls | Selecting decorations and placing them on the ground |
| `../05/` | GLB loading, Blender-edited bouquet, lighting/material controls, quaternion rotation | Imported decorations, character loading, appearance and rotation transitions |

Reuse the techniques in organized modules. Do not merge entire homework pages into one script. Evaluate the existing bouquet as a centerpiece asset after checking its size, orientation, geometry complexity, and appearance.

## 4. Tools and frameworks

| Tool | Purpose | Notes |
| --- | --- | --- |
| Three.js | Real-time scene rendering and animation | Continue with the prototype's pinned `0.170.0` initially; keep core and addons on the same release |
| JavaScript ES modules | Application state, controls, object management, animation | No React or separate game engine required |
| HTML/CSS | Toolbar, object library, color inputs, status and help | Keep the graphics scene central |
| Blender | Prepare meshes, materials, skeletons, skin weights, and animation exports | Existing prepared assets can reduce modeling work |
| GLB/glTF | Deliver models and compatible animation clips to the browser | GLB is convenient for packaging models and textures together |
| Git/GitHub | Milestone commits and source tracking | Commit only reviewed project files |
| GitHub Pages | Static hosting | Verify published paths and external imports |
| Local HTTP server | Load modules/assets during development | Serve the student repository; do not rely on opening HTML as a local file |
| Browser developer tools | Diagnose loading errors, inspect performance and console | Check before calling a milestone complete |

No backend, database, paid service, or additional animation framework is needed for the core project. Asset libraries are optional sources, not runtime dependencies. This plan uses the existing student repository and local prototype; it does not require separate Sites hosting.

### Three.js components

| Component | Planned responsibility |
| --- | --- |
| `Scene`, `PerspectiveCamera`, `WebGLRenderer` | Render the connected garden and pavilion |
| `Group`, `Object3D`, primitive geometries | Organize tables, chairs, flowers, and placement roots |
| `MeshStandardMaterial` | Surface color, roughness, and metalness |
| Hemisphere/directional/point lights | Ambient illumination, sunlight, reception glow |
| `OrbitControls` addon | Camera orbit, pan, and zoom |
| `Raycaster`, `Vector2`, `Plane` or a floor mesh | Pavilion entrance picking, planned object selection, and area-specific floor placement |
| `GLTFLoader` addon | Load decoration and animated character assets |
| `Bone`, `Skeleton`, `SkinnedMesh` | Represent skeletons and deform character surfaces |
| `AnimationClip`, `AnimationMixer`, `AnimationAction` | Play, loop, pause, speed-adjust, and blend animations |
| `Quaternion` and SLERP methods | Interpolate rotations smoothly |
| `SkeletonHelper` | Show a character's bones for demonstration |
| `SkeletonUtils.clone` addon | Duplicate skinned characters with correctly associated bones |
| `Box3` | Assess imported asset dimensions and placement footprints |

`TransformControls` is an optional editor upgrade. Start with click-to-place and rotation buttons so camera and object input remain understandable.

## 5. Rendering and assembling the venue

The venue is a scene assembled from meshes, not necessarily a single imported model.

1. Create the scene, camera, renderer, and lighting.
2. Build ground, paths, platform, and simple borders with primitive geometry.
3. Create reusable furniture and decoration groups.
4. Import selected detailed GLBs, such as flowers or an arch.
5. Normalize their scale and orientation and position them within the scene.
6. Update controls and animations each frame, then render the camera's view.

### Visual direction

Use a cohesive miniature garden style: sage greenery, ivory furniture, blush flowers, warm stone, and gentle evening illumination. The pavilion extends that palette with ivory framing, translucent warm-tinted glazing, and warm interior pendants. Favor readable silhouettes and restrained texture detail. The existing prototype establishes the starting palette.

### Planned scene hierarchy

```text
Scene
├── Venue shell: ground, aisle, platform, garden borders
├── Decorations
│   ├── Table arrangement root
│   │   ├── Table
│   │   ├── Chairs
│   │   └── Centerpiece
│   ├── Ceremony chair-row roots
│   ├── Arch root
│   └── Flower arrangement roots
├── Connecting stone path
├── Reception pavilion
│   ├── Fixed floor, window panels, ivory framing
│   ├── Roof and front facade: hidden in interior view
│   ├── Entrance / reception plaque: clickable
│   ├── Indoor dance floor
│   └── Guest placement roots (planned)
│       └── Animated character: skeleton + skinned meshes
├── Selection indicator / optional skeleton helpers
├── Lighting
└── Camera
```

The garden and pavilion shells stay fixed. The pavilion is discoverable while orbiting outside and is not a separate loaded level. Supported decoration roots and guest roots are editable. Separating a guest's placement root from its animated skeleton lets users reposition the guest without fighting animation tracks.

## 6. Object collection and editing

| Object | First implementation | User controls |
| --- | --- | --- |
| Reception table set | Round table, chairs, and centerpiece grouped together | Add, move, rotate, remove; change linen |
| Ceremony chair row | Several chairs grouped in one row | Add, move, rotate, remove |
| Flower arrangement | Procedural flowers first; optional bouquet GLB later | Add, move, rotate, remove; change palette |
| Ceremony arch | Primitive frame and flowers first | Move, rotate; flower palette |
| Pavilion | Fixed glass-and-ivory building connected to the garden | Click entrance; enter/return camera controls |
| Dance floor | 6 × 6 tiled wooden floor inside the pavilion | Fixed initially; appearance changes optional |
| Guests | Compatible animated character asset | Add, place, rotate, remove; playback controls |

### Selection and placement flow

1. Choose an object from the sidebar. It appears at a known starting position.
2. Click an object to select its editable root. Highlight it with a ring or bounding indicator.
3. Press **Move**, then click the floor to place it.
4. Use **Rotate left/right** buttons for predictable orientation changes.
5. Press **Remove selected** to delete it, or cancel the active move.
6. Provide separate **Reset view** and **Reset venue** actions.

A raycast may hit a chair leg or flower petal. Walk up the object's hierarchy to identify the registered editable root. Ignore interface clicks, and distinguish a click from a camera drag. Suspend camera interaction during an active object manipulation when necessary.

Keep placement inside the active area: garden objects on the garden ground and dancing guests on the pavilion floor. Account for the pavilion floor height when positioning guest roots. Keep paths and the entrance clear. Full collision simulation is outside the first scope; use clear footprints, spacing guidance, or simple overlap feedback if time allows. Avoid unlimited object creation by setting modest, visible limits after performance testing.

## 7. Appearance and lighting

Provide direct linen/flower color controls and a few named coordinated palettes. Initially, palette changes can affect all supported linens or flowers; per-object material editing is a later improvement.

Daylight uses bright environmental fill and a directional light. Evening reduces that illumination, changes the background, and emphasizes warm reception lights. Visible string-light bulbs can use emissive materials; a small number of actual lights illuminate nearby objects. An emissive surface alone does not light its surroundings in this renderer.

Use shadows selectively. Avoid adding a shadow-casting point light to every bulb. Shared materials are useful for global palettes; clone a material when an individual guest or object needs its own color.

## 8. Characters, skinning, and SLERP

### Terminology

- **Mesh:** the visible surface made from vertices and triangles.
- **Rigging:** creating a skeleton and controls and preparing the character for animation.
- **Skinning:** calculating how the mesh follows the skeleton, using bone influences and weights on each vertex.
- **Keyframes:** recorded values or poses at specified times.
- **Quaternion:** a representation of 3D rotation.
- **SLERP:** spherical linear interpolation between quaternion rotations; pronounced similarly to “slurp.”
- **Animation clip:** a stored sequence such as idle or dance.
- **Animation blending:** mixing or transitioning between clips.

These concepts work together. SLERP fills in rotational poses between endpoints; it does not generate choreography. Skinning deforms the surface as bones move. Clip blending transitions between motions and is distinct from interpolation between two quaternion keyframes.

### Intended character workflow

1. Obtain or prepare one appropriately licensed rigged character.
2. Confirm it has skin weights and an idle and dance clip, or author compatible clips in Blender.
3. Export a GLB containing the character and required animations.
4. Load with `GLTFLoader`; inspect the actual animation names and tracks.
5. Create an `AnimationMixer` for the character and actions for the supported clips.
6. Update the mixer using elapsed frame time in seconds, then render.
7. Add play/pause and dance-speed controls.
8. Use action crossfades for idle-to-dance transitions when both compatible clips are available.
9. Add a skeleton visibility toggle for explaining the animation system.

Three.js provides playback and deformation tools; it does not automatically create a rig, correct skin weights, or invent a dance for an arbitrary static model.

### A deliberate SLERP demonstration

Add a small **Pose demo** control that pauses the selected character's mixer and interpolates one shoulder between two saved quaternion poses over a fixed duration. This makes the technique observable and explainable. Restore its pose and animation state when leaving the demo.

Do not let a mixer and manual pose code overwrite the same bone in the same frame. Another suitable use is smoothly rotating a selected decoration from its starting orientation to a target orientation. The existing assignment `05` quaternion approach is a useful reference.

### Multiple guests and dance variation

Begin with one guest, then test four. Clone skinned characters using `SkeletonUtils.clone` and give each guest independent animation state. Use separate mixers for simple independent playback. Share geometry/textures where appropriate; keep outfit materials independent when recoloring.

Variation can come from different clip selections, starting offsets, orientation, and modest speed differences. Additional character appearances can reuse a compatible rig. A dance from an unrelated skeleton may require retargeting; compatible bone names, proportions, and rest poses cannot be assumed. Prefer clips exported for the same rig first.

Use in-place dances to keep guests on the floor. Root-motion clips can move a guest outside its assigned position and need preparation or explicit handling. Walking to seats, partner choreography, and crowd navigation are outside the first scope.

### Guest controls

- Add/remove a guest and select its location and facing direction.
- Start/pause dancing globally; per-guest controls are a later refinement.
- Adjust playback speed.
- Choose among verified compatible dances when available.
- Change supported outfit colors.
- Show/hide skeleton for demonstration.

## 9. Design mode and reception mode

**Garden exploration and design:** the current prototype lets users explore and customize colors outside. Planned editing will add furniture and decoration placement. Users discover the pavilion in the background and enter by clicking its doorway/sign or the sidebar button.

**Pavilion exploration and guest placement:** the current entry transition reveals an interior cutaway with its reserved dance floor. Planned guest placement will happen inside this space, with guests idle or paused while positioning them.

**Party playback (planned):** inside the pavilion, preserve the layout, hide editing indicators, offer evening lighting, and start the guests' dances. Allow free viewing or an optional camera tour. Exiting reception restores normal editing controls and a predictable playback state.

Entering the pavilion currently changes the camera and building visibility only; it does not start dancing or automatically switch the lighting. Keep location (garden/pavilion), lighting, and animation playback as separate states. Returning outside restores the shell and garden camera controls. Keep animation pause independent from location so the UI remains understandable. Music is optional: if added, use licensed audio, a mute/volume control, and explicit user-triggered playback. Do not claim beat synchronization unless it is implemented.

## 10. Camera preview

The current prototype already interpolates camera position and orbit target for entry/return. This transition is distinct from the planned automatic presentation tour. Start that tour with a short, repeatable path showing the garden, pavilion entrance, and indoor dance floor. Interpolate camera position along a path and maintain a controlled look-at target; use quaternion interpolation where an orientation transition needs it.

Disable OrbitControls while the tour owns the camera. Provide **Stop preview**, restore controls afterward, and avoid camera paths through furniture. The tour is a presentation feature, not a substitute for interactive exploration.

## 11. Assets and preparation

| Asset | Initial source/strategy | Acceptance checks |
| --- | --- | --- |
| Ground, aisle, tables, chairs, borders | Procedural Three.js geometry | Correct scale, grouping, and readable appearance |
| Flowers | Procedural first; evaluate existing `05` bouquet | Mesh complexity, orientation, floor removal, visual quality |
| Arch | Procedural prototype; Blender refinement optional | Suitable dimensions and pivot |
| Pavilion | Existing procedural shell, glazing, roof, lights, entrance plaque | Exterior silhouette, window transparency, interior visibility, camera transition |
| Character | Prepared rigged model or Blender-created model | License, skeleton, skin weights, usable materials |
| Idle/dance clips | Same rig as character | Loop continuity, clip names, no unwanted root motion |
| Audio | Optional licensed track | Usage rights and user-controlled playback |

### Blender export checklist

- Set a consistent scale and orientation and inspect transforms.
- Put editable object origins at useful pivots; place furniture relative to the floor.
- Remove unrelated geometry and unused content.
- Check material/textures and reduce excessive geometry or texture sizes.
- For characters, inspect the rest pose, weights, and deformation at elbows/knees.
- Ensure intended clips are actually included in the export; Blender actions/NLA export settings affect this.
- Export GLB, then test the exported file in our actual pinned Three.js version.

Record the creator, source URL, license, modifications, and required attribution for every external asset. Record AI assistance and reused code according to course policy. Inspiration is not permission to reuse DDDANCE.PARTY's code, models, or audio.

## 12. Proposed source organization

Refactor the current single-file prototype gradually as features are added.

```text
vowscape/
├── index.html
├── styles.css
├── PROJECT_PLAN.md
├── README.md
├── CREDITS.md
├── js/
│   ├── main.js             # Startup, shared state, frame loop
│   ├── scene.js            # Renderer, camera, garden shell, lights
│   ├── pavilion.js         # Building, interior, entry/return transitions
│   ├── decorations.js      # Object factories and asset loading
│   ├── editor.js           # Picking, placement, rotation, selection
│   ├── guests.js           # Character loading, cloning, mixers
│   ├── animation.js        # Playback, transitions, SLERP demo
│   ├── tour.js             # Camera path and preview state
│   └── ui.js               # DOM controls and status messages
└── assets/
    ├── models/
    ├── textures/
    └── audio/              # Only if used
```

Track editable objects with an ID, type, root group, and supported customization settings. Track guests with their placement root, mixer, actions, and playback state. Use relative asset paths suitable for a GitHub Pages project subdirectory.

## 13. Implementation milestones

The dates below are proposed work targets, not additional course requirements. Adjust them around other assignments.

| Target | Work | Definition of done |
| --- | --- | --- |
| Nov 28–29 | Retain verified garden/pavilion baseline; test one candidate animated character early | Existing rendering and entry/return remain stable; character asset loads and plays a clip |
| Nov 30 | Prepare Fast Forward scene and narration | Capture readable prototype footage; distinguish working and planned features |
| Dec 1 | Fast Forward presentation | Explain concept, interaction, technical approach, and remaining work within course time limit |
| Dec 2–5 | Build object library and layout editor | Add/select/move/rotate/remove/reset work on supported groups |
| Dec 6–9 | Integrate guests and animation | Place guest; idle/dance playback; skinning; SLERP demonstration; small crowd test |
| Dec 10 | Present available progress | Show verified features and identify remaining work; confirm presentation details with class instructions |
| Dec 11–13 | Connect party playback to the existing pavilion; refine transitions and add camera preview | Full garden-to-indoor-celebration flow works |
| Dec 14–16 | Fix issues, optimize, publish, prepare report/video and credits | Published build verified; deliverables match rubric |
| Dec 17 | Final delivery | Submit required project and report through the course's specified process |

Test a rigged asset early even while the editor is unfinished. Character compatibility is a larger uncertainty than creating primitive tables.

## 14. Fast Forward plan

The public syllabus describes project-plan presentations of two minutes or less. A 60–90 second animated concept trailer can fit within that limit, subject to any additional class instructions.

| Time | Visual | Message |
| --- | --- | --- |
| 0–8 sec | Empty garden | “What if you could step into your wedding vision?” |
| 8–25 sec | Furniture and flowers appear | Introduce VowScape and layout customization |
| 25–40 sec | Linen/flower palette changes | Show personalization |
| 40–60 sec | Discover pavilion, enter, reveal warm interior and guests if ready | “Design the ceremony outside, then enter the celebration.” |
| 60–75 sec | Camera movement through venue | Show the intended atmosphere |
| 75–90 sec | Title and concise technical plan | Three.js, picking, transformations, skinning, SLERP |

Use actual prototype footage wherever possible. Mark mockups and unimplemented guest animation as planned features. Avoid spending the entire development window on trailer production.

## 15. Verification and performance

### Functional checks

- Open through HTTP and later HTTPS hosting; check console and missing assets.
- Orbit, pan, zoom, resize, and reset the camera.
- Add each supported object; select nested meshes and confirm the correct group is edited.
- Move and rotate groups without detaching chairs or centerpieces.
- Ensure camera dragging and interface clicks do not trigger unintended placement.
- Delete/reset cleanly, including guest mixers and selection indicators.
- Change colors and lighting without accidentally recoloring unrelated objects.
- Verify dance playback, pause, speed, loop, and independent cloned skeletons.
- Verify pose demo ownership and smooth return to animation.
- Click the pavilion entrance and use entry/return buttons repeatedly; camera drags must not accidentally enter.
- Check roof/front-facade visibility, indoor limits, garden pan restoration, and resize in both areas.
- Verify party playback independently from location and lighting once implemented.
- Start/stop the planned camera preview repeatedly.
- Test loading failures and provide readable status messages.
- Verify published relative paths and all imported assets.

### Performance approach

Target a responsive experience on the presentation laptop; measure before promising a fixed frame rate. Limit guest/object counts, cap renderer pixel ratio, reuse suitable geometry/materials, reduce oversized assets, and use a small number of shadow-casting lights. Release guest animation references and owned GPU resources when appropriate; do not dispose shared resources still in use.

Watch for animated characters disappearing at camera angles because their bounds do not reflect their poses. Test animation bounds/culling and apply an appropriate bounds update strategy if needed.

Prefer practical browser checks at each milestone. Add automated tests only where meaningful state logic warrants them.

## 16. Main risks and fallback decisions

| Risk | Plan |
| --- | --- |
| Character rig or clips are incompatible | Use one model with animations made for its own skeleton |
| Character asset preparation takes too long | Use a small, simple rigged character; keep a procedural dancer as a visual fallback, clearly distinguish rigid-part motion from skinning |
| Editor becomes difficult | Keep floor click-to-place and rotation buttons before implementing drag gizmos |
| Scene runs slowly | Reduce guests, detail, texture sizes, and shadow complexity |
| Bouquet is too heavy or visually unsuitable | Retain procedural flowers; optimize/import bouquet only if it improves the scene |
| Time becomes tight | Preserve one venue, reliable editing, one skinned dance, and a clear interpolation demo; defer extras |

## 17. Final deliverables

Confirm the exact rubric and submission form before final submission. Proposed project materials are:

- Working browser application with a published link.
- Source code and a concise setup/use README.
- Final report explaining graphics techniques, implementation choices, limitations, and contributions.
- Screenshots and a short demonstration recording.
- Asset/code/AI-assistance credits.
- Fast Forward presentation or video in the required format.

## 18. Learning outcomes to explain during presentation

1. How meshes, materials, cameras, and lights form the scene.
2. How raycasting maps a click to selection or ground placement.
3. How grouped transformations keep furniture arrangements together.
4. How rigging and skin weights allow a character mesh to bend.
5. How keyframes and quaternion SLERP produce intermediate rotations.
6. How animation clips, mixers, and crossfades control guest behavior.
7. How performance and scope decisions keep the browser experience usable.

## 19. Resources

Use examples as references and verify APIs against the pinned project release. Current online examples may use newer APIs than Three.js `0.170.0`.

### Course and inspiration

- [CS460 syllabus](https://cs460.org/syllabus.pdf): public timeline, Fast Forward limit, and course policies. The public syllabus lists December 1 Fast Forward and December 17 final project/report delivery; confirm additional instructions in class or Canvas.
- [Lecture 19 — quaternion rotations, SLERP, skinning, and rigging](https://slides.com/haehn/cs460_lecture19#/59).
- [DDDANCE.PARTY](https://dddance.party/): inspiration for character movement and playful interaction.
- [Creator's DDDANCE.PARTY description](https://fuzzywobble.com/projects/dddance_party/): describes bone modulation and body-part scaling. This does not establish every detail of the current site's implementation.

### Official technical references

- [Three.js documentation](https://threejs.org/docs/).
- [Three.js animation system](https://threejs.org/manual/pages/animation-system.html): clips, mixers, actions, and blending.
- [SkinnedMesh](https://threejs.org/docs/pages/SkinnedMesh.html): skeleton-based deformation and skin attributes.
- [Quaternion](https://threejs.org/docs/pages/Quaternion.html): rotations and SLERP.
- [Three.js skinning/morphing example](https://threejs.org/examples/webgl_animation_skinning_morph.html): animation playback and transitions.
- [Official example source](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_animation_skinning_morph.html): inspect with release-version differences in mind.
- [Blender manual](https://docs.blender.org/manual/en/latest/): modeling, armatures, weight painting, animation, and glTF export guidance.
- [GitHub Pages documentation](https://docs.github.com/en/pages): deployment setup and project-site paths.

## 20. Immediate next steps

1. **Complete:** visually verify the garden and connected pavilion; record rendering checks and remaining device coverage.
2. **Complete:** retain the 22 × 24 garden and connected pavilion layout, with the 6 × 6 dance floor indoors. Keep this visual baseline for now.
3. **Next:** test one licensed rigged character and compatible dance clip for the pavilion floor.
4. Capture the first scene for the Fast Forward.
5. Build the editor around grouped table arrangements and flowers.
6. Integrate the verified character, skinning demonstration, and explicit SLERP pose control.
7. Expand to a small reception and complete the full design-to-celebration flow.

## 21. Venue layout checkpoint — November 27, 2026

Historical checkpoint: section 20, steps 1 and 2 were completed for the initial prototype. The outdoor dance-floor placement below was superseded by section 22; it is preserved here only to explain the earlier screenshot.

- Garden footprint: 22 × 24 scene units (approximately meters for consistent modeling, not a certified venue plan).
- Ceremony platform: 6 × 3.5, near the back at z = -8.
- Aisle: 2.3 × 9, ending before the reception dance floor.
- Dance floor: 6 × 6 usable tiled area, centered at (0, 0, 5), with a slightly larger wood border. Reserved for future guests; no characters are implemented yet.
- Four table sets: centers at x = ±6 and z = 1 or 6, clear of the dance floor.
- Aisle flowers stop before the dance floor. Ceremony chairs face the arch; reception chairs face their tables.
- Camera framing adapts to screen proportions. Narrow screens put the controls below the scene. A Layout view button shows an overhead plan.

Verification: inspected daylight, evening, changed linen/flower colors, and overhead spacing in the browser. Camera drag/scroll and reset actions were exercised. Saved `venue-preview.png` as a visual checkpoint. Object placement remains a future editor milestone; current positions are defined in code.

## 22. Connected reception pavilion — November 27, 2026

This layout revision supersedes the central outdoor dance-floor position in section 21. The 6 × 6 dance floor now sits in a glass-and-ivory pavilion centered at (8, 0, -18), behind and to the right of the ceremony garden. A stone path connects the garden to its entrance. The former outdoor floor area returns to lawn with a small floral accent.

The pavilion has ivory framing, translucent warm-tinted window panels, a pitched roof, pendant bulbs, and a warm interior light. Click its entrance/plaque or use **Enter reception** to transition the camera to the reception view. **Return to garden** restores the outside overview. Roof and front facade are hidden in reception view to provide a cutaway; side and rear windows remain visible. Indoor pan is disabled and orbit/zoom limits differ from the garden. This is a staged interior camera view, not a first-person walking/collision system.

Verified in the browser: exterior and interior render, entrance raycast click works, button entry and return work, and evening lighting works. No warnings/errors were observed in the initial pavilion console check. Character animation remains a future milestone; the room currently reserves its floor for guests. Saved pavilion-interior.png and pavilion-exterior.png as visual checkpoints.
