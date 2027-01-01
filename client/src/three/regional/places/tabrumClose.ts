import { rng } from '../../../art/pixel'
import type { Feature } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { windowGlass } from '../../wallPanel'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, panel, shaded, type Coat } from '../homeFinish'
import { solar } from '../janesCourt'
import type { Place } from '../placePainters'
import { pitched } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import {
  depth,
  fence,
  flowering,
  hallTree,
  latticeYaw,
  gardens,
  hallAt,
  hallYaw,
  porch,
  posts,
  rows,
  span,
  type Row,
} from './plans/tabrumClose'

const frame = '#e4e3dc',
  pipe = 'metal:#343132'
const hole = (kind: Hole['kind'], x: number, w: number, low: number, top: number, deep = 0.112): Hole => ({
  kind,
  x,
  w,
  low,
  top,
  deep,
  lights: 2,
})

function pane(k: Kit, o: Hole, seed: number, lowRail = false) {
  const h = o.top - o.low
  casement(k, o.x, o.low, o.w, h, -o.deep, 2, lowRail ? 'plain' : 'mixed', frame, seed)
  if (lowRail) bar(k, o.x, o.low + 0.343, -o.deep + 0.042, o.w - 0.086, 0.061, 0.062, frame)
  k.box(o.x, o.low - 0.023, -0.034, o.w + 0.075, 0.054, 0.206, frame)
}

// The inset bay, tall vented store, low sitting-room rail and split bedroom casement
// are legible in the cover photograph and plan of 7 Tabrum Close (Pocock & Shaw).
function entry(k: Kit, o: Hole, colour: string, seed: number, store = false) {
  const { x, low, w, top } = o,
    z = -o.deep
  const y = (low + top) / 2
  k.box(x, y, z - 0.019, w, top - low, 0.04, colour)
  if (store) {
    k.box(x, top - 0.092, z + 0.009, w - 0.073, 0.135, 0.018, '#484033')
    for (let i = 0; i < 3; i++) k.box(x, top - 0.145 + i * 0.049, z + 0.025, w - 0.087, 0.026, 0.033, colour)
  } else {
    windowGlass(k, x, top - 0.61, z + 0.005, w - 0.165, 0.986, seed, false, 'glass:#666f70')
    bar(k, x, top - 1.124, z + 0.022, w - 0.09, 0.046, 0.035, colour)
    k.box(x, top - 1.067, z + 0.031, 0.232, 0.041, 0.022, 'metal:#988767')
    const yh = low + 0.4
    for (const s of [-1, 1]) {
      k.box(x + s * 0.347, yh, z + 0.02, 0.022, 0.706, 0.032, colour)
      k.box(x, yh + s * 0.344, z + 0.02, 0.69, 0.026, 0.032, colour)
    }
  }
  for (const sign of [-1, 1]) k.box(x + (sign * (w - 0.054)) / 2, y, z + 0.035, 0.054, top - low, 0.07, frame)
  k.box(x, top - 0.028, z + 0.035, w - 0.092, 0.056, 0.07, frame)
  k.box(x + w / 2 - 0.113, low + 0.942, z + 0.062, 0.106, 0.024, 0.069, 'metal:#96928a')
}
function bungalow(k: Kit, no: number, stock: Coat, top: number) {
  const white = no === 7
  const colour = white ? frame : no > 21 ? '#21668c' : ['#d7d5c8', '#d8dcdb', '#425955', '#8e9c91'][no % 4]
  const recess = hole(
    'recess',
    (porch.left + porch.right) / 2,
    porch.right - porch.left,
    0.068,
    2.269,
    porch.inset
  )
  const locker = hole('door', 0.572, 0.76, 0.067, 2.244, 0.075),
    bedroom = hole('window', 6.196, 1.374, 0.974, 2.188)
  paintWall(k, {
    w: span,
    base: -0.33,
    tops: [
      [0, top],
      [span, top],
    ],
    holes: [locker, recess, bedroom],
    paint: () => stock,
    sills: 'street',
  })
  entry(k, locker, colour, no, true)
  pane(k, bedroom, no * 2 + 1)
  const inset = shaded(stock, 0.84)
  k.at(porch.left, 0, -porch.inset, 0, () => {
    const view = hole('window', 0.844, 1.236, 0.652, 2.221)
    const door = hole('door', 2.737, 0.918, 0.169, 2.212, 0.086)
    paintWall(k, {
      w: recess.w,
      base: 0.06,
      tops: [
        [0, recess.top],
        [recess.w, recess.top],
      ],
      holes: [view, door],
      phase: porch.left,
      paint: () => inset,
      sills: 'street',
    })
    pane(k, view, no * 2, true)
    entry(k, door, colour, 33 + no)
    if (white)
      k.sign(door.x - 0.228, 1.126, -0.019, 0.065, 0.07, '7', 'transparent', '#343432', 0, { border: false })
    k.box(door.x, 0.124, 0.076, 1.037, 0.102, 0.308, 'stone:#a09b8f')
  })
  k.box(recess.x, 0.037, -0.376, recess.w, 0.081, 0.914, 'stone:#88877d')
  k.cyl(4.482, 1.042, 0.071, 0.042, 0.042, 2.35, pipe, 7)
  k.rod(4.482, 2.18, 0.071, 4.482, top - 0.069, 0.264, 0.048, pipe, 7)
}

