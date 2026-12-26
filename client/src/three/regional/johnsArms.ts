import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { relief } from './maufe'
import { both } from './selwynStone'

// The arms of St John's College as two sculptors carved them in Chapel Court:
// a quartered shield between two yales, which are antelopes with swivelling
// horns. Outlines were traced in simplified form from photographs, in metres
// from the middle and the foot of each stone.

const mirror = (x: number, y: number, s: number, list: Vec2[], size = 1): Vec2[] => {
  const line = list.map(([u, v]): Vec2 => [x + s * u * size, y + v * size])
  return s > 0 ? line : line.reverse()
}
/** Lions in the first and last quarter, lilies in the others. */
function quarters(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  k.box(x, y, z, 2.1 * w, 0.03 * h, 0.02, tint)
  k.box(x, y, z, 0.05 * w, 1.9 * h, 0.02, tint)
  for (const i of both)
    for (const j of both)
      for (let n = -1; n <= 1; n++) {
        const u = x + i * w * 0.5,
          v = y + j * h * 0.48
        if (i * j > 0) k.box(u, v + n * h * 0.22, z, w * 0.62, h * 0.09, 0.03, tint)
        else k.ball(u + n * w * 0.24, v + (n ? 0.14 : -0.16) * h, z, w * 0.1, h * 0.13, 0.025, tint)
      }
}

/** Large carving over the archway of 1938 to 1940. It is 2.35 m wide and starts in the keystone. */
export function archwayArms(k: Kit, x: number, y: number, z: number, stone: string, cut: string) {
  // Stepped blocks behind the figures.
  for (const [half, low, high, out] of [
    [0.3, 1.5, 2.06, 0.13],
    [0.58, 1.3, 1.84, 0.1],
    [0.86, 1.2, 1.6, 0.07],
  ])
    k.box(x, y + (low + high) / 2, z + out / 2 - 0.04, 2 * half, high - low, out + 0.08, stone)
  const key: Vec2[] = [
    [-0.26, 0],
    [0.26, 0],
    [0.36, 1.35],
    [-0.36, 1.35],
  ]
  relief(k, mirror(x, y, 1, key), z - 0.05, z + 0.16, stone, 0.01)
  const torso: Vec2[] = [
    [0.38, 0.98],
    [0.5, 0.9],
    [0.64, 0.86],
    [0.84, 0.92],
    [0.97, 1.08],
    [1.13, 1.2],
    [1.17, 1.38],
    [1.08, 1.42],
    [1.18, 1.56],
    [1.02, 1.58],
    [0.96, 1.42],
    [0.88, 1.52],
    [0.74, 1.54],
    [0.7, 1.4],
    [0.6, 1.3],
    [0.44, 1.32],
    [0.4, 1.22],
    [0.56, 1.18],
    [0.54, 1.08],
  ]
  const hind: Vec2[] = [
    [0.94, 0.1],
    [1.12, 0.14],
    [1.12, 0.52],
    [0.98, 0.5],
    [0.9, 0.62],
    [0.86, 0.86],
    [0.7, 0.92],
    [0.6, 0.8],
    [0.66, 0.62],
    [0.8, 0.44],
  ]
  const front: Vec2[] = [
    [0.36, 0.26],
    [0.56, 0.24],
    [0.6, 0.34],
    [0.48, 0.42],
    [0.6, 0.62],
    [0.6, 0.76],
    [0.42, 0.8],
    [0.36, 0.7],
    [0.46, 0.64],
    [0.36, 0.46],
  ]
  for (const s of both) {
    relief(k, mirror(x, y, s, torso), z, z + 0.24, stone, 0.035)
    relief(k, mirror(x, y, s, hind), z, z + 0.2, stone, 0.035)
    relief(k, mirror(x, y, s, front), z, z + 0.15, stone, 0.03)
    // Folds which divide the wing-like mane, and one curved horn.
    for (const [a, b, c, d] of [
      [0.72, 1.02, 1.04, 1.3],
      [0.66, 1.12, 0.94, 1.38],
      [0.76, 0.5, 0.72, 0.8],
    ])
      k.rod(
        x + s * a,
        y + b,
        z + (b < 0.6 ? 0.19 : 0.235),
        x + s * c,
        y + d,
        z + (b < 0.6 ? 0.19 : 0.235),
        0.016,
        cut,
        5
      )
    k.rod(x + s * 0.5, y + 1.28, z + 0.2, x + s * 0.4, y + 1.5, z + 0.15, 0.025, stone, 6)
  }
  const shield: Vec2[] = [
    [0, 0.3],
    [0.2, 0.48],
    [0.34, 0.76],
    [0.4, 1.3],
    [-0.4, 1.3],
    [-0.34, 0.76],
    [-0.2, 0.48],
  ]
  relief(k, mirror(x, y, 1, shield), z + 0.1, z + 0.27, stone, 0.02)
  quarters(k, x, y + 0.92, z + 0.272, 0.32, 0.3, cut)
  // Pointed helm above a deep shadow.
  k.box(x, y + 1.4, z + 0.13, 0.44, 0.09, 0.05, '#4c4333')
  const helm: Vec2[] = [
    [-0.27, 1.45],
    [0.27, 1.45],
    [0.2, 1.6],
    [0.02, 1.88],
    [-0.02, 1.88],
    [-0.2, 1.6],
  ]
  relief(k, mirror(x, y, 1, helm), z + 0.08, z + 0.22, stone, 0.03)
}

