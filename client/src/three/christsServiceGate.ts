import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { rigid, type Kit } from './kit'
import { foliage, leafSprays } from './plants'
import { length, yawOf } from './roadPlan'

// Christ's College, private drive w813410467. John Sutton, 3 July 2023.
// https://www.geograph.org.uk/photo/7530116
// The mapped wall changes direction at the drive centre. Keep the closed
// leaves on both segments of w147488083. The posts, fixed panel and
// grille inset are estimates from across Hobson Street.
const iron = 'enamel:#27272c',
  wire = 'metal:#555253',
  light = '#dddcd2',
  stock = 'mixedStock:#c0b59f:#bbae94:0.77'
const hinge = 1.91,
  latch = 1.89
// Metres south of the north corner of the cycle court. The court painter
// continues its splash courses up to the two jambs.
export const cycleOpening = [0.66, 1.77] as const

// The low square post stands on the kerb side of the footway, in front
// of the stock pier. The centre of the drive lies 3.6 m to its north.
export const servicePost = { pos: [277.07, -292.13] as Vec2, r: 0.131, h: 0.86 }

function streetPost(k: Kit) {
  const [x, z] = servicePost.pos
  k.at(x, 0.026, z, -1.355, () => {
    const paint = 'enamel:#34343a',
      edge = 'metal:#60605f'
    k.box(0, 0.371, 0, 0.179, 0.764, 0.164, paint)
    for (const y of [0.284, 0.336, 0.696, 0.747]) k.box(0, y, 0, 0.19, 0.018, 0.176, edge)
    for (const s of [-1, 1]) k.box(0.076 * s, 0.515, 0.082, 0.011, 0.347, 0.012, edge)
    k.box(0, 0.769, 0, 0.19, 0.031, 0.176, paint)
    k.cyl(0, 0.809, 0, 0.062, 0.122, 0.051, paint, 4, 0, Math.PI / 4)
  })
}

// The gable and rainwater pipe remain visible beside the hinge. A fine
// fixed screen closes this short segment without a solid rendered wall.
function hingeScreen(k: Kit) {
  const end = hinge - 0.042
  for (const y of [0.127, 2.079]) k.box(end / 2, y, 0, end, 0.032, 0.044, wire)
  for (let i = 1; i < 19; i++) k.box((end * i) / 19, 1.103, -0.01, 0.004, 1.921, 0.004, wire)
  for (let i = 1; i < 20; i++) k.box(end / 2, 0.143 + i * 0.096, -0.006, end, 0.004, 0.004, wire)
  k.box(end - 0.237, 1.101, 0, 0.038, 2.018, 0.052, 'metal:#676765')
  k.box(end - 0.116, 1.532, 0.046, 0.202, 0.767, 0.094, 'enamel:#656762')
  k.box(end - 0.116, 1.539, 0.102, 0.161, 0.712, 0.019, 'enamel:#828480')
}

function meshLeaf(k: Kit, start: number, end: number) {
  const w = end - start,
    x = (start + end) / 2
  for (const u of [start + 0.026, end - 0.026]) k.box(u, 1.218, 0, 0.052, 2.253, 0.067, iron)
  for (const y of [0.12, 1.215, 2.317]) k.box(x, y, 0, w - 0.091, 0.054, 0.068, iron)
  const n = Math.round((w - 0.104) / 0.064)
  for (let i = 1; i < n; i++)
    k.box(start + 0.052 + ((w - 0.104) * i) / n, 1.219, -0.018, 0.005, 2.173, 0.005, wire)
  for (let i = 1; i < 34; i++) {
    if (i === 17) continue
    k.box(x, 0.143 + (2.152 * i) / 34, -0.013, w - 0.09, 0.005, 0.005, wire)
  }
}