// The sales plan has a full-depth sitting room and a door out from
// the kitchen. Keep garden glazing opaque on these private homes.
function rear(k: Kit, no: number, stock: Coat, top: number) {
  const side = hole('window', 1.28, 0.88, 1.39, 2.15)
  const kitchen = hole('window', 2.73, 1.1, 1, 2.12)
  const door = hole('door', 3.86, 0.83, 0.112, 2.14, 0.079)
  const sitting = hole('window', 5.91, 2.23, 0.55, 2.16)
  paintWall(k, {
    w: span,
    base: -0.35,
    tops: [
      [0, top],
      [span, top],
    ],
    holes: [side, kitchen, door, sitting],
    paint: () => stock,
  })
  for (const o of [side, kitchen, sitting]) {
    windowGlass(k, o.x, (o.low + o.top) / 2, -o.deep, o.w, o.top - o.low, no + Math.floor(o.x))
    k.box(o.x, o.low - 0.018, -0.041, o.w + 0.086, 0.052, 0.182, frame)
    k.box(o.x, o.top - 0.029, -0.056, o.w, 0.058, 0.084, frame)
    if (o.w > 1) k.box(o.x, (o.low + o.top) / 2, -0.047, 0.063, o.top - o.low, 0.072, frame)
  }
  k.box(door.x, 1.126, -0.071, door.w, 2.028, 0.069, frame)
  windowGlass(k, door.x, 1.564, -0.027, door.w - 0.132, 0.979, no)
}

function ends(k: Kit, width: number, d: number, h: number, stock: Coat) {
  for (const s of [-1, 1])
    k.at(s > 0 ? width : 0, 0, s > 0 ? 0 : -d, (s * Math.PI) / 2, () => panel(k, 0, d, -0.36, h, 0, stock))
}

function run(k: Kit, row: Row) {
  const {
      at: [x, z],
      count,
      first,
      ridge,
    } = row,
    width = count * span
  const stock = coat(first === 22 ? 'brick:#ac7052:#c7b597:.74' : 'brick:#ba916d:#bdac96:.65')
  const eaves = 2.44
  k.at(x, 0, z, row.yaw, () => {
    for (let i = 0; i < count; i++) {
      const no = first + i
      k.at(i * span, 0, 0, 0, () => bungalow(k, no, stock, eaves))
      k.at((i + 1) * span, 0, -depth, Math.PI, () => rear(k, no, stock, eaves))
      // The south slopes at 3, 6, 20 and 21 are identified in the
      // 2014 and 2016 solar leases. The panel dimensions are estimates.
      if (no === 3 || no === 6 || no === 20 || no === 21) {
        const base = no > 9 ? 0 : -depth
        solar(
          k,
          [
            [span * i, eaves, base],
            [span * (i + 1), eaves, base],
            [span * (i + 1), ridge, -depth / 2],
            [span * i, ridge, -depth / 2],
          ],
          [0.14, 0.86, 0.17, 0.89],
          5,
          2
        )
      }
    }
    ends(k, width, depth, eaves, stock)
    k.at(width / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: width / 2,
        d: depth / 2,
        eaves,
        ridge,
        finish: first === 22 ? 'pantile:#735741' : 'pantile:#635d5b',
        wall: stock.tint,
        over: 0.132,
        verge: 0.048,
        trim: '#40362f',
      })
    )
  })
}

function terrace(k: Kit, site: Feature) {
  for (const row of rows) if (row.id === site.id) run(k, row)
}

