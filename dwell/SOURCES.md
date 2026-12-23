# Materials, images and recordings

All runtime materials and sound are computed locally. No photographs, font files, sample packs or third-party recordings are distributed. No generative service was used.

| Material | Source |
|---|---|
| Rimu and other timber | Original seeded grain and board joins in `apps/game/src/scene.ts`. Relief in `macro.ts` uses the authored routine load. |
| Plaster, dado, paint and gilt | Original meshes, flat paint and seeded flecks in `scene.ts` and `macro.ts`. Sign observations come from the ordered layers in `content/history.json`. |
| Wallpaper and lino | Original fan and lozenge drawings in the two renderers. The in-game catalogue is fictional. No scanned catalogue or copied design. |
| Hatches, density and plates | Original line and density masks, render targets and the annual accumulation in `scene.ts` and `plate.ts`. |
| Façade, pavement, room and street geometry | Original measurements and mesh arrangements in `scene.ts`. No images supplied in `assets/photos`. |
| Icons and letters | Original inline paths in `paper.ts`. The browser selects locally installed serif and sans-serif faces. No external font requests. |
| Wind, kettle, paper, taps, boards, stair, shutter, scraper, bell | Original oscillator, filtered seeded noise, transient-envelope and resonance code in `acoustics.ts` and `sound.ts`. No recordings or music. |

These files were implemented for this work by Codex under Zhiji Wang's direction. Dependencies are documented in the release notes. No licence for the game’s authored material is granted by this source list.

## Phase 6a · Separate look test

The table above describes the version 1 game. The review build uses the following additional material inputs. Licence and attribution details are from the data functions in scikit-image 0.26.0 and the installed Fontsource manifests. No network access is needed to view the work.

| Input | Use and origin |
|---|---|
| Timber | A bare wood patch from Rachel Michetti’s CC0 `skimage.data.coffee` (Pikolo Espresso Bar), rows 115–369 and columns 488–597. Only high-frequency grain enters the surface. Colour, knots, joints, nails, wear, scratches and finish are computed. This is a grain sample, not a species identification. |
| Exterior masonry | CC0Textures Bricks25, CC0, the rectified grayscale sample in `skimage.data.brick`. Used on modelled buildings outside the window. |
| Rough plaster | CC0Textures Gravel04, CC0, `skimage.data.gravel`. A low-amplitude component of the plaster bump map. |
| Paper | Public-domain Corner.png via `skimage.data.text`, unmarked rows 139–169 and columns 361–430. Only the blank paper grain survives. New fibre noise, ink, water stains, folds, tear and studio illumination. |
| Printed and handwritten marks | Archivo Narrow, Caveat, Courier Prime, Kalam, Special Elite and Young Serif. Fontsource 5.3.1, SIL Open Font License 1.1. Glyphs rasterised into surfaces. No font software in the player. |
| Shop, proxy, objects and light | Original scene geometry, materials and compositing in `tools/render` and `apps/look`. Blender 4.3.0 Cycles runs only during production. Three.js is bundled under its MIT licence. |

No supplied photographs were available. No stock scene, depicted person, copied receipt, generated image service or third-party room model is used.

### Phase 6a · Inspection lamp revision

The new torch is an original turned mesh with a separate grip, fins, reflector, lens and switch. The painted sill and its mouldings are a new profile shaded with the same CC0 timber grain. The room uses the same sources as the first study, with new geometric fronds, joinery, woven cloth, lane fittings and branch shadows. The control icons are original paths. The revised study adds no third-party artwork or external requests.

### Phase 6a · The last week

The new materials in `tools/render/patina.py` reuse the timber sample and type listed above. The surface maps combine time since construction and painting, the existing wear operator’s surviving traffic, and local masks for contact, protected plaster and repairs. The three chalk lines come from `content/schedule.json`. The cartons, picture backs, hooks, cups, cables and conduit are original geometry. Their arrangement is staging for the look test. No new external sources.

### Phase 6a · Marram

Zhiji requested visual references from Cuba Street. The handwritten boards and working counter at [Midnight Espresso, photographed by WellingtonNZ](https://www.wellingtonnz.com/visit/eat-and-drink/capital-classics-long-lasting-restaurants) and the red walls, pictures and counter at [Fidel’s on Cuba Street](https://tikitouring.co.nz/wellington-cuba-st.htm) informed the composition. The photographs were consulted for reference only. None was imported, traced or distributed. Production and playback remain offline.

The tūī painting, flax, print designs, dial, neon pattern, slates, lighting and decorations are original to this study. The common wood and paper samples and licensed type above also supply the revised docket. The surviving words come from F1.9. Calendar ages derive from the docket and the subsequent shop skirting refit. The form, stamp, wear, cup, spoon and lighting are reconstructions for visual review.

### Phase 6a · Café detailing

The window table uses the existing scanned timber with original plank layout, edge wear, ring and scratch masks. The menu lettering reuses the licensed type listed above with original chalk illustrations and lettering wear. Bent rails, woven chair panels, café fittings, food, glass, crockery and lighting are original procedural geometry. Prices and added dishes are provisional dressing in `content/look.json`. The two earlier views packaged for comparison are the unmodified door renders from `phase-6a-marram`. No additional external materials were used.

### Phase 6b · The Shop

The six views and exposure samples use the original service-counter set and its scanned base materials described above. Additional original work includes the front door, lane and opposite shop windows, Sun-hee’s faceless back, the cabinet, paint fragments, framed record, loose skirting and the coins and marble study. The penny is a simplified study of the value and year. The desk, surfaces and sound are computed offline or in the browser. No new third-party recordings or photos were added.

The Shop distributes the Latin webfont subsets of Young Serif 400, Caveat 600 and Archivo Narrow 400 and 700 from the same Fontsource packages, under the SIL Open Font License 1.1. The three full OFL notices accompany the build. The other lettering remains rasterised.

### Phase 7b

The upstairs, street and stair images are original Blender Cycles stations built with tools/render/tenement.py. They reuse the shop’s timber, plaster, paper, type and procedural fittings listed above. The plates use a separate vacant render. Contact sheets use the logged paper and board stock with drawn marks. No new third-party assets.

### Phase 7c

The second-floor and reading-room stations are additional original Cycles renders in tools/render/tenement.py. The patterned wallpaper, receipts and lettering use procedural paths, the same listed material samples and OFL type.

### Phase 7d

Thursday’s packed and emptied rooms use the same original set in tools/render/tenement.py. Des’s coat and trousers are ring sections of shaped cloth meshes. The boot, plaster sections, dated newspaper and exposed shell layer are vector paths over the existing stock.

### Phase 7e

Friday, clearing and the figure looking out of the corner window use the same local shop mesh, original geometry in tools/render/friday.py, and the existing material set above. The epilogue linework and plate integration are drawn by code.

## 7g private build

The street and panel, tenement interiors, archive counter, yard and visiting shop views are local Cycles renders. The geometry, lighting, simulated paper, casework, tools, type, crockery, textile and hand details are built in `tools/render/{street,interiors,tenement,friday}.py`. They reuse the shop's existing texture and print sources listed above. The review plans use original SVG linework. No external photographs of occupants or sites were added.

The shop service opening and the related long-exposure plates reuse the earlier render as their backing. The replacement apron's folds, fittings and moving positions are generated in `shop.py` and `rc2-counter.py` with the original camera, lighting and exposure curve.
