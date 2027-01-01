import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B661, Lammas Land w25815440. BookPlay photos 3 and 4 were taken
// four seconds apart on 30 July 2023, looking either way across the path.
// Photo 1 looks south towards Crofters. Equipment positions are estimates
// from those angles, the pool and the EA TL4055 first and last returns.
// https://bookplay.co.uk/venues/lammas-land-playground-cambridge
// https://www.geograph.org.uk/photo/7559883 (1 August 2023)
type Solid = NonNullable<PlacePlan['solids']>[number]
type Spot = [point: Vec2, yaw: number]

export const spinner: Spot = [[-197.37, 816.858], -0.217]
export const dome: Spot = [[-199.61, 791.35], -0.338]
export const horse: Spot = [[-187.83, 805.83], -0.226]
export const roundabout: Vec2 = [-190.884, 811.793]
export const timber: Spot = [[-214.471, 836.476], -3.066]
export const tower: Spot = [[-227.234, 818.21], 2.058]
export const tunnel: Spot = [[-221.621, 831.265], 1.895]
export const rockers: Spot[] = [
  [[-224.775, 811.303], -1.8],
  [[-226.457, 810.817], -1.966],
  [[-228.164, 810.363], -2.08],
]
export const horns: Vec2[] = [
  [-212.767, 824.061],
  [-216.504, 811.38],
]
export const seats: Spot[] = [
  [[-228.847, 803.877], -0.078],
  [[-211.844, 818.612], 1.446],
  [[-185.933, 810.362], -1.408],
]

type Swings = { at: Vec2; yaw: number; high: number; span: number; spread: number; pairs: number }
export const poles: Swings[] = [
  { at: [-197.537, 804.41], yaw: -0.334, high: 2.377, span: 5.316, spread: 1.19, pairs: 2 },
  { at: [-218.942, 822.186], yaw: 1.872, high: 2.566, span: 3.237, spread: 0.956, pairs: 1 },
]
export const cradles: Spot = [[-194.619, 833.439], 1.128]

// The beam clears a walker. Keep the gaps beside and between the
// hanging seats open, including the approach from w1113730531.
const swingSolids: Solid[] = []
const frames = [...poles, { at: cradles[0], yaw: cradles[1], span: 4.6, spread: 1.05, pairs: 1, high: 2.35 }]
for (const [i, { at, yaw, span, spread, pairs, high }] of frames.entries()) {
  const place = frameAt(at, yaw)
  for (let j = 0; j <= pairs; j++) {
    const u = span * (j / pairs - 0.5)
    swingSolids.push(['frame-' + i + '-' + j, boxAt(place(u, 0), yaw, 0.159, 2 * spread + 0.11), high])
  }
  for (let j = 0; j < 2 * pairs; j++) {
    const u = at === cradles[0] ? (2 * j - 1) * 1.02 : span * ((j + 0.5) / (2 * pairs) - 0.5)
    swingSolids.push(['swing-' + i + '-' + j, boxAt(place(u, 0), yaw, 0.448, 0.37), high])
  }
}
// A broad circle split into three strips, so the path around each
// apparatus stays open. The middle strip includes the low net ropes.
function circle(name: string, [at, yaw]: Spot, r: number, h: number): Solid[] {
  const p = frameAt(at, yaw),
    w = r * 0.956,
    d = r * 0.396
  return [
    [name, boxAt(at, yaw, 2 * w, 2 * d), h],
    [name + '-a', [p(-d, -w), p(d, -w), p(w, -d), p(-w, -d)], h],
    [name + '-b', [p(-w, d), p(w, d), p(d, w), p(-d, w)], h],
  ]
}
const hub = frameAt(...spinner)
const timberFoot = frameAt(...timber)
const towerFoot = frameAt(...tower)

// The tree crowns along the stream start above eye height. A ragged
// bank of willows and scrub fills the lower gaps in the spinner view.
export const scrub: { line: Vec2[]; high: number }[] = [
  {
    line: [
      [-185.607, 778.86],
      [-184.077, 784.321],
      [-183.896, 789.477],
      [-182.584, 794.711],
    ],
    high: 2.39,
  },
  {
    line: [
      [-181.177, 800.01],
      [-181.06, 802.872],
      [-180.54, 806.103],
    ],
    high: 2.67,
  },
  {
    line: [
      [-179.99, 807.33],
      [-179.83, 810.944],
      [-179.13, 814.395],
    ],
    high: 1.236,
  },
  {
    line: [
      [-178.98, 818.076],
      [-178.003, 822.198],
      [-177.45, 828.037],
    ],
    high: 2.841,
  },
]
export default {
  bounds: [-231, 777, -176, 841],
  walls: scrub.map(({ line, high }, i): [string, Vec2[], number, number] => ['stream-' + i, line, 1.503, high]),
  solids: [
    ...swingSolids,
    ['mast', boxAt(...spinner, 0.176, 0.176), 2.792],
    ['rope-west', boxAt(hub(-1.502, 0), spinner[1], 0.287, 0.287), 2.43],
    ['rope-east', boxAt(hub(1.502, 0), spinner[1], 0.287, 0.287), 2.43],
    ...circle('net', dome, 3.36, 3.65),
    ['horse', boxAt(...horse, 2.984, 0.711), 1.181],
    ...circle('roundabout', [roundabout, 0.28], 1.068, 0.893),
    ['slide', boxAt(timberFoot(0, 0.291), timber[1], 1.45, 5.466), 2.27],
    ['logs', boxAt(timberFoot(0, -1.681), timber[1], 3.764, 1.524), 3.374],
    ['tower', boxAt(towerFoot(0, 0.196), tower[1], 1.308, 4.142), 2.936],
    ['tunnel', boxAt(...tunnel, 5.72, 1.043), 1.123],
    ...rockers.map(([at, yaw], i): Solid => ['rocker-' + i, boxAt(at, yaw, 0.49, 0.83), 0.94]),
    ...seats.map(([at, yaw], i): Solid => ['seat-' + i, boxAt(at, yaw, 1.863, 0.61), 0.924]),
    ...horns.map((at, i): Solid => ['horn-' + i, boxAt(at, 0, 0.293, 0.293), 1.285]),
  ],
  // Keep the mapped turn in w3997856 clear. The birches are visible
  // against the two roofs in the southern view.
  trees: [
    [-233.3, 814.417, 17.13, 11.4],
    [-230.058, 833.79, 9.57, 6.18],
    [-239.08, 806.247, 12.48, 8.74],
    [-222.48, 785.724, 19.85, 11.83],
    [-210.2, 776.078, 19.55, 9.77],
    [-212.481, 786.015, 9.12, 7.48],
    [-228.24, 777.554, 10.21, 7.9],
    [-218.571, 793.865, 8.13, 5.86],
    [-206.2, 811.205, 8.36, 4.65],
    [-201.942, 836.337, 15.82, 7.4, 'Betula'],
    [-201.262, 847.36, 13.63, 5.75, 'Betula'],
    [-184.51, 821.84, 14.56, 8.44],
    [-180.098, 841.974, 10.75, 4.79],
    [-176.925, 836.065, 9.07, 4.13],
    [-184.4, 778.954, 12.17, 8.14],
    [-184.527, 789.523, 5.17, 5.065],
    [-181.193, 803.183, 3.424, 3.645],
  ],
} satisfies PlacePlan
