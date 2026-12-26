import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { both, brass, gauged, iron, ivory, lights, shopDoor, sill, stack, step } from './peasHillFronts'
import { plainSash } from './sashWindow'
import type { BuildingDetail, Elevation } from './types'

// Looking into the court from Wheeler Street and back from the loading bay.
// https://www.greatercambridgeplanning.org/media/mb3hcw3x/wheeler-street-parson-s-court.pdf#page=1
// https://www.cambridge.gov.uk/media/juqe4myw/appendix-08-draft-corn-exchange-design-and-access-statement-part-1.pdf#page=14
const id = 'w1095394769'
const gault = 'stock:#c7bba1'
const stone = 'stone:#d3c8b0'
const slate = 'slate:#8c9092'
type Point = [number, number, number]

// Two distinct, low hipped roofs along the passage. The service wing
// occupies most of the mapped area but sits below the attic sills.
function hip(k: Kit, l: number, r: number, eave: number, ridge: number, wall: string) {
  const w = r - l
  const mid = (l + r) / 2
  k.box(mid, (6.262 + eave) / 2, -3.24, w, eave - 6.262, 6.521, wall)
  k.box(mid, eave - 0.088, 0.052, w, 0.149, 0.238, iron)
  const a: Point = [l, eave, 0.051],
    b: Point = [r, eave, 0.051]
  const c: Point = [r, eave, -6.528],
    d: Point = [l, eave, -6.528]
  const v: Point = [mid, ridge, -2.059]
  const u: Point = [mid, ridge, -4.463]
  k.tri(a, b, v, slate)
  k.tri(c, d, u, slate)
  const run = Math.hypot(w / 2, ridge - eave)
  k.tri(b, c, u, slate, [
    [0, 0],
    [6.579, 0],
    [4.514, run],
  ])
  k.tri(b, u, v, slate, [
    [0, 0],
    [4.514, run],
    [2.11, run],
  ])
  k.tri(d, a, v, slate, [
    [6.579, 0],
    [0, 0],
    [2.11, run],
  ])
  k.tri(d, v, u, slate, [
    [6.579, 0],
    [2.11, run],
    [4.514, run],
  ])
  k.box(mid, ridge, -3.261, 0.157, 0.113, 2.521, '#696968')
}

function tuscanDoor(k: Kit, face: Elevation) {
  const x = 1.043
  const base = step(k, id, face, x, 1.648)
  k.box(x, base + 1.286, 0.06, 1.368, 2.576, 0.122, '#423e38')
  k.box(x, base + 1.123, 0.116, 1.076, 2.196, 0.093, '#e1dacb')
  for (const s of both) {
    // Six raised panels and two Tuscan pilasters carrying a flat hood.
    for (const [y, h] of [
      [0.417, 0.569],
      [1.221, 0.743],
      [1.911, 0.319],
    ]) {
      const u = x + s * 0.241
      k.box(u, base + y, 0.16, 0.388, h, 0.031, '#938877')
      k.box(u, base + y, 0.174, 0.327, h - 0.073, 0.047, ivory)
    }
    const u = x + s * 0.694
    k.box(u, base + 1.287, 0.105, 0.171, 2.573, 0.193, ivory)
    k.box(u, base + 0.177, 0.113, 0.263, 0.361, 0.227, stone)
    for (const [y, w] of [
      [0.389, 0.217],
      [2.347, 0.221],
      [2.463, 0.275],
    ])
      k.box(u, base + y, 0.12, w, 0.089, 0.241, ivory)
  }
  panel(k, x, base + 2.39, 0.136, 1.053, 0.231, 'glass:#777776')
  k.box(x, base + 0.801, 0.176, 0.274, 0.061, 0.061, brass)
  k.cyl(x + 0.431, base + 1.051, 0.201, 0.041, 0.041, 0.084, brass, 8, Math.PI / 2)
  for (const [y, d, w, h] of [
    [2.617, 0.243, 1.648, 0.207],
    [2.764, 0.327, 1.78, 0.112],
    [2.857, 0.481, 1.882, 0.092],
  ])
    k.box(x, base + y, d / 2 - 0.015, w, h, d, ivory)
  k.box(x - 0.926, base + 1.473, 0.069, 0.144, 0.292, 0.11, '#756552')
}