// The taller southern end and the hall have different roof lines from
// the adjoining bungalows. Most of the hall is hidden behind the tree.
function flatFront(
  k: Kit,
  w: number,
  h: number,
  paint: Coat,
  lights: number[],
  door?: number,
  upstairs = false
) {
  const glass = lights.map((x) => hole('window', x, 1.21, 0.98, 2.16))
  if (upstairs) for (const x of [1.72, 5.73, 9.52]) glass.push(hole('window', x, 1.28, 3.16, 4.38))
  const holes = glass.slice()
  if (door !== undefined) holes.push(hole('door', door, 1.02, 0.083, 2.194))
  paintWall(k, {
    w,
    base: -0.32,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint: () => paint,
    sills: 'street',
  })
  glass.forEach((o, i) => pane(k, o, i + 2))
  if (door !== undefined) entry(k, holes.at(-1)!, frame, 4)
}
function green(k: Kit, site: Feature) {
  terrace(k, site)
  const {
      at: [x, z],
      yaw,
    } = rows[5],
    stock = coat('brick:#a37455')
  k.at(x, 0, z, yaw, () => {
    k.at(-11.16, 0, -0.14, 0, () => {
      flatFront(k, 11.16, 4.85, stock, [1.26, 5.69, 9.46], 3.18, true)
      k.at(11.16, 0, -6.89, Math.PI, () =>
        flatFront(k, 11.16, 4.85, stock, [5.48, 8.35, 10.15], undefined, true)
      )
      ends(k, 11.16, 6.89, 4.85, stock)
      k.at(5.58, 0, -3.445, 0, () =>
        pitched(k, {
          w: 5.58,
          d: 3.445,
          eaves: 4.85,
          ridge: 6.82,
          over: 0.205,
          verge: 0.096,
          finish: 'concreteTile:#76614c',
          wall: stock.tint,
        })
      )
    })
    // The last four metres have a steeper pitch in the surface survey.
    k.at(-2.054, 0, -3.585, 0, () =>
      pitched(k, {
        w: 2.044,
        d: 3.445,
        eaves: 4.986,
        ridge: 8.308,
        over: 0.157,
        verge: 0.091,
        finish: 'concreteTile:#705948',
        wall: stock.tint,
      })
    )
    k.box(-2.095, 1.4, -9.535, 3.47, 3.24, 5.01, stock.tint)
    k.box(-2.095, 3.025, -9.535, 3.59, 0.147, 5.16, '#534e47')
    k.box(-2.06, 1.11, -15.13, 2.6, 2.69, 6.18, 'matte:#796959')
    k.box(-2.06, 2.458, -15.13, 2.74, 0.158, 6.28, '#544f4a')
  })
}

function hall(k: Kit) {
  const stock = coat('brick:#a36a4d:#bfa895:.67')
  k.at(hallAt[0], 0, hallAt[1], hallYaw, () => {
    // Offset entrance and the two returns below one roof.
    k.at(0.59, 0, -0.33, 0, () => flatFront(k, 4.95, 2.62, stock, [1.51, 3.47]))
    k.at(5.54, 0, 1.23, 0, () => flatFront(k, 4.91, 2.62, stock, [1.03, 3.92], 2.46))
    k.at(17.64, 0, 1.24, 0, () => flatFront(k, 3.12, 2.62, stock, [1.57]))
    k.at(20.76, 0, -3.21, Math.PI, () =>
      flatFront(k, 20.17, 2.62, stock, [2.35, 4.62, 9.48, 11.81, 14.69, 18.67])
    )
    k.at(0.59, 0, -3.21, -Math.PI / 2, () => panel(k, 0, 2.88, -0.36, 2.62, 0, stock))
    k.at(5.54, 0, -0.33, -Math.PI / 2, () => panel(k, 0, 1.56, -0.36, 2.62, 0, stock))
    k.at(20.76, 0, 1.24, Math.PI / 2, () => panel(k, 0, 4.45, -0.36, 2.62, 0, stock))
    k.box(3.065, 2.578, 0.45, 4.95, 0.081, 1.58, '#554638')
    k.at(10.675, 0, -0.985, 0, () =>
      pitched(k, {
        w: 10.085,
        d: 2.225,
        eaves: 2.62,
        ridge: 4.11,
        finish: 'concreteTile:#7a6655',
        wall: stock.tint,
        over: 0.18,
        verge: 0.112,
        trim: '#554638',
      })
    )
    k.at(10.45, 0, 3.51, 0, () => {
      flatFront(k, 7.19, 2.62, stock, [1.91, 4.36, 5.92])
      ends(k, 7.19, 2.28, 2.62, stock)
      k.at(3.595, 0, -2.217, Math.PI / 2, () =>
        pitched(k, {
          w: 2.217,
          d: 3.595,
          eaves: 2.62,
          ridge: 4.214,
          finish: 'concreteTile:#776358',
          wall: stock.tint,
          over: 0.13,
          verge: 0.101,
          trim: '#473d37',
        })
      )
    })
    k.box(7.994, 0.067, 1.46, 1.87, 0.143, 0.56, 'stone:#a2998b')
    k.box(9.067, 1.48, 1.266, 0.44, 0.6, 0.069, '#614932')
    k.box(9.067, 1.48, 1.305, 0.37, 0.531, 0.027, 'glass:#7a7f77')
  })
}

