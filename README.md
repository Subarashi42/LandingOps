# Landing Ops v0.7

Browser landing simulator for damaged aircraft, with an aerodynamics lab. Five real fighters plus three
concept aircraft, a night hangar bay and a daylight military airfield, a landing analyzer with simplified
but real flight physics, a predicted landing path, six camera views, a modelled 3D cockpit for every aircraft with a live picture-in-picture view, and a
flow lab whose streamlines follow each aircraft's actual geometry.
Simulation only: simplified physics with approximate public aircraft figures.

## Run
```bash
npm install
npm run dev      # http://localhost:5173  (tools/models.html shows every model side by side)
npm test         # 57 tests: physics, runway rules, ground contact, cockpits, flow field (no browser needed)
npm run build    # static build in dist/
```

## What is new in 0.7 (cockpit and ground-contact pass)
### 3D cockpits
- A modelled interior for each of the eight aircraft, built procedurally from its own layout
  (`src/render/cockpit/layouts.js`): the F-15C's round gauges, the F-16C's reclined seat, side stick and ICP,
  the F/A-18E and F-22A glass panels, the F-35A panoramic display, and the concepts' own designs, including the
  C-4 two-crew flight deck with yokes, pedestal, overhead panel and side windows. Displays are live, drawn about
  12 times a second from the simulation; panel legends light up at night.
- The canopy is real geometry cut into the fuselage, with frame, bows, sill and glass, and the pilot figure is
  seen only from outside. The HUD symbology sits on each aircraft's combiner glass.
- **Cockpit viewport**: a picture-in-picture window renders the interior and the outside world live alongside the
  main camera, using the same renderer, scene and shadow maps (two passes, no second renderer). Drag inside it to
  look around, double-click or ⤢ for full screen, × or C to hide. Full-screen cockpit hides the panels and
  restores them on exit (F or Esc).
- Camera changes ease over 0.85 s relative to the moving aircraft (an instant cut for long jumps or with
  reduced motion).

### Ground contact
- `src/core/ground.js` places the aircraft from its actual tyre contact points (articulated struts, sag and
  tyre radius) instead of a fixed ride height, so no tyre or tail enters the ground at any pitch or bank and
  none floats. Belly landings rest on the lowest airframe point.
- The trajectory limits pitch to the tail-strike angle, levels the wings before touchdown and keeps attitude,
  height and speed continuous through touchdown and derotation. Gear wheelbases match the real aircraft.

### UI
- Cockpit toggle in the header, a cockpit bar (aircraft, Centre view, Exit cockpit) in full-screen cockpit,
  compact stat tiles while inside, and a condensed HUD in the viewport so it stays legible at that size.
- Layout checked at 1440, 1280, 1060, 820 and 390 px wide: the aircraft chip gives way to the toggles below
  1380 px, and on narrow screens the viewport and cockpit bar pin to the corner of the picture.

### Fixes
- Aircraft no longer clip through the runway or hangar floor at touchdown, in the flare or on belly landings.
- Fuselage lettering on the left side was mirrored; it now reads correctly from both sides.
- The predicted-path tubes and drop lines are no longer drawn through the cockpit view (the floor ribbon
  still guides it), and the stop-point ghost fades out as the aircraft arrives so it no longer tints it.
- The nose-gear taxi light and the C-4's HUD glass no longer bloom over the panel in the night hangar.

## What was new in 0.6 (airfield polish and fix pass)
### Airfield environment
- **Terrain**: graded base with drainage swales and culverts, rolling countryside with hedgerow-bounded fields,
  woods, farmsteads, a village, a highway and a power line; mown-grass stripes and world-space tone variation
  so nothing tiles visibly.
- **Runway**: weathered grooved asphalt keel with concrete ends, worn paint, rubber deposits and tyre marks in
  the touchdown zone, shoulders, gravel strips, overruns; distance-remaining signs, REIL strobes, localizer,
  barrier stanchions. Concrete is laid as 7.5 m slabs with per-slab tone and sealed joints.