function frontage(k: Kit, face: Elevation) {
  hip(k, -6.499, -1.861, 8.179, 9.182, 'stock:#beb19c')
  hip(k, -1.861, 6.498, 8.526, 10.102, gault)
  stack(k, -1.933, -2.692, 6.294, 9.871, gault)
  tuscanDoor(k, face)
  // MarketLanes.ts places the adjoining dark return and two service
  // doors on the last 4.4 m of this wall. Their lintel is at 3.32 m.
  k.box(-2.997, 0.114, 0.014, 6.952, 0.467, 0.093, 'stock:#89755d')
  for (const x of [-5.287, -3.099, -0.829]) {
    const y = 1.586
    lights(k, x, y, 1.081, 1.726, 3, 4)
    sill(k, x, y - 0.863, 1.081, stone)
    gauged(k, x, y + 0.863, 1.081, '#aa9171', '#8d755e')
  }
  for (const u of [-5.284, -3.104, -0.173, 2.77]) {
    const delta = u < -1.8 ? -0.131 : 0.114
    for (const [y, height] of [
      [4.496, 1.805],
      [7.103, 1.195],
    ]) {
      k.at(u, y + delta, y > 6 ? 0.026 : 0, 0, () => {
        lights(k, 0, 0, 1.129, height, 3, y > 6 ? 3 : 4)
        sill(k, 0, -height / 2, 1.129, stone)
        gauged(k, 0, height / 2, 1.129, '#ab9472', '#82715e')
      })
    }
  }
  k.box(0, 5.982, 0.05, face.w, 0.087, 0.161, 'stock:#af9879')
  for (const x of [-6.252, -1.867, 5.962]) {
    const top = x < 0 ? 8.158 : 8.493
    const base = x < 0 ? 0 : 3.303
    k.cyl(x, (base + top) / 2, 0.117, 0.061, 0.061, top - base, iron, 8)
    for (const y of [3.639, 6.241, 7.927]) k.box(x, y, 0.089, 0.177, 0.047, 0.201, iron)
  }
}

export default {
  id,
  name: 'Parsons Court hipped houses',
  view: [145.349, -27.703, 139.827, -28.841, 3.213],
  wall: gault,
  roof: slate,
  roofRise: 0,
  facade(k, face) {
    const { x, w } = face
    if (x > 139 && w > 12) frontage(k, face)
    else if (x > 129 && x < 131 && w > 11) {
      // Three metres on the left abut the restaurant extension.
      for (const u of [-1.047, 1.621, 4.113])
        for (const y of [1.664, 4.427]) {
          if (u === 1.621 && y < 2) shopDoor(k, u, 1.164, step(k, id, face, u, 1.179), 2.391, '#41514a')
          else {
            plainSash(k, u, y, 0.022, 1.063, 1.457)
            sill(k, u, y - 0.728, 1.063, stone)
          }
        }
      k.box(0, 6.163, 0.048, w, 0.124, 0.223, iron)
      k.cyl(5.329, 3.124, 0.084, 0.054, 0.054, 6.241, iron, 8)
    } else if (x > 136 && x < 137 && w < 5) {
      // Bed the sashes against the slight skew in the rear yard line.
      k.box(0, 7.2, -0.128, w, 1.883, 0.258, 'stock:#beb19c')
      for (const u of [-1.132, 1.018])
        for (const y of [1.734, 4.644, 7.131]) {
          plainSash(k, u, y, 0.017, 1.077, y > 7 ? 1.096 : 1.482)
          sill(k, u, y - (y > 7 ? 0.548 : 0.741), 1.077, stone)
        }
      k.box(0, 8.05, 0.067, w, 0.139, 0.208, iron)
    }
    return true
  },
} satisfies BuildingDetail
