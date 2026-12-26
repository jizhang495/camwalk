import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  arris,
  battlement,
  chimney,
  cill,
  dormer,
  face,
  ketton,
  lead,
  lights,
  oakArch,
  parapetRing,
  shaft,
  slope,
} from './trinityGreatCourt'
import type { BuildingDetail } from './types'

// Cambridge 2000, 17 June and 14 December. The bare winter elevation
// exposes the rhythm of the lights under the clipped summer creeper.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6171360.html
// https://www.cambridge2000.com/cambridge2000/html/0012/PC142915.html
const ivy = 'foliage:#9fbf66'
const trim = 'stone:#e3d0b1'

function creeper(k: Kit, w: number, bottom = 0.31) {
  panel(k, 0, (7.97 + bottom) / 2, 0.024, w, 7.97 - bottom, ivy)
  // Clipped fairly level at the wall head, trailing down over the plinth.
  const n = Math.ceil(w / 0.36)
  for (let i = 0; i < n; i++) {
    const u = (i / n - 0.5) * w
    const v = u + w / n
    const spread = 0.17 + 0.093 * Math.sin(9.3 * u)
    k.tri([u, 7.85, 0.026], [v, 7.85, 0.026], [u + 0.15, 7.93 + spread, 0.136], ivy)
    if (bottom < 1) k.tri([u, 0.91, 0.026], [u + 0.19, 0.06 + spread, 0.172], [v, 0.91, 0.026], ivy)
  }
}

function east(k: Kit, w: number, bays: Vec2[], dormers: number[]) {
  k.box(0, 0.089, 0.008, w, 0.436, 0.196, cill)
  creeper(k, w)
  for (const [x, count] of bays) {
    const width = 0.536 * count
    for (const h of [0.973, 4.897]) lights(k, x, h, width, 2.249, count, trim)
    // The vine projects around the recessed lights.
    for (const s of [-1, 1]) {
      const u = x + s * (width / 2 + 0.198)
      for (const h of [0.89, 3.274, 5.113, 7.238]) {
        const reach = 0.181 + 0.066 * Math.cos(u * 6.314 + h)
        k.tri([u, h - 0.41, 0.026], [u - s * reach, h - 0.153, 0.214], [u, h + 0.396, 0.026], ivy)
        k.tri([u, h - 0.41, 0.026], [u + s * 0.224, h + 0.281, 0.066], [u - s * reach, h - 0.153, 0.214], ivy)
      }
    }
  }
  k.box(0, 8.257, 0.035, w, 0.485, 0.237, trim)
  k.box(0, 8.536, 0.068, w, 0.106, 0.312, arris)
  battlement(k, w, 8.592, Math.round(w / 1.575), trim)
  for (const x of dormers) dormer(k, x, 10.052, -0.525, 1.217, 1.193, trim)
}

function porch(k: Kit, w: number) {
  const ochre = 'stone:#c99c65'
  panel(k, 0, 2.036, 0.019, w, 4.287, ochre)
  creeper(k, w, 4.156)
  oakArch(k, 0.067, 0.805, 2.127, 0.854, 'stone:#dbb783')
  panel(k, 0.067, 0.974, 0.093, 0.362, 0.102, 'metal:#d1a763')
  for (const s of [-1, 1]) {
    const x = s * 1.233
    k.box(x, 0.477, 0.038, 0.373, 1.129, 0.344, trim)
    k.cyl(x, 2.345, 0.101, 0.121, 0.14, 2.647, ochre, 10)
    for (const y of [1.089, 2.218, 3.634]) k.box(x, y, 0.092, 0.366, 0.11, 0.315, trim)
  }
  k.box(0, 3.842, 0.088, w + 0.204, 0.203, 0.561, ochre)
  k.box(0, 3.994, 0.104, w + 0.325, 0.127, 0.698, arris)
  for (let i = -3; i <= 3; i++) {
    const x = 0.471 * i
    k.cyl(x, 4.189, 0.187, 0.021, 0.118, 0.304, trim, 4)
  }
  // Small carved shield and lamp just below the cornice.
  k.tri([-0.188, 3.763, 0.255], [0, 3.359, 0.257], [0.188, 3.763, 0.255], '#7b2923')
  k.box(0, 3.292, 0.369, 0.205, 0.313, 0.199, '#c9bea1')
  k.cyl(0, 3.53, 0.37, 0.06, 0.201, 0.153, lead, 4)
  k.box(0, 3.608, 0.236, 0.045, 0.041, 0.392, lead)
  lights(k, 0, 4.897, 1.125, 2.249, 2)
  k.box(0, 8.324, 0.034, w, 0.54, 0.208, trim)
  battlement(k, w, 8.595, 2, trim)
}

