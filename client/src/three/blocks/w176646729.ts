import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  door,
  onFront,
  opening,
  pipe,
  sill,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Two matching apartment ranges. Their court entrance is tucked into
// the gap on the right as seen from the Arbury Road footway.
// https://www.radcliffeandrust.co.uk/property/flat-purpose-built-7-marfield-court-arbury-road-cambridge/
const brick = 'brick:#bb5936:#e8c09e:0.906'
const bands: Bands = [[8.1, coat(brick)]]
const tiles = coat('rolledClay:#726054')
const timber = 'matte:#4e3030'
const joinery = 'enamel:#422824'
const rain = 'metal:#58332a'
const eaves = 5.148
const ridge = 7.492

function windowLight(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  const lights = w > 1.51 ? 3 : 2
  casement(k, x, low, w, top - low, -deep, lights, 'plain', joinery, Math.round(x * 3), 0.053)
  sill(k, o, joinery, 0.046, 0.064, 0.025)
}

function windows(xs: number[], sides = false) {
  return xs.flatMap((x, i) => {
    const w = sides ? 0.879 : i === 1 || i === 2 ? 1.655 : 1.26
    return [opening(x, w, 1.036, 2.154), opening(x, w, 3.82, 4.935)]
  })
}

function end(k: Kit, s: Site, a: number, b: number, x: number) {
  const p = s.ring[a],
    q = s.ring[b]
  const w = Math.hypot(p[0] - q[0], p[1] - q[1])
  const ops = windows([x], true)
  wall(
    k,
    s,
    p,
    q,
    {
      tops: [
        [0, eaves],
        [w / 2, ridge],
        [w, eaves],
      ],
      bands,
      ops,
    },
    () => {
      for (const o of ops) windowLight(k, o)
    }
  )
}

function pitches(k: Kit, left: number, right: number, front: Vec2, back: Vec2) {
  const l: Point = [left, ridge, (front[0] + back[0]) / 2]
  const r: Point = [right, ridge, (front[1] + back[1]) / 2]
  for (const edge of [front, back]) {
    const [a, b] = edge
    cover(k, [[left, eaves - 0.117, a], [right, eaves - 0.117, b], r, l], tiles)
    const step = edge === front ? -0.072 : 0.072
    strip(k, [left, eaves - 0.193, a + step], [right, eaves - 0.193, b + step], 0.137, 0.156, timber)
    if (edge === back || a < 0)
      strip(k, [left, eaves - 0.142, a], [right, eaves - 0.142, b], 0.083, 0.117, rain)
    strip(k, [left, eaves - 0.128, a], l, 0.105, 0.074, 'matte:#705c48')
    strip(k, [right, eaves - 0.128, b], r, 0.105, 0.074, 'matte:#705c48')
  }
  k.rod(left, ridge + 0.013, l[2], right, ridge + 0.013, r[2], 0.087, 'matte:#766650', 7)
}

// The two brick piers carry a boarded cross-gable. The diagonal
// braces rise from the foot of the centre post toward each verge.
function boards(k: Kit, s: Site) {
  const x = 6.483,
    low = 5.091,
    high = 7.442
  const half = 2.806
  for (const u of [3.635, 9.331]) {
    const left: Vec2 = [u - 0.197, 0.202],
      right: Vec2 = [u + 0.197, 0.202]
    wall(k, s, [left[0], 0], left, { tops: low, bands })
    wall(k, s, left, right, { tops: low, bands })
    wall(k, s, right, [right[0], 0], { tops: low, bands })
  }
  k.tri([x - half, low, 0.211], [x + half, low, 0.211], [x, high, 0.211], 'matte:#523438')
  for (let i = 1; i < 16; i++) {
    const w = half * (1 - i / 16)
    const y = low + ((high - low) * i) / 16
    sheet(k, x - w, x + w, y - 0.011, y + 0.008, 0.215, 'matte:#2e1f22')
  }
  k.box(x, (low + high) / 2, 0.246, 0.128, high - low, 0.092, timber)
  k.box(x, low - 0.053, 0.169, 5.966, 0.151, 0.306, timber)
  for (const side of [-1, 1]) {
    const u = x + side * 2.951
    cover(
      k,
      [
        [u, low - 0.017, 0.397],
        [u, low - 0.017, -3.608],
        [x, high + 0.085, -3.608],
        [x, high + 0.085, 0.397],
      ],
      tiles
    )
    strip(k, [u, low - 0.071, 0.306], [x, high + 0.021, 0.306], 0.162, 0.148, timber)
    strip(k, [x, low + 0.016, 0.249], [x + side * 1.452, low + 1.151, 0.249], 0.126, 0.089, timber)
    k.box(x + side * 4.72, 5.007, 0.216, 3.713, 0.102, 0.099, rain)
  }
  k.rod(x, high + 0.117, 0.43, x, high + 0.117, -3.603, 0.081, 'matte:#87755e', 7)
}