// Traffic notice above the two access controls. The neighbouring contractor
// notices and fencing in the 2023 photograph were temporary.
function turnPlate(k: Kit) {
  const red = '#ab2628',
    ink = '#222326'
  k.box(0, 0, 0.194, 0.534, 0.527, 0.041, 'metal:#888784')
  k.cyl(0, 0, 0.222, 0.246, 0.246, 0.019, red, 28, Math.PI / 2)
  k.cyl(0, 0, 0.234, 0.193, 0.193, 0.009, light, 28, Math.PI / 2)
  k.box(-0.074, -0.032, 0.242, 0.047, 0.181, 0.011, ink)
  k.box(-0.015, 0.049, 0.242, 0.154, 0.048, 0.011, ink)
  k.tri([0.037, -0.033, 0.249], [0.159, 0.047, 0.249], [0.037, 0.129, 0.249], ink)
  k.box(0, 0, 0.251, 0.432, 0.039, 0.009, red, 0, 0, Math.PI / 4)
  k.box(0, -0.448, 0.196, 0.466, 0.335, 0.046, ink)
  k.box(0, -0.448, 0.221, 0.431, 0.298, 0.009, light)
  k.sign(0, -0.386, 0.231, 0.367, 0.13, 'Except', 'transparent', ink, 0, {
    font: 'Arial, sans-serif',
    height: 0.74,
    border: false,
  })
  for (const x of [-0.079, 0.079]) {
    k.cyl(x, -0.529, 0.23, 0.052, 0.052, 0.012, ink, 12, Math.PI / 2)
    k.cyl(x, -0.529, 0.236, 0.039, 0.039, 0.008, light, 12, Math.PI / 2)
  }
  k.box(-0.007, -0.481, 0.244, 0.134, 0.014, 0.007, ink)
  k.box(-0.049, -0.502, 0.243, 0.014, 0.09, 0.007, ink, 0, 0, -0.66)
  k.box(0.059, -0.495, 0.243, 0.014, 0.091, 0.007, ink, 0, 0, 0.52)
}

function intercom(k: Kit, x: number) {
  k.box(x, 1.207, 0.204, 0.149, 0.224, 0.067, iron)
  k.box(x, 1.213, 0.241, 0.098, 0.178, 0.012, 'metal:#aaa9a1')
  for (let i = 0; i < 4; i++) k.box(x, 1.278 - i * 0.014, 0.249, 0.062, 0.006, 0.006, '#444345')
  k.cyl(x, 1.163, 0.251, 0.019, 0.019, 0.014, iron, 7, Math.PI / 2)
}

function cycleGate(k: Kit, w: number) {
  const [a, b] = cycleOpening
  // Retain the bed beneath the individual coping slabs in w147487987.
  // The slabs are rigid and this long wall follows the street slope.
  k.box(w / 2, 2.984, 0, w + 0.05, 0.129, 0.405, 'stone:#9c8d7a')
  for (const [left, right, bottom] of [
    [-0.012, a, -0.094],
    [a, b, 2.171],
    [b, w, -0.094],
  ]) {
    k.box(
      (left + right) / 2,
      (bottom + 2.963) / 2,
      0,
      right - left,
      2.963 - bottom,
      0.35,
      left === b ? 'stock:#a2917a' : stock
    )
  }
  const centre = (a + b) / 2
  k.box(centre, 2.217, 0, b - a + 0.253, 0.102, 0.365, 'honedStone:#9b8d76')
  for (const x of [a + 0.026, b - 0.026]) k.box(x, 1.097, 0, 0.059, 2.158, 0.081, iron)
  for (const y of [0.116, 1.047, 2.132]) k.box(centre, y, 0, b - a - 0.096, 0.034, 0.055, iron)
  for (let i = 1; i < 11; i++) k.box(a + 0.026 + ((b - a - 0.052) * i) / 11, 1.12, 0, 0.018, 2.052, 0.021, iron)
  intercom(k, a - 0.187)
  // Dark college plaque with an inset plate. The small print is unclear.
  k.box(0.19, 1.879, 0.201, 0.392, 0.521, 0.058, 'enamel:#28292f')
  k.box(0.19, 1.852, 0.233, 0.368, 0.098, 0.014, light)
  k.sign(0.19, 1.852, 0.244, 0.339, 0.065, 'CHRIST’S COLLEGE', 'transparent', '#373331', 0, {
    height: 0.68,
    border: false,
    pixelsPerMetre: 720,
  })
  k.box(0.19, 2.025, 0.235, 0.09, 0.075, 0.017, '#a0977a')
  k.tri([0.145, 1.992, 0.243], [0.19, 1.95, 0.243], [0.235, 1.992, 0.243], '#a0977a')
  k.box(0.19, 1.728, 0.233, 0.283, 0.014, 0.014, '#c7bda4')
}