// In the HousingCare photograph the lower branches reach out over the
// wall. The older view over the green shows a much heavier forked bole.
function lowerBranches(k: Kit) {
  const random = rng(4159710)
  const crown = (at: [number, number], colour: string, arms: number[][]) => {
    const [x, z] = at,
      y = k.ground(x, z)
    const leaves = foliage(colour)
    for (const [u, h, v, radius] of arms) {
      k.rod(x, y + 2.42, z, x + u, y + h - 0.14, z + v, 0.083, 'wood:#554637', 7)
      k.ball(x + u, y + h, z + v, radius * 0.61, radius * 0.58, radius * 0.62, leaves.core)
      leafSprays(k, [x + u, y + h, z + v], radius, leaves, random)
    }
  }
  crown(hallTree, '#5e7037', [
    [-0.682, 4.882, -1.747, 2.079],
    [-1.489, 3.916, 0.232, 1.956],
    [-0.591, 4.408, 2.014, 1.964],
    [-0.804, 6.089, -0.394, 1.948],
  ])
  const [x, z] = flowering,
    y = k.ground(x, z)
  k.cyl(x, y + 1.216, z, 0.162, 0.278, 2.811, 'wood:#514132', 9)
  k.cyl(x, y + 0.133, z, 0.248, 0.355, 0.365, 'wood:#45392d', 8)
  k.rod(x, y + 2.033, z, x - 0.185, y + 4.228, z + 0.314, 0.151, 'wood:#514132', 8)
  crown(flowering, '#5d713c', [
    [-2.115, 3.732, -0.371, 1.749],
    [-3.756, 4.277, 0.274, 1.661],
    [1.813, 4.121, -1.411, 1.772],
  ])
}

function* paint(k: Kit) {
  yield* paintYard(k, gardens)
  absolute(k, () => lowerBranches(k))
  yield
  for (const p of posts)
    stand(k, p, rows[3].yaw, () => {
      const metal = 'metal:#7c7b72'
      k.cyl(0, 2.39, 0, 0.049, 0.078, 5.078, metal, 8)
      k.rod(0, 4.833, 0, 0, 4.942, 0.194, 0.046, metal, 6)
      k.box(0, 4.947, 0.327, 0.169, 0.084, 0.343, metal)
      k.box(0, 4.885, 0.337, 0.147, 0.071, 0.283, '#b6b2a2')
    })
  stand(k, fence, latticeYaw, () => {
    // The small trellis to the left of No. 7 leaves its entrance clear.
    for (const z of [0, 1.4, 2.8]) k.box(0, 0.373, z, 0.078, 0.862, 0.077, '#856647')
    for (const y of [0.093, 0.757]) k.box(0, y, 1.4, 0.056, 0.05, 2.8, '#846e50')
    for (let i = -2; i < 10; i++) {
      const l = Math.max(0, i * 0.28),
        r = Math.min(2.8, i * 0.28 + 0.66)
      const rise = l - i * 0.28
      k.rod(0, 0.093 + rise, l, 0, 0.093 + rise + r - l, r, 0.024, '#85694b', 4)
      k.rod(0.012, 0.752 - rise, l, 0.012, 0.752 - rise - r + l, r, 0.024, '#947454', 4)
    }
  })
}
export default {
  homes: { w179424799: terrace, w179424814: terrace, w179424778: terrace, w179424769: green, w179424777: hall },
  paint,
} satisfies Place