function oriel(k: Kit, w: number, count: number) {
  panel(k, 0, 4.288, 0.022, w, 8.746, ketton)
  for (const y of [0.756, 4.472]) lights(k, 0, y, w - 0.305, 2.582, count, arris)
  for (const y of [0.574, 3.503, 4.229, 7.256]) k.box(0, y, 0.068, w + 0.139, 0.147, 0.329, trim)
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    panel(k, x, 3.861, 0.052, w / count - 0.123, 0.367, cill)
  }
  k.box(0, 7.639, 0.05, w + 0.163, 0.216, 0.44, arris)
  battlement(k, w, 8.145, count === 4 ? 2 : 1)
}

function gable(k: Kit) {
  // The gable rises behind the five faces of the bay.
  const span = 2.483,
    base = 8.718,
    rise = 4.357
  k.tri([-span, base, 0], [span, base, 0], [0, base + rise, 0], ketton)
  for (const s of [-1, 1]) {
    k.box(
      (s * span) / 2,
      base + rise / 2,
      -3.151,
      Math.hypot(span, rise),
      0.1,
      6.282,
      'slate:#b2afa6',
      0,
      0,
      -s * Math.atan2(rise, span)
    )
    k.box(
      (s * span) / 2,
      base + rise / 2,
      -0.09,
      Math.hypot(span, rise),
      0.136,
      0.513,
      arris,
      0,
      0,
      -s * Math.atan2(rise, span)
    )
    lights(k, s * 0.841, 9.002, 0.418, 0.957, 1)
  }
  lights(k, 0, 9.009, 0.99, 1.894, 2, arris, true)
  k.cyl(0, 11.438, 0.093, 0.216, 0.216, 0.156, arris, 8, Math.PI / 2)
  k.cyl(0, 13.331, -0.063, 0.086, 0.218, 0.849, ketton, 8)
  k.cyl(0, 14.127, -0.063, 0.026, 0.042, 1.026, lead, 6)
  k.tri([0, 14.191, 0], [0.372, 14.356, 0], [0, 14.509, 0], lead)
}

function stair(k: Kit, p: Vec2[]) {
  // The lower octagon follows the mapped faces where the Old Library
  // butts up to the Lodge. Only its upper storeys clear both roofs.
  const ashlar = 'stone:#d6c9ae'
  for (const [a, b] of [
    [0, 52],
    [52, 51],
    [51, 50],
    [50, 49],
  ]) {
    face(k, p[a], p[b], (w) => {
      panel(k, 0, 4.491, 0.021, w, 9.23, ashlar)
      k.box(0, 4.89, 0.035, w + 0.1, 0.15, 0.26, cill)
      if (a === 51) for (const y of [1.754, 5.603, 8.101]) lights(k, 0, y, 0.551, 1.087, 1)
    })
  }
  k.at(-76.624, 0, -383.64, 1.34, () => {
    const r = 2.253
    shaft(k, r, 9.015, 15.086, ashlar)
    k.at(0, 0, r * Math.cos(Math.PI / 8), 0, () => {
      lights(k, 0, 10.595, 0.567, 1.058, 1)
      lights(k, 0, 13.011, 0.518, 1.023, 1)
    })
    k.cyl(0, 14.831, 0, r + 0.07, r + 0.03, 0.202, ketton, 8, 0, Math.PI / 8)
    parapetRing(k, r, 15.056, ashlar)
  })
}