// The tree behind the grille hangs over the wall in the July view. Retain
// the TL4555 stem and main canopy in centreTrees. The lower fork is an
// estimate from the 4–10 m first returns over the cycle court.
function cycleCourtCanopy(k: Kit) {
  const rand = rng(7530116)
  const leaves = foliage('#788e58')
  rigid(k, k.ground(0, 0), () => {
    k.rod(0, 0.63, 0, -0.94, 4.24, -0.55, 0.107, '#50483e', 6)
    for (const [u, y, v, r] of [
      [-2.95, 4.6, -1.3, 1.92],
      [-1.69, 6.98, -2.45, 1.8],
      [-2.53, 5.4, 1.44, 2.2],
      [-0.64, 7.2, 1.22, 2.12],
      [-0.9, 8.63, 1.94, 1.76],
      [0.48, 8.19, -1.05, 1.66],
      [-1.95, 5.56, -2.93, 1.67],
      [-2.24, 7.53, -1.05, 1.72],
      [-2.54, 5.94, -3.34, 1.22],
      [-2.06, 7.39, -3.16, 1.31],
      [-1.98, 8.69, -1.71, 1.47],
    ]) {
      k.rod(-0.94, 4.24, -0.55, u, y, v, 0.057, '#615546', 5)
      // Fine sprays silhouette against the sky above the gate. Only the
      // two largest forks have an opaque core, well inside the leaves.
      if (r > 2) k.ball(u, y, v, r * 0.43, r * 0.49, r * 0.37, leaves.core)
      leafSprays(k, [u, y, v], r, leaves, rand, Math.round(r * 76))
    }
  })
}

export function serviceGateway(k: Kit, wall: Vec2[]) {
  streetPost(k)
  k.at(286.1, 0, -291.4, 0, () => cycleCourtCanopy(k))
  // Local +X runs south from X staircase, +Z towards the pavement.
  const span = (i: number, paint: (w: number) => void) => {
    const a = wall[i],
      b = wall[i - 1]
    k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
  }
  span(4, (w) => {
    hingeScreen(k)
    k.box(hinge, 1.16, 0, 0.083, 2.467, 0.096, iron)
    meshLeaf(k, hinge + 0.046, w - 0.008)
  })
  span(3, (w) => {
    meshLeaf(k, 0.008, latch - 0.052)
    k.box(0.056, 1.215, 0.042, 0.188, 0.087, 0.044, iron)
    k.box(latch, 1.223, 0, 0.105, 2.586, 0.123, iron)
    const mid = (w + latch) / 2,
      width = w - latch + 0.011
    // Stained lower courses retain their lime pointing down to the path.
    k.box(mid, 1.643, 0, width, 2.638, 0.35, stock)
    k.box(mid, 0.115, 0, width, 0.418, 0.362, 'mixedStock:#9d998e:#978d7b:0.79')
    k.box((w + latch) / 2, 2.996, 0, w - latch + 0.036, 0.113, 0.405, 'stone:#9c8d7a')
    rigid(k, k.ground(latch + 0.642, 0), () => k.at(latch + 0.642, 2.183, 0, 0, () => turnPlate(k)))
    intercom(k, latch + 0.182)
  })
  span(2, (w) => cycleGate(k, w))
}