- **Infrastructure**: maintenance hangars with gable roofs, door leaves and annexes; hardened shelters; a tapered
  control tower with glazed cab; fire station, admin blocks, warehouses, fuel farm with berm, water tower,
  comms mast, floodlights, fence with barbed wire, gate house and car parks. Nine parked jets on the ramp.
- **Lighting and atmosphere**: physical sky, sun shadows whose box follows the view, contact-shadow decals under
  buildings and parked jets, distance haze, a flat-based cumulus layer, smooth-shaded multi-lobe tree crowns.

### Fixes
- Terrain faces were culled (wrong winding), showing sky through the ground.
- Hangar Orbit/Top views now keep an aircraft still outside the door in frame; runway Top view no longer ends
  up below a high approach; camera near plane scales with distance (no z-fighting on runway paint).
- Runway scoring now accounts for crosswind close to the type's limit and for tailwind (with a caution).
- Texture clones were re-created on every runway rebuild (GPU memory growth); airfield is now built once and
  only the runway section is rebuilt when its length changes.
- Ghost aircraft no longer copies airflow streamlines; picking an aircraft keeps your runway/wind settings
  and clears the cable if the type has no hook; slider drags are coalesced into one recompute per frame;
  Space on a focused button no longer double-toggles play; spark light also shows when arrested/overrunning.
- Planform outlines are cached per type; hangar materials are disposed on rebuild.
- Verified with an automated sweep: 8 aircraft × both sites × every scenario × 6 cameras × 4 times, plus the
  flow lab, with no errors or NaNs.

## What was new in 0.5
### Aircraft
| | Length | Span | Height | Wing | Engines | Approach | Notes |
|---|---|---|---|---|---|---|---|
| F-15C Eagle | 19.43 m | 13.05 m | 5.63 m | 56.5 m² | 2 × F100 | ~132 kt, 12° AoA | twin vertical tails, box intakes, nose-high aerobraking |
| F-16C Fighting Falcon | 15.06 m | 9.96 m | 4.88 m | 27.9 m² | 1 × F110 | ~146 kt, 13° AoA | single fin, chin intake, LEX, tip rails, flameout if engine lost |
| F/A-18E Super Hornet | 18.31 m | 13.62 m | 4.88 m | 46.5 m² | 2 × F414 | ~132 kt, 8.1° AoA | big LEX, canted tails, carrier no-flare landing, 7.6 m/s gear |
| F-22A Raptor | 18.92 m | 13.56 m | 5.08 m | 78.0 m² | 2 × F119 | ~137 kt, 12° AoA | diamond wing, 28° canted tails, caret intakes, 2D nozzles |
| F-35A Lightning II | 15.70 m | 10.70 m | 4.38 m | 42.7 m² | 1 × F135 | ~148 kt, 12° AoA | chined body, DSI intakes, HMD symbology instead of a HUD |

Approximate public figures. Each aircraft is built from its own data in `src/core/aircraft.js`: lofted
fuselage cross-sections (superellipse stations: chined, boxy or round), wing/LEX/stabilator planforms with
dihedral, fins with cant, intakes, nozzles, gear, canopy tint and cockpit layout. The same data drives the
3D model, the flow solver, the plan silhouettes and the physics, so geometry and behaviour never disagree.
A test checks length, span and height against the published figures (within 3%).

### Flight physics (`src/core/analyzer.js`, `trajectory.js`)
- Approach speed from lift: V = √(2mg / ρ S CL), raised for wing/tail damage and engine loss.
- Engine loss: single-engine jets (F-16, F-35) flame out → steep 6° glide, no go-around; twins fly a
  single-engine approach with asymmetric drift.
- Approach and flare: each type flies its own glide slope and AoA (pitch = AoA − glide); land-based jets
  flare and float past the aiming point, the F/A-18 flies the carrier no-flare technique onto it.
