# Landing Ops

**A browser-based landing simulator for damaged military aircraft, with a built-in aerodynamics lab.**

Choose an aircraft and damage it: shot-up wings, a dead engine, failed gear, overweight. Then put it down in
a tight night hangar bay or on a full daylight military airfield. The analyzer works out whether the landing is
survivable and flies the predicted approach, flare, touchdown and rollout in 3D. You can watch it from six
cameras or from a fully modelled cockpit.

Plain JavaScript, [Three.js](https://threejs.org) and [Vite](https://vitejs.dev). No game engine, no
backend, no assets to download: every model, texture and instrument is generated in code.

> Simulation only. The physics is simplified, and aircraft figures are approximate public data.

---

## Features

- **8 aircraft:** five real fighters (F-15C, F-16C, F/A-18E, F-22A, F-35A) and three concept aircraft
  (a strike jet, a heavy transport, a tilt-rotor VTOL), each with its own handling, limits and gear.
- **Landing analyzer:** approach speed from lift, damage and engine-out effects, glide slope and flare per
  type, a step-by-step ground roll, crosswind and tailwind, arresting systems, and a 0–100 score with a Clear / Marginal / Abort verdict.
- **Two sites:** a night hangar bay with an arresting system and wall/roof clearances, and a 2,700 m
  airfield runway with FAA-style markings, approach lighting, a working PAPI and BAK-12 cables.
- **3D cockpits:** a distinct interior for every aircraft, with live displays, a real canopy, and a HUD on
  the combiner glass.
- **Cockpit viewport:** a live picture-in-picture view of the cockpit alongside the main camera, which
  can be expanded to full screen.
- **Flow lab:** streamlines, surface speed colouring and a cross-flow slice from a potential-flow model
  built from each aircraft's real geometry, computed in a Web Worker.
- **Predicted path:** the full landing trajectory drawn in the scene, with a timeline you can scrub.

## Quick start

Requires Node 18 or later.

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # 57 tests, no browser needed
npm run build     # static site in dist/
npm run preview   # serve the build locally
```

`tools/models.html` shows every aircraft model side by side.

The build uses relative paths (`base: './'`), so `dist/` works from any folder or static host.

## Controls

| Key | Action |
|---|---|
| `1`–`6` | Camera: Orbit, Chase, Cockpit, Tower, Top, Door (Threshold on the runway) |
| `Space` | Play / pause |
| `C` | Toggle the cockpit viewport |
| `F` | Full-screen cockpit (`F` or `Esc` to leave) |
| `A` | Live airflow over the aircraft |
| `O` | Overlays |
| `H` | Hide / show panels |
| Mouse | Drag to orbit, scroll to zoom; in the cockpit, drag to look around |

## Aircraft

| Aircraft | Role | Approach | Character |
|---|---|---|---|
| F-15C Eagle | Air superiority | ~132 kt, 12° AoA | Twin tails, box intakes, nose-high aerobraking |
| F-16C Fighting Falcon | Multirole | ~146 kt, 13° AoA | Single engine: engine loss means a flameout glide |
| F/A-18E Super Hornet | Carrier strike | ~132 kt, 8.1° AoA | Carrier no-flare technique, 7.6 m/s gear |
| F-22A Raptor | Air dominance | ~137 kt, 12° AoA | Diamond wing, canted tails, 2D nozzles |
| F-35A Lightning II | Stealth multirole | ~148 kt, 12° AoA | Single engine, HMD symbology instead of a HUD |
| FALCON F-1 | Concept strike jet | 8° AoA, 3° glide | Conventional flare, 28 kt crosswind limit |
| ATLAS C-4 | Concept heavy transport | 5° AoA, 3° glide | Two-crew flight deck with yokes and overhead panel |
| WASP V-2 | Concept tilt-rotor VTOL | 4° AoA, 6° glide | Lands vertically when light, rolls on when heavy or an engine is out |

**Scenarios:** Nominal, Wing hit, Gear fail, Engine out, Heavy. The hangar adds Tight bay; the runway adds
Crosswind, Short runway and Tailwind. Every parameter can also be set by hand.

---

## How it works

### One description per aircraft

Each aircraft is a single data record in [`src/core/aircraft.js`](src/core/aircraft.js):
- lofted fuselage cross-sections (superellipse stations: chined, boxy or round);
- wing, LEX and stabilator planforms with dihedral;
- fins with cant, intakes, nozzles and gear;
- mass, approach and crosswind limits.

The 3D model, the flow solver, the plan silhouettes, the ground-contact model and the physics all read from
this one record, so geometry and behaviour never disagree. A test checks length, span and height against
published figures to within 3%.

### Flight physics

[`analyzer.js`](src/core/analyzer.js) decides the outcome, and [`trajectory.js`](src/core/trajectory.js)
turns it into a flyable path.

- **Approach speed** from lift, `V = √(2mg / ρ·S·C_L)`, raised for wing or tail damage and engine loss.
- **Engine loss.** Single-engine jets flame out into a steep 6° glide with no go-around. Twins fly a
  single-engine approach with asymmetric drift.
- **Approach and flare.** Each type flies its own glide slope and AoA (pitch = AoA − glide angle).
  Land-based jets flare and float past the aiming point; the F/A-18 flies onto it without a flare.
- **Ground roll** is integrated step by step. Deceleration comes from:
  - braking, `μg` scaled by gear health;
  - aerodynamic drag, doubled while aerobraking nose-high;
  - reverse thrust;
  - arresting cables or the bay barrier.
- **Wind.** The aircraft crabs on approach and decrabs before touchdown, with per-type crosswind limits.
  Headwind and tailwind change ground speed and rollout distance.
- **Runway scoring** looks at:
  - touchdown inside the zone;
  - sink rate against that aircraft's gear limit;
  - runway remaining;
  - gear distance from the edge;
  - crosswind margin;
  - overrun into the barrier.

### Ground contact

[`ground.js`](src/core/ground.js) places the aircraft from its actual tyre contact points instead of a
fixed ride height. It models articulated struts, sag and tyre radius, so no tyre or tail enters the ground
at any pitch or bank, and none floats.
- **Belly landings** rest on the lowest airframe point.
- **Pitch** is limited to each type's tail-strike angle.
- **Through touchdown and derotation,** attitude, height and speed stay continuous, with a damped
  strut-compression response.

### Flow lab

[`flow.js`](src/core/flow.js) is not CFD. It is a potential-flow model assembled from the aircraft's own
geometry:
- **Fuselage:** a line of sources sized from the real cross-section area (slender-body theory).
- **Wing:** a lifting line of horseshoe vortices with elliptic loading, whose trailing legs roll up into
  wingtip vortices.
- **LEX vortices** on the F-16 and F/A-18, which burst as the aircraft nears its stall AoA.
- **Separation:** past stall onset, separated turbulent flow grows from the trailing edge forward, with mild
  wake turbulence behind it.
- **No penetration:** every integration step is projected out of every solid part, and a test verifies that
  no streamline point ever lies inside an aircraft.
- **Thermodynamics** chains fast air to low pressure, cold air and condensation.

The solver runs in a Web Worker and transfers typed arrays back with zero copies. It falls back to the main
thread if workers are unavailable.

### Rendering

- **Cockpits** ([`src/render/cockpit/`](src/render/cockpit/)) are built procedurally from per-aircraft layouts:
  - the F-15C's round gauges;
  - the F-16C's reclined seat, side stick and ICP;
  - the F/A-18E and F-22A glass panels;
  - the F-35A panoramic display;
  - the C-4's yokes, pedestal and overhead panel.

  Displays are canvas atlases redrawn from the simulation state at about 12 Hz. Interiors are cached per
  aircraft type and budgeted at 15k–160k triangles.
- **Render layers** separate the world, the cockpit interior and outside-only objects (the pilot figure, path
  tubes, the taxi light). Each camera sees exactly what it should.
- **Cockpit view without a second renderer.** The cockpit is drawn in two passes on the main renderer:
  - the world first;
  - then a depth clear;
  - then the interior with a 2 cm near plane, so the panel never clips and distant terrain never z-fights.

  The picture-in-picture view reuses the same scene and shadow maps. It renders into a scissored region
  through a half-float target and its own output pass.
- **Lighting** uses a physical sky and sun shadows whose box follows the view in daylight, and a
  bloom-and-vignette post chain in the night hangar. Camera changes ease over 0.85 s relative to the moving
  aircraft, or cut instantly with reduced motion.
- **Textures:** runway concrete, asphalt, paint wear, fuselage markings and instrument faces are all generated
  on canvas at startup.

## Project structure

```
src/
  core/                 pure logic, no DOM, fully tested
    aircraft.js         aircraft data and geometry helpers
    analyzer.js         landing physics and verdict
    trajectory.js       approach, flare, touchdown and rollout path
    ground.js           tyre contact, belly contact, tail-strike limits
    flow.js flowjob.js  potential-flow field, streamlines, surface sampling
  render/
    models.js           procedural aircraft models
    hangar.js airfield.js   the two landing sites
    cameras.js view.js  camera rig, cockpit passes and picture-in-picture
    cockpit/            layouts, shell, kit, displays, interior builder
    hud.js fx.js textures.js flowviz.js flowclient.js
  ui/ui.js              controls, fleet, report, plan map, timeline
  main.js               state, sites, lighting, render loop
  flow.worker.js
test/                   core, runway, ground, cockpit, flow
tools/models.html       model viewer
```

## Testing

`npm test` runs on Node's built-in test runner with no browser and no extra dependencies.

| Suite | Tests | Covers |
|---|---|---|
| `core` | 12 | Hangar analysis: damage drift and aim offset, mass and rollout, belly landings, undersized bays, VTOL modes, path continuity, uncertainty corridor |
| `runway` | 14 | Published dimensions (within 3%), approach speed from wing loading, carrier no-flare, engine loss, crosswind and tailwind, BAK-12 cables, overrun, aerobraking |
| `ground` | 9 | Every aircraft at both sites in every condition: no tyre or airframe through the ground, no touchdown snap, tail-strike limits, belly contact, strut travel, over-the-nose view |
| `cockpit` | 4 | A unique layout for each aircraft, every display has a page, triangle budgets, render layers, damaged-state drawing |
| `flow` | 18 | Lift sign for every aircraft, thermodynamics and condensation, tip and LEX vortices, stall, no streamline inside any aircraft |

## Changelog

- **0.7:**
  - 3D cockpits for every aircraft and the live cockpit viewport.
  - Contact-point ground model, with no runway or floor clipping.
  - Responsive layout fixes.
  - Fixed the mirrored fuselage lettering.
- **0.6:**
  - Airfield environment pass: terrain, runway surface detail, infrastructure, atmosphere.
  - Scoring for crosswind and tailwind.
  - GPU memory and performance fixes.
- **0.5:**
  - Real fighter types built from data.
  - Physics-based analyzer.
  - Airfield runway site.
  - Geometry-following flow lab.

## License

[MIT](LICENSE)