function entrance(k: Kit, s: Site) {
  const near = -7.233,
    far = -11.849,
    x = 12.798
  const leaf = opening(1.417, 1.202, 0.086, 2.218, 0.327)
  wall(k, s, [x, near], [x, far], { tops: 2.412, bands, ops: [leaf] }, () => {
    door(k, leaf, { frame: '#452a22', paint: '#693b2b', kind: 'glazed', glass: 'glass:#485262' })
    pipe(k, 0.221, -0.16, 2.304, 0.069, rain)
    k.box(2.527, 1.046, 0.094, 0.446, 0.578, 0.21, 'enamel:#aa3829')
    k.box(2.527, 1.231, 0.208, 0.353, 0.066, 0.05, 'metal:#58362c')
    k.box(1.413, 2.282, 0.032, 0.266, 0.111, 0.126, 'light:#f8ead4')
  })
  cover(
    k,
    [
      [13.127, 2.399, near],
      [13.127, 2.399, far],
      [8.629, 3.429, far],
      [8.629, 3.429, near],
    ],
    tiles
  )
  k.box(13.036, 2.299, -9.557, 0.188, 0.188, 4.676, timber)
  k.box(13.173, 2.355, -9.557, 0.107, 0.093, 4.715, rain)
}

function aerial(k: Kit) {
  const iron = 'metal:#756d64'
  k.rod(13.121, 5.023, -3.75, 13.121, 9.184, -3.75, 0.019, iron, 6)
  k.box(13.09, 5.151, -3.75, 0.217, 0.151, 0.201, iron)
  k.rod(13.121, 9.178, -3.895, 13.121, 9.178, -2.511, 0.018, iron, 5)
  for (const z of [-3.736, -3.233, -2.823, -2.551]) k.rod(12.949, 9.178, z, 13.293, 9.178, z, 0.012, iron, 5)
}

export default {
  id: 'w176646729',
  name: 'Marfield Court',
  view: [1036.558, -2026.775, 1037.605, -2041.544, 2.633],
  wall: brick,
  roof: 'pantile:#726054',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onFront(k, site, 11, (s) => {
      const r = s.ring
      for (const i of [11, 5]) {
        const ops = windows([2.042, 4.836, 8.032, 10.904])
        wall(k, s, r[i], r[(i + 1) % 12], { tops: eaves, bands, ops }, (w) => {
          for (const o of ops) windowLight(k, o)
          for (const x of [0.205, w - 0.388]) pipe(k, x, -0.156, eaves, 0.081, rain)
        })
      }
      end(k, s, 0, 1, 5.324)
      end(k, s, 4, 5, 1.636)
      end(k, s, 6, 7, 5.266)
      end(k, s, 10, 11, 1.677)
      for (const i of [1, 3, 7, 9]) wall(k, s, r[i], r[i + 1], { tops: eaves, bands })
      for (const i of [2, 8]) {
        const ops = [opening(2.24, 1.665, 3.832, 4.915)]
        wall(k, s, r[i], r[i + 1], { tops: eaves + 0.184, bands, ops }, () => windowLight(k, ops[0]))
      }
      pitches(k, -0.098, 13.107, [0.172, 0.172], [-7.234, -7.475])
      pitches(k, 0.268, 13.117, [-11.539, -11.655], [-18.963, -18.878])
      for (const u of [4.077, 8.887])
        cover(
          k,
          [
            [u, 5.087, -4.741],
            [u, 5.087, -14.091],
            [6.492, 6.617, -14.091],
            [6.492, 6.617, -4.741],
          ],
          tiles
        )
      boards(k, s)
      entrance(k, s)
      aerial(k)
    })
    return true
  },
} satisfies BuildingDetail