- Ground roll simulated step by step: braking (μg × gear health) + aerodynamic drag (doubled while the
  F-15/F-16/F-22 hold the nose up to aerobrake) + reverse thrust + arresting systems.
- Crosswind: crab angle on approach, decrab before touchdown, weathervane drift, per-type limits.
- Head/tailwind change ground speed and roll distance.

### Landing sites
- **Hangar bay** (unchanged): bay arresting system, wall/roof clearances.
- **Airfield runway**: 2,700 × 45 m concrete runway (length adjustable) with FAA-style markings: piano-key
  threshold bars, designation numbers, centreline, 305 m aiming points, touchdown-zone bars to 914 m,
  edge stripes, overrun chevrons. Edge/threshold/end lights, ALSF approach lights with sequenced flashers,
  a PAPI that reads the aircraft's real glide angle, BAK-12 arresting cables 457 m from each end.
  Around it: parallel taxiway, high-speed exit, apron with parked F-15/F-16/F/A-18/F-22, hardened aircraft
  shelters, maintenance hangars, control tower, fire station, fuel farm, rotating radar, windsock (follows
  the wind sliders), perimeter road and fence, farmland, trees, hills, physical sky and sun shadows.
- Runway scoring: touchdown inside the zone, sink rate vs. that aircraft's gear limit, runway remaining,
  gear distance to the edge, crosswind limit, overrun → barrier. Optional hook engagement of the cables.
- Cameras adapt: orbit follows the jet outdoors, Tower is the real tower cab with a telephoto lens,
  Door becomes Threshold.

### Airflow
- Streamlines start on the surfaces they follow (fuselage rings, above/below the wing along the span,
  tips, LEX, tails, nacelles) instead of a rectangular slab, and are projected out of every solid part each
  step; a test checks no streamline point is ever inside any aircraft.
- Wingtip vortices from the lifting-line model; LEX vortices on the F-16 and F/A-18 that burst near stall.
- Past the stall onset, separated turbulent flow grows from the trailing edge forward; mild wake turbulence.
- Responds to airspeed, AoA (0–35°), sideslip; colour = local speed on one scale for lines, skin and slice.
- Surface speed colouring of the airframe, and a cross-flow slice plane with a polar grid.
- Live airflow in the landing sim (header toggle or A) at each aircraft's approach speed and AoA.
- Computed in a Web Worker (falls back to the main thread).

### Cockpit
- HUD per aircraft in the cockpit view: waterline, flight-path marker, pitch ladder, glide-slope line,
  speed/altitude boxes, heading tape, AoA bracket centred on that aircraft's approach AoA, PAPI readout.
- Instrument panel textures by generation: analog F-15C, hybrid F-16C, glass F/A-18E and F-22A, panoramic F-35A.

## Deploy
`npm run build` writes a static site to `dist/` with relative paths (`base: './'` in `vite.config.js`), so it can
be served from any folder. On Netlify: build command `npm run build`, publish directory `dist`.

## Controls
Keys 1–6 camera views, Space play/pause, O overlays, H panels, A live airflow, C cockpit viewport, F full-screen
cockpit (F or Esc to leave). Drag/scroll to orbit and zoom; in the cockpit, drag to look around.

## Layout
```
src/core/      aircraft.js analyzer.js trajectory.js ground.js flow.js flowjob.js   (pure, tested)
src/render/    models.js hangar.js airfield.js cameras.js view.js flowviz.js flowclient.js hud.js fx.js textures.js
src/render/cockpit/  layouts.js (per-aircraft data) interior.js shell.js kit.js displays.js index.js
src/ui/ui.js   controls, fleet, report, plan map, timeline, flow readouts
src/main.js    state, sites, lighting, render loop
src/flow.worker.js
test/          core, runway, ground, cockpit, flow
tools/models.html  model viewer
```
