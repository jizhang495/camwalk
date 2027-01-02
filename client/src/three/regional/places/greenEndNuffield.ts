import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { zigzag } from '../coleridgeRoadParts'
import {
  flag,
  pavement,
  pelican,
  platform,
  postbox,
  stencil,
  tactile,
  track,
  yellow,
} from '../greenEndStreetParts'
import { kerb } from '../graftonFittingsParts'
import { bollard } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { hedge, lampColumn, pave, shrub } from '../placeParts'
import { stand, stripe } from '../yardParts'
import {
  at,
  back,
  bend,
  lamp,
  lights,
  north,
  nose,
  park,
  pegs,
  pillar,
  shelter,
  waiting,
  yaw,
} from './plans/greenEndNuffield'

// https://www.geograph.org.uk/photo/6754198 N Chadwick, 1 December 2019.
// The new floating stop is open. The linked photograph of May 2017 shows
// the reddish cycle by-pass, path behind and road markings being laid.
// Do not keep the temporary barriers: https://www.geograph.org.uk/photo/6712148.
// The delivered scheme is described at
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/cambridge-north-railway-station-and-science-park
function waitingArea(k: Kit) {
  const cycle = [
    at(-16.3, 1.77),
    at(-11.2, 3.81),
    at(-7.45, 6.46),
    at(-5.1, 6.84),
    at(9.4, 6.84),
    at(12.7, 6.13),
    at(15.35, 4.05),
    at(16.79, 2.52),
    at(17.8, 3.99),
    at(16.64, 5.27),
    at(13.36, 7.79),
    at(9.4, 8.86),
    at(-5.1, 8.86),
    at(-8.45, 8.1),
    at(-12.5, 5.32),
    at(-16.3, 3.03),
  ]
  pave(
    k,
    [
      at(-17, 3.21),
      at(-8, 4.1),
      at(15, 4.1),
      at(17.58, 5.95),
      at(17.58, 11.04),
      at(-6.1, 10.9),
      at(-14.25, 9.12),
      at(-17, 5.8),
    ],
    0.018,
    pavement
  )
  // The two tapers touch the carriageway at their ends. In the middle
  // the bypass crosses the crown of the original pavement.
  terrain(k, () => {
    const vertex = (i: number): [number, number, number] => {
      const [x, z] = cycle[i]
      return [x, [0, 7, 8, 15].includes(i) ? 0.002 : 0.069, z]
    }
    for (let i = 0; i < 7; i++) {
      k.tri(vertex(i), vertex(15 - i), vertex(14 - i), track)
      k.tri(vertex(i), vertex(14 - i), vertex(i + 1), track)
    }
  })
  kerb(k, cycle.slice(9, 15), 0.083)
  // The path is continuous behind both the stop and the cycle track.
  platform(k, [
    at(-9.12, 3.74),
    at(-5.6, 3.75),
    at(11.35, 3.99),
    at(12.55, 4.22),
    at(12.27, 5.84),
    at(9.39, 6.69),
    at(-5, 6.69),
    at(-7.31, 6.28),
    at(-9.12, 5.02),
  ])
  tactile(k, at(7.3, 6.56), at(9, 6.56), -0.83, 0.086, true)
  tactile(k, at(7.3, 9.01), at(9, 9.01), 0.83, 0.032, true)
  stencil(k, at(-2.73, 7.83), yaw, true, 0.077)
  // Mark the mouth of the taper, not the area occupied by the bus.
  stripe(k, [at(-16.3, 1.77), at(-9.12, 3.54)], [0, 7.39], 0, { wide: 0.12, y: 0.006 })
  stripe(k, [at(-29.18, -0.06), at(-16.3, 1.77)], [0, 12.98], 0, { dash: 2.04, gap: 2.28, wide: 0.104 })
  zigzag(
    k,
    [
      [2093.2, -2064.7],
      [2101.4, -2089.2],
    ],
    [2.27, 22.27],
    2.49
  )
  stripe(k, [at(-7.38, 3.39), at(10.51, 3.55)], [0, 17.88], 0, { wide: 0.11, finish: yellow })
  stripe(k, [at(-7.24, 1.15), at(10.46, 1.27)], [0, 17.7], 0, { dash: 0.92, gap: 0.93, finish: yellow })
  for (const a of [-7.24, 10.46])
    stripe(k, [at(a, 1.2), at(a, 3.36)], [0, 2.16], 0, { dash: 0.48, gap: 0.28, finish: yellow })
  terrain(k, () => busMarking(k, (s, r) => at(1.49 - s, 2.35 - r), yellow))
}

// OSM n533791345 records a shelter without seat or bin. The front edge
// stays open to the kerb. Estimate the three panes and the cantilever.
function canopy(k: Kit) {
  const steel = 'metal:#818781'
  for (const u of [-1.58, -0.53, 0.53, 1.58]) {
    k.box(u, 1.17, 0, 0.07, 2.48, 0.075, steel)
    k.rod(u, 2.04, 0, u, 2.35, 0.88, 0.025, steel, 6)
  }
  for (const u of [-1.05, 0, 1.05]) {
    k.box(u, 1.22, 0, 0.978, 1.91, 0.021, 'plateGlass:#8a9c9d')
    k.box(u, 1.14, 0.02, 0.978, 0.041, 0.016, '#c8ccc5')
  }
  for (const y of [0.26, 2.2]) k.box(0, y, 0, 3.21, 0.044, 0.065, steel)
  k.box(0, 2.36, 0.53, 3.52, 0.084, 1.42, 'metal:#a4a7a3')
  k.box(0, 2.41, 1.21, 3.52, 0.14, 0.09, 'enamel:#175c4f')
  k.box(1.05, 1.46, 0.06, 0.59, 0.89, 0.079, steel)
  k.box(1.05, 1.46, 0.104, 0.53, 0.82, 0.016, '#f3ecd6')
  for (let i = 0; i < 5; i++) k.box(1.05, 1.76 - i * 0.13, 0.115, 0.41, 0.018, 0.008, '#989796')
}

