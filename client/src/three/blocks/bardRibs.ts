import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import { sheet, type P3 } from '../regional/placeParts'
import { silver } from './scienceParkOfficeParts'

// Cross-section of a white precast frame at 191 Cambridge Science Park.
// Outer and inner edges sampled at the foot and at the return over the crown.
export const shell = 'castConcrete:#f4f1eb',
  seal = 'metal:#545d63',
  sky = 'glass:#548488',
  deck = 1.104,
  eaves = 11.375
const course = 1.036,
  lean = 2.953

const bend = [
  [0, deck, 1.07, deck],
  [lean, eaves - 1.29, lean + 0.943, eaves - 1.714],
  [lean + 0.36, eaves - 0.579, lean + 1.196, eaves - 1.215],
  [lean + 0.83, eaves - 0.181, lean + 1.551, eaves - 1.031],
  [lean + 1.58, eaves, lean + 1.713, eaves - 0.977],
]
// Join successive sections with common corners. The same construction
// lets the steel legs on the terrace turn into the beam without gaps.
function rib(
  k: Kit,
  x: number,
  z: number,
  side: number,
  cap: boolean,
  section = bend,
  depth = course,
  finish = shell
) {
  const p = (i: number, inside: number, front: number): P3 => [
    x + side * section[i][inside * 2],
    section[i][inside * 2 + 1],
    z + front * depth,
  ]
  const face = (ring: P3[]) => sheet(k, side < 0 ? ring.reverse() : ring, finish)
  for (let i = 1; i < section.length; i++) {
    face([p(i - 1, 0, 0), p(i - 1, 1, 0), p(i, 1, 0), p(i, 0, 0)])
    face([p(i, 0, -1), p(i, 1, -1), p(i - 1, 1, -1), p(i - 1, 0, -1)])
    face([p(i - 1, 0, -1), p(i - 1, 0, 0), p(i, 0, 0), p(i, 0, -1)])
    if (cap) face([p(i, 1, -1), p(i, 1, 0), p(i - 1, 1, 0), p(i - 1, 1, -1)])
  }
}

export function shadeFrame(k: Kit, centre: number, z: number) {
  const leg = [
    [-9.417, deck, -9.019, deck],
    [-10.689, 3.773, -10.335, 3.952],
    [-10.754, 4.031, -10.368, 4.043],
    [-10.718, 4.268, -10.349, 4.136],
    [-10.606, 4.48, -10.299, 4.222],
    [-10.423, 4.628, -10.217, 4.286],
    [-10.193, 4.699, -10.128, 4.318],
    [-10.018, 4.715, -10.018, 4.325],
  ]
  for (const side of [-1, 1]) rib(k, centre, z + 0.148, side, true, leg, 0.296, silver)
  k.box(centre, 4.52, z, 20.036, 0.39, 0.296, silver)
}

export function range(k: Kit, w: number, d: number, n: number) {
  const module = (d - course) / n
  k.box(w / 2, (deck - 1.34) / 2, -d / 2, w, deck + 1.34, d, shell)
  for (const side of [-1, 1]) {
    const edge = side > 0 ? 0 : w
    for (let i = 0; i <= n; i++) rib(k, edge, -i * module, side, !i || i === n)
    // The continuous face set just inside the concrete legs. Rails follow
    // the rake of the walls and split the office glass into three floors.
    const at = (y: number) => edge + side * (0.552 + ((y - deck) * lean) / (eaves - 1.29 - deck))
    const l = 0.815,
      top = eaves - 0.9
    slope(
      k,
      [
        [at(deck), deck, -l],
        [at(top), top, -l],
        [at(top), top, l - d],
        [at(deck), deck, l - d],
      ],
      sky,
      seal
    )
    for (const y of [4.228, 7.441, 9.102])
      k.box(at(y) - side * 0.037, y, -d / 2, 0.077, 0.119, d - 2 * l, silver)
    for (let i = 0; i < n; i++) {
      const z = -(i + 0.5) * module - course / 2
      beam(k, [at(deck) - side * 0.022, deck, z], [at(top) - side * 0.022, top, z], 0.066, 0.066, seal)
    }
  }
  for (const z of [-d + course / 2, -course / 2])
    k.box(w / 2, eaves - 0.489, z, w - 9.031, 0.978, course, shell)
  k.box(w / 2, eaves - 0.291, -d / 2, w - 7.661, 0.426, d - 0.391, '#c4c8c8')
  for (const x of [6.411, 9.774, w - 9.774, w - 6.411])
    k.box(x, eaves - 0.077, -d / 2, 0.307, 0.084, d - 0.627, '#666d71')
  for (const z of [5.44, d - 5.44]) k.box(w / 2, eaves - 0.035, -z, w - 12.77, 0.086, 0.272, '#6f7778')
  for (const x of [w * 0.438, w * 0.489]) k.box(x, eaves + 0.134, -d / 2, 0.178, 0.264, d - 0.526, silver)
  for (let z = 3; z < d - 1; z += 4.16) k.box(w * 0.464, eaves + 0.065, -z, 2.649, 0.229, 0.372, seal)
}

// Curtain wall set back behind the first and last frames. The concrete legs
// reduce its span by a metre per floor. Pale blind panels over blue glass
// are particularly visible in RCC's view from the pool.
export function curtain(k: Kit, w: number) {
  const edge = (y: number) => 0.65 + (y - deck) * 0.336
  const band = (low: number, high: number, tint: string) => {
    const a = edge(low),
      b = edge(high)
    sheet(
      k,
      [
        [a, low, 0],
        [w - a, low, 0],
        [w - b, high, 0],
        [b, high, 0],
      ],
      tint
    )
  }
  for (const [low, high] of [
    [deck, 4.228],
    [4.228, 7.441],
    [7.441, eaves - 0.906],
  ]) {
    const seam = high - 1.242
    band(low, seam, low === deck ? 'glass:#3b6669' : sky)
    band(seam, high, low === deck ? sky : 'glass:#76a2a2')
    if (low !== deck) k.box(w / 2, low, 0.046, w - 2 * edge(low), 0.377, 0.126, silver)
    k.box(w / 2, seam, 0.026, w - 2 * edge(seam), 0.055, 0.082, seal)
  }
  for (let i = -12; i <= 12; i++) {
    const x = w / 2 + 1.37 * i,
      height = Math.min(eaves - deck - 0.928, (Math.min(x, w - x) - 0.65) / 0.336)
    k.box(x, deck + height / 2, 0.029, 0.059, height, 0.067, seal)
  }
  k.box(w / 2, eaves - 1.019, 1.244, w - 8.115, 0.141, 2.739, shell)
}