function garden(k: Kit, p: Vec2[]) {
  // Broken line round the private service courts. Window positions here
  // are estimates. The south side against Hall and Nevile's Court is blind.
  function wing(a: number, b: number, bays: number[], kitchen = false) {
    face(k, p[a], p[b], (w) => {
      if (kitchen) panel(k, 0, 4.466, 0.014, w, 9.183, 'stock:#e2cca7')
      k.box(0, 0.184, 0.009, w, 0.688, 0.238, cill)
      k.box(0, 9.036, 0.021, w, 0.119, 0.222, lead)
      for (const x of bays) {
        lights(k, x, kitchen ? 1.315 : 1.089, 1.217, kitchen ? 1.39 : 2.041, 2, trim)
        lights(k, x, 5.432, 1.099, 1.627, 2, trim)
      }
      if (w > 6) k.cyl(w / 2 - 0.205, 4.52, 0.15, 0.062, 0.062, 9.04, lead, 7)
    })
  }
  wing(48, 46, [-3.171, 0.106, 3.09])
  for (const a of [46, 45, 44]) wing(a, a - 1, [0])
  wing(42, 41, [-1.663, 1.944])
  wing(41, 40, [0.344], true)
  wing(40, 39, [-4.482, -1.358, 1.52, 4.219], true)
  for (const a of [39, 37, 35]) wing(a, a - 1, [0], true)
  wing(34, 33, [-1.429, 1.418], true)
  wing(32, 31, [0.237], true)
  wing(25, 24, [-3.021, 0.077, 3.126], true)
  wing(24, 23, [0])
}

export default {
  id: 'r9449786',
  name: 'Trinity College · Lodge oriel and porch',
  view: [-55, -355.01, -81.3, -361.2, 5.7],
  wall: 'plaster:#e5d6b8',
  roof: 'slate:#b2afa6',
  facade: () => true,
  extra(k, { points: p }) {
    face(k, p[19], p[17], (w) =>
      east(
        k,
        w,
        [
          [-4.911, 2],
          [-1.67, 2],
          [2.989, 2],
        ],
        [-4.773, -1.506, 1.697, 4.934]
      )
    )
    for (const [a, b] of [
      [17, 16],
      [16, 15],
      [13, 12],
      [12, 11],
    ])
      face(k, p[a], p[b], (w) => {
        creeper(k, w)
        k.box(0, 8.469, 0.025, w, 0.91, 0.208, trim)
      })
    face(k, p[15], p[13], (w) => porch(k, w))
    face(k, p[11], p[8], (w) =>
      east(
        k,
        w,
        [
          [-6.548, 2],
          [-3.257, 3],
          [-0.235, 2],
          [3.494, 3],
          [6.807, 2],
        ],
        [-6.708, -3.358, 0.117, 3.534]
      )
    )
    for (const [a, b, count] of [
      [7, 6, 1],
      [6, 5, 2],
      [5, 3, 4],
      [3, 2, 2],
      [2, 1, 1],
    ])
      face(k, p[a], p[b], (w) => oriel(k, w, count))
    face(k, p[7], p[1], () => k.at(0, 0, 2.133, 0, () => gable(k)))
    face(k, p[1], p[0], (w) => east(k, w, [[0.074, 2]], [-0.305]))
    face(k, p[19], p[0], (w) => {
      slope(k, w, 9.092, 3.573, 3.847, 'slate:#b2afa6')
      chimney(k, -4.677, -2.124, 10.118, 4.897, 1)
      chimney(k, 0.716, -4.225, 10.027, 4.327, 4)
      chimney(k, 8.559, -4.014, 10.187, 3.366, 3)
      chimney(k, 18.872, -4.367, 10.144, 3.139, 3)
    })
    stair(k, p)
    garden(k, p)
  },
} satisfies BuildingDetail