// On a left-side boarding island the arrow points down and right.
function marker(k: Kit) {
  k.box(0, 0.14, 0, 0.34, 0.14, 0.25, '#363735')
  k.box(0, 0.62, 0, 0.29, 0.92, 0.162, 'enamel:#dea629')
  k.cyl(0, 0.8, 0.087, 0.116, 0.116, 0.018, 'enamel:#1d58a6', 16, Math.PI / 2)
  k.box(0, 0.8, 0.098, 0.028, 0.162, 0.005, '#eee9d4', 0, 0, 0.785)
  k.box(0.054, 0.772, 0.099, 0.03, 0.083, 0.005, '#eee9d4')
  k.box(0.031, 0.749, 0.099, 0.078, 0.03, 0.005, '#eee9d4')
}

function* paint(k: Kit) {
  waitingArea(k)
  yield
  stand(k, shelter, yaw + Math.PI, () => canopy(k))
  flag(k, waiting, yaw + Math.PI / 2)
  stand(k, nose, yaw + Math.PI / 2, () => marker(k))
  lampColumn(k, ...lamp, yaw + Math.PI, 7.56, 'metal:#8f9599')
  for (const p of pegs) bollard(k, p, yaw, true)
  yield
  // The GR pillar remains listed by Royal Mail (OSM n489963765,
  // collection notice checked July 2025). Do not print collection times.
  postbox(k, pillar, yaw, true)
  pave(k, [at(16.09, -5.5), at(19.25, -5.5), at(19.25, -7.05), at(16.09, -7.05)], 0.009, pavement)
  hedge(k, [at(10.15, -7.44), at(16.73, -7.58), at(18.42, -7.81)], 1.13, 0.94, '#4b5937')
  hedge(k, [at(-10.47, -7.67), at(-5.86, -7.39)], 1.17, 0.84, '#4f613f')
  hedge(k, [at(-7.91, 11.33), at(2.12, 11.67)], 1.46, 1.04, '#3f533a')
  yield
  for (const [u, z, h] of [
    [15.8, -7.51, 1.13],
    [14.62, -8, 1.32],
    [13.8, -8.93, 1.43],
    [11.46, -8.2, 1.2],
    [9.83, -7.47, 1.0],
    [-10.7, -7.9, 1.17],
    [-11.8, -8.23, 1.36],
    [-8.9, -7.23, 1.16],
    [-6.43, -7.39, 0.96],
    [18.2, -7.27, 1.32],
    [18.8, -7.05, 1.39],
    [16.7, 11.53, 0.92],
    [15.71, 11.71, 0.71],
    [15.07, 11.56, 0.78],
  ]) {
    shrub(k, ...at(u, z), h, u > 11 ? '#6f813f' : '#83954c')
    yield
  }
  // Geograph 4958052 and the reverse approach 6754197 both show
  // signals. Location relative to the stop and lengths are estimates.
  const cross = (u: number, z: number): Vec2 => north(u + 13, z)
  pelican(k, cross, bend, lights)
  flag(k, back, bend - Math.PI / 2)
  // The older view shows a stop cage on the northbound approach.
  const kerb = [north(-6.4, 0), north(7.16, 0)]
  stripe(k, kerb, [0, 13.56], -3.76, { wide: 0.12, finish: yellow })
  stripe(k, kerb, [0, 13.56], -1.16, { dash: 0.92, gap: 0.93, finish: yellow })
  terrain(k, () => busMarking(k, (s, r) => north(s + 0.57, r - 2.46), yellow))
  yield
  // https://www.geograph.org.uk/photo/6754197. Keep a separate gap
  // at the path from the recreation ground as well as at the crossing.
  hedge(k, [north(-11.42, 6.74), north(4.28, 6.58), north(10.14, 6.87)], 1.26, 0.93, '#485839')
  hedge(k, [park(8.28, 6.51), park(28.63, 6.78), park(41.61, 6.58)], 1.18, 0.97, '#4a583e')
  yield
  const axis = [north(0, 0), north(73.86, 0), [2128, -2215.4] as Vec2]
  // The northbound and southbound cycle lanes have different approaches.
  stripe(k, axis, [20.3, 120.8], 2.42, { dash: 2.4, gap: 2.34 })
  stripe(k, axis, [24.3, 121.7], -2.46, { dash: 2.4, gap: 2.34 })
  for (const z of [3.74, 3.88]) stripe(k, axis, [18.6, 121.9], z, { finish: yellow, wide: 0.063 })
  stencil(k, north(37.27, 3.18), bend, true)
  stencil(k, north(30.5, -3.13), bend)
  yield
}
export default { paint } satisfies Place
