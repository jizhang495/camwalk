import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, on, slope, stack, wall, white } from '../regional/defrevilleParts'
import type { Point } from '../regional/homeFinish'
import { blue, tackleWindow } from '../regional/ferryWindows'
import { door, opening } from '../regional/gwydirParts'
import {
  corner,
  depth,
  rearCorner as e,
  ridge,
  rowPoint,
  rowYaw,
  slate,
} from '../regional/places/plans/ferryLane'
import type { BuildingDetail } from './types'

// Two street windows and a blocked doorway turn the corner of Ferry Lane.
// https://capturingcambridge.org/chesterton-2/ferry-lane/2-4-ferry-lane-chesterton/
const [a, b, c, d] = corner
const eaves = 5.843
const stock = coat('brick:#935643:#9c7a68:.71')
const paint = coat('painted:#ddd8cc')
const base = { brick: stock, red: stock, stone: white }
const top = { brick: paint, red: paint, stone: white }

function upperWindow(k: Kit, x: number) {
  const y = 4.84
  for (const s of [-1, 0, 1]) {
    const u = x + s * 0.604
    k.box(u, y, -0.106, 0.593, 1.51, 0.03, s ? 'glass:#91a6ad' : 'glass:#789097')
    if (s) k.box(u, y + 0.421, -0.067, 0.586, 0.062, 0.087, white)
  }
  for (const m of [-1.5, -0.5, 0.5, 1.5]) k.box(x + m * 0.604, y, -0.047, 0.077, 1.611, 0.112, white)
  for (const h of [y - 0.78, y + 0.78]) k.box(x, h, -0.038, 1.907, 0.082, 0.111, white)
  k.box(x, y - 0.871, 0.018, 2.024, 0.113, 0.207, white)
}

function board(k: Kit, x: number, w: number) {
  k.box(x, 1.767, 0.015, w, 1.952, 0.083, blue)
  k.box(x, 1.727, 0.059, w - 0.073, 1.393, 0.052, '#dadbd2')
  const sign = (word: string, y: number, width: number, height: number, col: string) =>
    k.sign(x, y, 0.092, width, height, word, 'transparent', col, 0, {
      weight: 900,
      border: false,
      font: 'Arial,sans-serif',
    })
  sign('Fish', 2.163, 0.88, 0.343, '#95403d')
  sign('DRENNAN', 1.849, w - 0.159, 0.407, '#214d82')
  sign('E·S·P', 1.347, w - 0.567, 0.38, '#4a8139')
}

function frontage(k: Kit, p: Vec2, q: Vec2, glazed: boolean) {
  const width = Math.hypot(q[0] - p[0], q[1] - p[1])
  const x = width * (glazed ? 0.673 : 0.381)
  const w = glazed ? Math.min(2.67, width * 0.536) : width * 0.648
  // The former central entrance is boarded. A second narrow door
  // survives at the end of the High Street elevation beside No. 180.
  const entry = opening(width - 0.471, 0.776, 0.117, 2.836, 0.131)
  const lo = 0.908,
    hi = 2.921
  wall(k, p, q, 3.234, base, {
    lights: glazed ? [{ x, w, low: lo, top: hi, panes: 'open', deep: 0.122 }] : [{ ...entry, panes: 'open' }],
    more: () => {
      if (glazed) tackleWindow(k, x, w, lo, hi)
      else {
        board(k, x, w)
        door(k, entry, { kind: 'boards', frame: blue, paint: '#273d5c', over: 0.379 })
      }
      k.box(x, 3.031, 0.137, w - 0.239, 0.174, 0.059, '#c3c0af')
      if (glazed) {
        k.box(1.131, 0.461, 0.123, 0.711, 0.943, 0.236, 'metal:#343626')
        k.box(1.131, 0.942, 0.137, 0.752, 0.048, 0.278, 'metal:#484938')
        k.box(1.131, 0.818, 0.248, 0.482, 0.042, 0.018, '#bdb7a9')
      }
    },
  })
  const centre = width * (glazed ? 0.591 : 0.521)
  wall(k, p, q, eaves, top, {
    base: 3.234,
    lights: [{ x: centre, w: 1.908, low: 4.01, top: 5.657, panes: 'open', deep: 0.132 }],
    more: () => upperWindow(k, centre),
  })
}

