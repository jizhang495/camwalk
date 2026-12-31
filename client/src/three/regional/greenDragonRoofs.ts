import { chimneyPot, type Point } from '../blocks/botolphMasonry'
import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'

// The tiled roof sags between the stacks. Keep the courses continuous
// across the dips and let the rear returns meet its back slope.
// https://www.geograph.org.uk/photo/7853272
// https://www.geograph.org.uk/photo/6754242
export const tiles = 'mossyClay:#5d4c40'
const iron = 'enamel:#302b26'
const plaster = 'render:#eee9df'
const ridge = -3.06
const brow = 0.51
const eaves = 4.98
const peak = 8.39

// X, variation at the gutter and variation along the ridge, in metres.
const stations = [
  [-0.13, -0.02, -0.18],
  [2.91, -0.033, -0.12],
  [6.41, 0.015, -0.045],
  [8.67, 0.022, 0.065],
  [11.34, 0.011, -0.069],
  [13.47, 0.054, 0.01],
  [15.16, 0.045, -0.04],
  [19.33, 0.009, -0.024],
  [22.5, 0.05, 0.056],
  [28.61, 0, -0.036],
]

function run(k: Kit) {
  for (let i = 1; i < stations.length; i++) {
    const [l, lowL, highL] = stations[i - 1],
      [r, lowR, highR] = stations[i]
    const left: Point = [l, peak + highL, ridge],
      right: Point = [r, peak + highR, ridge]
    const a: Point = [l, eaves + lowL, brow],
      b: Point = [r, eaves + lowR, brow]
    k.tri(a, b, right, tiles, [
      [l, 0],
      [r, 0],
      [r, 4.94],
    ])
    k.tri(a, right, left, tiles, [
      [l, 0],
      [r, 4.94],
      [l, 4.94],
    ])
    const c: Point = [l, 4.93, -6.62],
      d: Point = [r, 4.93, -6.62]
    k.tri(d, c, left, tiles, [
      [r, 0],
      [l, 0],
      [l, 4.94],
    ])
    k.tri(d, left, right, tiles, [
      [r, 0],
      [l, 4.94],
      [r, 4.94],
    ])
    k.rod(...left, ...right, 0.067, 'agedClay:#5a4939', 7)
    k.rod(...a, ...b, 0.088, iron, 8)
  }
  k.box(14.24, 4.919, 0.36, 28.74, 0.113, 0.281, iron)
  k.box(14.24, 4.903, -6.484, 28.74, 0.112, 0.285, iron)
  for (const x of [0, 28.47]) {
    const tip: Point = [x, x ? 8.35 : 8.216, ridge]
    const l: Point = [x, 4.903, brow],
      r: Point = [x, 4.903, -6.62]
    k.tri(l, r, tip, x ? 'render:#eadfca' : plaster)
    k.rod(...l, ...tip, 0.074, iron, 5)
    k.rod(...r, ...tip, 0.074, iron, 5)
  }
}

function dormer(k: Kit, x: number, h: number) {
  // Cheeks die into the tiled slope under a nearly flat lead cover.
  const z = -0.36,
    y = 5.79 + h
  k.box(x, y + 0.531, z, 1.24, 1.073, 0.093, '#b2a79b')
  sashWindow(k, x, y + 0.547, z + 0.054, 1.127, 0.982, 4, '#eeeae2')
  k.box(x, y + 0.544, z + 0.132, 0.068, 0.974, 0.048, '#ebe7db')
  for (const u of [x - 0.61, x + 0.61])
    k.tri([u, y - 0.09, z], [u, y + 1.058, z], [u, y + 1.058, -1.73], '#7c7168')
  k.box(x, y + 1.074, -0.937, 1.321, 0.082, 1.39, 'metal:#938f85')
  k.box(x, y + 0.024, z + 0.072, 1.259, 0.067, 0.238, '#e5dfd5')
}

function stacks(k: Kit) {
  // The broad central stack is directly above the inglenook. No pots on
  // either of the pub stacks. The narrower stacks serve the houses.
  const brick = 'brick:#6c4939:#857265'
  k.box(8.68, 8.49, -3.02, 1.46, 1.86, 0.961, brick)
  for (const y of [8.59, 8.68, 9.36]) k.box(8.68, y, -3.02, 1.534, 0.076, 1.06, brick)
  k.box(8.68, 7.935, -2.488, 1.53, 0.17, 0.178, 'metal:#a6a09a', 0.74)
  // The smaller chimney rises outside the west gable, with rendered offsets.
  k.box(-0.18, 1.517, -2.149, 0.65, 3.84, 1.07, plaster)
  k.box(-0.065, 5.036, -2.149, 0.466, 3.46, 0.761, plaster)
  k.box(-0.057, 8.083, -2.149, 0.435, 2.72, 0.692, 'stock:#91765b:#b9a78b')
  k.box(-0.057, 9.36, -2.149, 0.495, 0.104, 0.754, brick)
  for (const [x, top] of [
    [19.29, 9.24],
    [24.92, 9.03],
  ]) {
    k.box(x, 8.257, ridge, 0.91, 2 * (top - 8.257), 0.728, 'stock:#8c745b')
    k.box(x, top, ridge, 1.012, 0.12, 0.828, 'stock:#947f67')
    for (const dx of [-0.212, 0.212]) chimneyPot(k, x + dx, top + 0.06, ridge)
  }
}

function returnRoof(k: Kit, x: number, z: number, plaster: string) {
  const h = 7.93,
    half = 3.2,
    depth = 9.1
  for (const s of [-1, 1]) {
    // The roof falls along X, meeting the rear slope over the main range.
    k.box(
      x + (s * half) / 2,
      (h + 4.92) / 2,
      z,
      Math.hypot(half, h - 4.92),
      0.108,
      depth,
      tiles,
      0,
      0,
      -s * Math.atan2(h - 4.92, half)
    )
  }
  k.tri([x + 3.02, 4.88, z - 4.44], [x - 3.02, 4.88, z - 4.44], [x, h, z - 4.44], plaster)
  k.box(x, h, z, 0.137, 0.127, depth, tiles)
}

export function greenDragonRoofs(k: Kit) {
  run(k)
  for (const [x, h] of [
    [1.915, 0.044],
    [6.24, 0.018],
    [11.48, 0.007],
    [17.93, 0.06],
    [23.69, 0.064],
  ])
    dormer(k, x, h)
  stacks(k)
  returnRoof(k, 10.51, -7.48, plaster)
  returnRoof(k, 25.045, -7.55, 'render:#e9dfca')
  k.box(3.86, 3.516, -9.116, 7.55, 0.112, 6.08, 'slate:#605e58', -0.126)
  for (const x of [0.27, 7.47]) k.tri([x, 3.13, -11.9], [x, 3.13, -6.36], [x, 3.87, -6.36], plaster)
}
