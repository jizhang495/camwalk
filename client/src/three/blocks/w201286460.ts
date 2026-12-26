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

function yard(k: Kit) {
  // Only the southern 13.6 m open to the service court. The rest abuts
  // the rear wing of the 1820s range.
  const end = 2.333,
    start = -11.291
  const pitch = (end - start) / 4
  k.box((end + start) / 2, 0.616, 0.032, end - start, 1.018, 0.118, 'stock:#94836d')
  k.box((end + start) / 2, 3.587, 0.039, end - start, 0.209, 0.217, aged)
  for (let i = 0; i < 4; i++) {
    const x = start + (i + 0.5) * pitch
    panes(k, x, 2.448, 2.475, 1.295, 6, 3, '#d7d4c4', i % 2 ? 'glass:#53616c' : 'glass:#495b64')
    k.box(x, 2.442, 0.077, 0.099, 1.374, 0.132, aged)
    k.box(x, 1.707, 0.074, 2.694, 0.157, 0.207, aged)
    k.box(x, 3.254, 0.021, 2.747, 0.205, 0.144, 'stock:#9f896e')
    for (const s of sides) k.box(x + s * 1.269, 2.456, 0.053, 0.091, 1.422, 0.117, aged)
    k.box(x - pitch / 2 + 0.167, 2.048, 0.032, 0.335, 3.14, 0.213, 'stock:#aa9578')
  }
  for (const x of [-10.814, -3.986, 1.925]) pipe(k, x, 3.706, 0.472)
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