function infill(k: Kit, w: number) {
  const x = w / 2,
    cream = '#d8d0bb'
  k.box(x, 1.488, 0.017, w - 0.163, 2.986, 0.047, '#8a7660')
  k.box(x, 4.367, 0.015, 0.758, 1.104, 0.041, '#c7bfb2')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.416, 4.41, 0.074, 0.084, 1.22, 0.16, cream)
    k.box(x + s * 0.509, 4.898, 0.052, 0.143, 0.294, 0.177, cream)
  }
  k.box(x, 5.032, 0.102, 1.072, 0.113, 0.158, cream)
  for (const i of [-2, -1, 0, 1, 2]) k.box(x + i * 0.146, 3.797, 0.052, 0.082, 0.106, 0.173, cream)
  stack(k, {
    u: [0.206, w - 0.206],
    v: [0.023, 0.934],
    foot: eaves - 0.771,
    top: ridge + 0.237,
    brick: stock,
    flare: 0.099,
    pots: 0,
  })
}

function cornerRoof(k: Kit) {
  const tile = coat(slate)
  const [A, B, C, D, E] = [...corner, e].map(([u, v]): Point => [u, eaves, -v])
  // The ridges from High Street and Ferry Lane meet behind the corner stack.
  const lane: Point = [a[0] / 2, ridge, -(a[1] + e[1]) / 2],
    high: Point = [0, ridge, -depth / 2]
  const joint: Point = [a[0] / 2, ridge, -depth * 0.673]
  for (const t of [
    [A, B, joint],
    [A, joint, lane],
    [B, C, joint],
    [C, D, high],
    [C, high, joint],
    [E, lane, joint],
    [E, joint, high],
  ])
    slope(k, t, tile)
  stack(k, {
    u: [-0.318, 0.163],
    v: [1.074, 2.633],
    foot: eaves - 0.136,
    top: ridge + 0.516,
    brick: stock,
    flare: 0.055,
    pots: 1,
    high: 0.181,
  })
}

function shop(k: Kit) {
  frontage(k, a, b, true)
  frontage(k, c, d, false)
  wall(k, b, c, 3.234, base)
  const w = Math.hypot(c[0] - b[0], c[1] - b[1])
  wall(
    k,
    b,
    c,
    [
      [0, eaves],
      [w / 2, eaves + 0.727],
      [w, eaves],
    ],
    top,
    { base: 3.234, more: () => infill(k, w) }
  )
  const rear = Math.hypot(a[0], a[1] - e[1])
  wall(
    k,
    e,
    a,
    [
      [0, eaves],
      [rear / 2, ridge],
      [rear, eaves],
    ],
    top
  )
  wall(
    k,
    d,
    e,
    [
      [0, eaves],
      [depth / 2, ridge],
      [e[1], eaves],
    ],
    top
  )
  for (let i = 0; i < 3; i++)
    on(k, corner[i], corner[i + 1], (w) => {
      k.box(w / 2, 3.137, 0.067, w + 0.072, 0.349, 0.133, blue)
      k.box(w / 2, 3.339, 0.132, w + 0.135, 0.094, 0.216, '#3d4443')
      k.box(w / 2, eaves - 0.052, 0.049, w + 0.086, 0.128, 0.152, '#3b3937')
    })
  cornerRoof(k)
}

export default {
  id: 'w135760627',
  name: 'F J & F J Farrington',
  aliases: ['F J Farrington', 'Farringtons Fishing Tackle', '2–4 Ferry Lane'],
  view: [1830.242, -1593.48, 1825.34, -1580.072, 2.123],
  eaves,
  roofRise: ridge - eaves,
  wall: paint.tint,
  roof: slate,
  mass(k, site) {
    if (site.points.length !== 6) return false
    const [x, z] = rowPoint(0, 0)
    const grade = k.scope === 'building' ? 0 : terrainHeight(x, z) - foundationLevel(site)
    k.at(x, grade, z, rowYaw, () => shop(k))
    return true
  },
} satisfies BuildingDetail
