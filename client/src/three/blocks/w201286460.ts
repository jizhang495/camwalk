import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, iron, panel, panes, pipe, sides, slate } from './oldPress'

// Between the Troup warehouses and the Silver Street ranges. The 1 m
// surface shows three asymmetric ridges with the steeper faces north.
// Compare the adjacent printing works section in the 2008 assessment.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=37
const stock = 'stock:#bba98c'
const sheet = 'metal:#858481'
const eave = 3.704

function roofLight(k: Kit, left: number, ridge: number, right: number, y: number, front: number, rear: number) {
  const z = (front + rear) / 2,
    depth = front - rear
  const rise = y - eave
  const angle = Math.atan2(rise, right - ridge)
  const slope = Math.hypot(right - ridge, rise)
  k.box(
    (left + ridge) / 2,
    eave + rise / 2,
    z,
    Math.hypot(ridge - left, rise),
    0.104,
    depth,
    sheet,
    0,
    0,
    Math.atan2(rise, ridge - left)
  )
  k.box((ridge + right) / 2, eave + rise / 2, z, slope, 0.064, depth, 'glass:#819194', 0, 0, -angle)
  k.box(ridge, y, z, 0.204, 0.147, depth + 0.193, iron)
  k.box(right, eave + 0.089, z, 0.224, 0.153, depth, iron)
  for (let i = 0; i <= 10; i++) {
    const u = rear + (depth * i) / 10
    k.box((ridge + right) / 2, eave + rise / 2 + 0.094, u, slope, 0.094, 0.082, iron, 0, 0, -angle)
    if (i % 2 === 0)
      k.box(
        (left + ridge) / 2,
        eave + rise / 2 + 0.066,
        u,
        Math.hypot(ridge - left, rise),
        0.055,
        0.072,
        'metal:#6d6f70',
        0,
        0,
        Math.atan2(rise, ridge - left)
      )
  }
  k.tri([left, eave, front - 0.091], [right, eave, front - 0.091], [ridge, y, front - 0.091], stock)
  k.tri([right, eave, rear + 0.091], [left, eave, rear + 0.091], [ridge, y, rear + 0.091], stock)
}

// The dotted canopy on the ground plan spans the last part of the
// recess. Its steel beams are visible through the Mill Lane gateway.
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=22
// https://rhollick.wordpress.com/2025/12/15/hinc-lucem-et-pocula-sacra/
function canopy(k: Kit) {
  const steel = 'metal:#383d42'
  k.box(0.144, 3.592, 2.318, 4.364, 0.092, 4.716, 'metal:#727271')
  for (const x of [-1.979, -0.064, 2.056]) {
    k.box(x, 3.342, 2.341, 0.076, 0.334, 4.809, steel)
    for (const y of [3.172, 3.514]) k.box(x, y, 2.341, 0.184, 0.051, 4.812, iron)
  }
  for (const z of [0.183, 1.572, 3.061, 4.497]) k.box(0.024, 3.438, z, 4.127, 0.149, 0.097, steel)
  // The yard rises about 0.75 m above the works' datum. Recess the
  // condenser into the solid return at x = 2.31, beside the last sash.
  k.box(2.303, 2.586, 3.874, 0.321, 0.848, 1.046, 'metal:#a5a39b')
  for (const s of sides) k.box(2.226, 2.119, 3.874 + s * 0.431, 0.253, 0.086, 0.099, steel)
  k.cyl(2.124, 2.586, 3.958, 0.364, 0.364, 0.052, steel, 12, 0, 0, Math.PI / 2)
  for (let j = -3; j <= 3; j++)
    k.box(2.081, 2.586 + j * 0.093, 3.958, 0.032, 0.025, 0.734 - j * j * 0.025, sheet)
}

function yard(k: Kit) {
  // The 2008 plan shows a mostly blind service wall. The large glazed
  // bays alongside the stair belong to the taller range across the yard.
  k.box(-4.479, 0.616, 0.032, 13.624, 1.018, 0.118, 'stock:#94836d')
  k.box(-4.479, 3.596, 0.039, 13.624, 0.146, 0.217, aged)
  panes(k, -9.423, 2.164, 0.832, 1.516, 2, 4, '#d7d4c4', 'glass:#495b64')
  k.box(-9.423, 1.302, 0.074, 1.054, 0.148, 0.207, aged)
  k.box(-9.423, 3.087, 0.021, 1.102, 0.218, 0.144, 'stock:#9f896e')
  for (const x of [-5.91, -3.02]) {
    k.box(x, 2.927, 0.015, 0.692, 0.694, 0.107, 'stock:#a28c6b')
    panel(k, x, 2.927, 0.083, 0.582, 0.581, '#343433')
    for (let i = -2; i <= 2; i++) k.box(x, 2.927 + i * 0.101, 0.112, 0.591, 0.047, 0.084, iron, 0.282)
  }
  for (const x of [-10.814, -3.986]) pipe(k, x, 3.706, 0.472)
  canopy(k)
  k.box(-7.173, 4.57, -1.28, 0.774, 1.801, 0.653, sheet)
  k.box(-7.173, 5.522, -1.28, 0.947, 0.153, 0.864, iron)
  for (let i = 0; i < 5; i++) panel(k, -7.173, 5.33 - i * 0.129, -0.936, 0.63, 0.067, '#3b3f40')
}

export default {
  id: 'w201286460',
  name: 'Mill Lane north-light works',
  view: [-15.042, 243.128, -31.352, 235.939, 3.134],
  wall: stock,
  eaves: eave,
  roof: slate,
  roofRise: 0,
  facade(k, { x, z }) {
    if (x > -35 && z > 225) {
      yard(k)
      roofLight(k, -11.27, -5.115, -3.51, 6.331, -2.066, -21.571)
      roofLight(k, -3.51, 2.222, 3.936, 6.367, -2.061, -21.505)
      roofLight(k, 3.936, 9.738, 11.288, 6.487, -0.154, -21.511)
    }
    return true
  },
} satisfies BuildingDetail