const yale: Vec2[] = [
  [0.44, 0.12],
  [0.64, 0.1],
  [0.63, 0.26],
  [0.74, 0.38],
  [0.82, 0.3],
  [0.84, 0.13],
  [1.03, 0.12],
  [0.99, 0.3],
  [1.03, 0.48],
  [1.09, 0.64],
  [1.05, 0.86],
  [0.96, 1.04],
  [0.93, 1.22],
  [0.96, 1.38],
  [0.9, 1.52],
  [0.8, 1.64],
  [0.75, 1.54],
  [0.62, 1.5],
  [0.51, 1.41],
  [0.54, 1.32],
  [0.67, 1.32],
  [0.72, 1.22],
  [0.65, 1.12],
  [0.5, 1.18],
  [0.36, 1.24],
  [0.34, 1.12],
  [0.48, 1.04],
  [0.6, 0.96],
  [0.5, 0.88],
  [0.37, 0.86],
  [0.37, 0.75],
  [0.56, 0.74],
  [0.68, 0.8],
  [0.74, 0.66],
  [0.64, 0.5],
  [0.53, 0.34],
]
/** Square panel of 1885. Its beasts stand upright at both sides of the shield. */
export function doorwayArms(k: Kit, x: number, y: number, z: number, size: number, stone: string, cut: string) {
  const at = (v: number) => y + v * size
  k.box(x, at(1.05), z + 0.02, 1.9 * size, 1.7 * size, 0.06, cut)
  k.box(x, at(1.98), z + 0.02, 0.9 * size, 0.3 * size, 0.06, cut)
  const scroll: Vec2[] = [
    [-1.06, 0.1],
    [-0.7, -0.06],
    [-0.2, 0.04],
    [0.2, 0.04],
    [0.7, -0.06],
    [1.06, 0.1],
    [1, 0.24],
    [0.66, 0.12],
    [0.2, 0.2],
    [-0.2, 0.2],
    [-0.66, 0.12],
    [-1, 0.24],
  ]
  relief(k, mirror(x, y, 1, scroll, size), z, z + 0.13, stone, 0.012)
  for (const s of both) {
    relief(k, mirror(x, y, s, yale, size), z + 0.04, z + 0.16, stone, 0.014)
    for (const [u, v] of [
      [1.02, 1.86],
      [0.66, 1.84],
    ])
      k.rod(x + s * 0.8 * size, at(1.56), z + 0.13, x + s * u * size, at(v), z + 0.1, 0.014, stone, 5)
    k.rod(x + s * 1.04 * size, at(0.62), z + 0.1, x + s * 1.15 * size, at(1.0), z + 0.08, 0.014, stone, 5)
  }
  const shield: Vec2[] = [
    [0, 0.26],
    [0.24, 0.42],
    [0.37, 0.7],
    [0.38, 1.22],
    [-0.38, 1.22],
    [-0.37, 0.7],
    [-0.24, 0.42],
  ]
  relief(k, mirror(x, y, 1, shield, size), z + 0.04, z + 0.17, stone, 0.012)
  quarters(k, x, at(0.8), z + 0.172, 0.33 * size, 0.38 * size, cut)
  const crest: Vec2[] = [
    [-0.22, 1.26],
    [0.22, 1.26],
    [0.2, 1.5],
    [0.44, 1.62],
    [0.36, 1.82],
    [0.2, 1.74],
    [0.14, 1.98],
    [0, 2.1],
    [-0.14, 1.98],
    [-0.2, 1.74],
    [-0.36, 1.82],
    [-0.44, 1.62],
    [-0.2, 1.5],
  ]
  relief(k, mirror(x, y, 1, crest, size), z + 0.04, z + 0.16, stone, 0.014)
  k.box(x, at(1.42), z + 0.165, 0.3 * size, 0.06 * size, 0.02, '#4c4333')
}
