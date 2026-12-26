import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { bar, block, deck, onPlot, pipe, pitch, plain, rect, slope, wall, type Plot } from '../regional/millRoadWork'
import {
  archHead,
  band,
  coping,
  crestWall,
  forecourt,
  gablet,
  holeOf,
  joinery,
  strips,
  type Light,
} from '../regional/millRoadEastParts'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// The Mill House of Brookfields Hospital, once the Infectious Diseases Hospital,
// about 1892 and probably by E. Wareham Harry. Gault brick with red bands and
// arches, white windows, clay tiles. A tall stack rises from a shaped gable with
// the arms of the town. The rear range has small gables along its parapet.
// From the south-east and from the west, 2013:
// https://capturingcambridge.org/mill-road-area/mill-road/isolation-hospital/
// Keith Edkins, 22 October 2008 (arms), https://www.geograph.org.uk/photo/1018047
// John Sutton, 10 December 2017, https://www.geograph.org.uk/photo/5624482
// N Chadwick, 19 February 2016, https://www.geograph.org.uk/photo/4952427
// Places along the walls were measured in perspective between the corners, good to
// about 0.2 m. Ridges and parapets follow the 2019 survey. The north end, the
// ground floor of the rear range and its lowest windows are estimates.
const gault = coat('gault:#a89b79'),
  dusty = coat('gault:#a3987c')
const red = coat('brick:#9a5745'),
  // Smooth moulded blocks, not bricks.
  terracotta = '#a3583f',
  dark = '#874b3a',
  white = '#edebe3',
  cream = '#dcd6bd',
  lead = '#8b9194',
  clay = 'plain:#69433a'

const wide = 15.2,
  deep = 8.9,
  rear = 25.1,
  west = 2.8,
  east = 13.8
const eaves = 7.6,
  ridge = 11.45,
  mid = 4.45,
  steep = (ridge - eaves) / mid
/** The lower gable at the east end. */
const low = { v: 2.75, y: eaves + steep * 2.75, back: 5.5 }
/** Long ridge of the rear range, its slopes and the flat strips behind the parapets. */
const spine = 8.4,
  fall = 0.78,
  flat = 9.2,
  foot = (ridge - flat) / fall
const parapet = 9.45,
  peak = 10.35
const eastward: Plane = [-fall, 0, ridge + fall * spine],
  westward: Plane = [fall, 0, ridge - fall * spine]

const tall = { lights: [1, 1], bars: [1.35], panes: [2, 2] as [number, number], rise: 0.17 }
const small = { panes: [2, 3] as [number, number], rise: 0.2 }

type Dress = { wins: Light[]; paint: typeof gault; bands?: [number, number, number][] }
/** Arches, joinery and red bands of one wall. */
function finish(k: Kit, w: number, { wins, paint, bands = [] }: Dress) {
  for (const win of wins) {
    archHead(k, win, paint, red)
    joinery(k, win, white)
    k.box(win.x, win.low - 0.05, 0.02, win.w + 0.12, 0.1, 0.16, dark)
  }
  for (const [y, from, to] of bands) band(k, from, Math.min(to, w), y, 0.15, dark)
}

/** Tall stack with red strips, a thin band and a wide cap. */
function shaft(k: Kit, [u0, u1, v0, v1]: [number, number, number, number], from: number, top: number, pots: number) {
  block(k, [u0, u1, v0, v1], from, top - 0.2, gault)
  const [u, v, w, d] = [(u0 + u1) / 2, -(v0 + v1) / 2, u1 - u0, v1 - v0]
  for (const s of [-1, 1]) {
    for (const t of [-0.24, 0.24]) {
      k.box(u + t * w, (from + top) / 2 - 0.1, v + (s * d) / 2, 0.11, top - from - 0.2, 0.07, terracotta)
      k.box(u + (s * w) / 2, (from + top) / 2 - 0.1, v + t * d, 0.07, top - from - 0.2, 0.11, terracotta)
    }
  }
  k.box(u, top - 0.95, v, w + 0.16, 0.08, d + 0.16, dark)
  for (const [out, y, h] of [
    [0.1, top - 0.23, 0.08],
    [0.22, top - 0.14, 0.1],
    [0.34, top - 0.04, 0.1],
  ])
    k.box(u, y, v, w + out, h, d + out, dark)
  for (let i = 0; i < pots; i++) {
    const x = u + (pots > 1 ? (i / (pots - 1) - 0.5) * (w - 0.45) : 0)
    k.cyl(x, top + 0.17, v, 0.12, 0.15, 0.36, terracotta, 10)
    k.cyl(x, top + 0.33, v, 0.15, 0.15, 0.06, dark, 10)
    k.cyl(x, top + 0.363, v, 0.09, 0.09, 0.008, '#1f1715', 10)
  }
}

/** Arms of the town: three flowers on a dark field, a bridge with towers, and three ships on the river. */
function arms(k: Kit, x: number, y: number, z: number) {
  const ground = '#98503a',
    pale = '#b4664b',
    deep = '#7c4131'
  k.box(x, y, z, 1.3, 1.3, 0.1, dark)
  k.box(x, y, z + 0.03, 1.1, 1.1, 0.06, ground)
  // Moulded frame in two steps.
  for (const s of [-1, 1])
    for (const [at, wide, out] of [
      [0.6, 0.1, 0.09],
      [0.52, 0.06, 0.07],
    ]) {
      k.box(x + s * at, y, z + out / 2 + 0.02, wide, 2 * at + wide, out + 0.04, terracotta)
      k.box(x, y + s * at, z + out / 2 + 0.021, 2 * at - wide, wide, out + 0.04, terracotta)
    }
  const f = z + 0.06
  // Shield, running to a point.
  k.box(x, y + 0.24, f + 0.02, 0.8, 0.32, 0.04, deep)
  k.box(x, y - 0.06, f + 0.018, 0.8, 0.28, 0.04, ground)
  for (const s of [-1, 1]) {
    k.tri([x, y - 0.2, f + 0.036], [x, y - 0.46, f + 0.036], [x + s * 0.4, y - 0.2, f + 0.036], ground)
    k.rod(x + s * 0.4, y - 0.2, f + 0.03, x + s * 0.2, y - 0.37, f + 0.03, 0.02, pale, 5)
    k.rod(x + s * 0.2, y - 0.37, f + 0.03, x, y - 0.46, f + 0.03, 0.02, pale, 5)
    k.box(x + s * 0.4, y + 0.1, f + 0.03, 0.03, 0.6, 0.04, pale)
  }
  for (const s of [-1, 0, 1]) {
    // Flowers of five petals. The middle one stands on a crown.
    const [u, v] = [x + s * 0.27, y + 0.29]
    for (let i = 0; i < 5; i++) {
      const t = (i / 5) * 2 * Math.PI
      k.ball(u + 0.042 * Math.sin(t), v + 0.042 * Math.cos(t), f + 0.05, 0.03, 0.03, 0.022, pale)
    }
    k.ball(u, v, f + 0.062, 0.02, 0.02, 0.018, deep)
    if (!s) k.box(u, y + 0.2, f + 0.055, 0.13, 0.06, 0.04, pale)
    // Ship with a mast and one sail.
    const [a, b] = [x + s * 0.23, y - 0.2 + (s ? 0.03 : -0.03)]
    k.box(a, b, f + 0.05, 0.13, 0.03, 0.03, deep)
    k.box(a, b + 0.065, f + 0.05, 0.012, 0.11, 0.02, deep)
    k.tri([a + 0.01, b + 0.025, f + 0.062], [a + 0.065, b + 0.035, f + 0.062], [a + 0.01, b + 0.11, f + 0.062], pale)
  }
  // Bridge rising to its middle, with a parapet and a tower at each end.
  for (let i = -4; i <= 4; i++) {
    const v = y + 0.11 - i * i * 0.0065
    k.box(x + i * 0.085, v, f + 0.05, 0.088, 0.12, 0.05, pale, 0, 0, -i * 0.13)
    k.box(x + i * 0.085, v - 0.055, f + 0.078, 0.088, 0.014, 0.012, deep, 0, 0, -i * 0.13)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 0.4, y + 0.07, f + 0.055, 0.08, 0.2, 0.07, pale)
    k.box(x + s * 0.4, y + 0.18, f + 0.055, 0.1, 0.03, 0.08, terracotta)
  }
}

/** Shaped gable on the front with scrolls, the arms and the stack above. */
function shaped(plot: Plot) {
  const { k } = plot
  const c = 11.65,
    [l, r] = [10.95, 12.35]
  const half: Vec2[] = [
    [1.9, eaves - 0.05],
    [1.9, 7.75],
    [1.62, 8.08],
    [1.38, 8.22],
    [1.18, 8.5],
    [1.08, 8.82],
    [0.94, 8.98],
    [0.7, 9.06],
  ]
  const line: Vec2[] = [
    ...half.map(([x, y]): Vec2 => [c - x, y]),
    ...half.map(([x, y]): Vec2 => [c + x, y]).reverse(),
  ]
  strips(k, line, eaves - 0.1, 0.02, gault)
  strips(k, line, eaves - 0.1, -0.32, dusty)
  coping(k, line.slice(1, 8), terracotta, 0.4, 0.12, -0.12)
  coping(k, line.slice(8, 15), terracotta, 0.4, 0.12, -0.12)
  for (const s of [-1, 1]) {
    k.box(c + s * 1.9, 7.72, -0.13, 0.05, 0.3, 0.36, terracotta)
    k.cyl(c + s * 1.62, 7.83, -0.1, 0.25, 0.25, 0.42, terracotta, 14, Math.PI / 2)
    k.cyl(c + s * 1.62, 7.83, 0.115, 0.17, 0.17, 0.02, dark, 12, Math.PI / 2)
    k.cyl(c + s * 1.62, 7.83, 0.13, 0.09, 0.09, 0.02, terracotta, 10, Math.PI / 2)
  }
  band(k, c - 1.95, c + 1.95, eaves - 0.02, 0.14, dark, 0.07)
  // The flat shaft starts from small brackets at the first floor.
  const out = 0.12
  block(k, [l, r, -out, 0.85], 4.95, 9.1, gault)
  k.box(c, 4.9, 0.05, r - l + 0.04, 0.12, 0.16, dark)
  for (let i = 0; i < 5; i++) {
    const x = l + 0.12 + (i * (r - l - 0.24)) / 4
    k.box(x, 4.7, 0.05, 0.17, 0.2, 0.17, terracotta)
    k.box(x, 4.56, 0.02, 0.15, 0.12, 0.1, dark)
  }
  k.box(c, eaves - 0.02, out + 0.03, r - l + 0.12, 0.14, 0.12, dark)
  arms(k, c, 8.37, out)
  // Pediment.
  band(k, l - 0.06, r + 0.06, 9.1, 0.1, terracotta, out + 0.1)
  k.tri([l, 9.12, out + 0.02], [r, 9.12, out + 0.02], [c, 9.52, out + 0.02], gault.tint)
  coping(
    k,
    [
      [l - 0.1, 9.14],
      [c, 9.6],
      [r + 0.1, 9.14],
    ],
    terracotta,
    0.22,
    0.12,
    out - 0.02
  )
  shaft(k, [l, r, 0, 0.95], 9, 12.55, 3)
}

function front(plot: Plot) {
  const { k } = plot
  const wins: Light[] = [
    { x: 3.7, w: 1.65, low: 2.25, top: 3.35, lights: [1, 1, 1], ...small, seed: 1 },
    { x: 6.55, w: 2.1, low: 2.25, top: 3.35, lights: [1, 1, 1], ...small, panes: [3, 3], seed: 2 },
    { x: 9.35, w: 1.65, low: 2.25, top: 3.35, lights: [1, 1, 1], ...small, seed: 4 },
    { x: 4.05, w: 1.1, low: 4.93, top: 7, ...tall, seed: 3 },
    { x: 6.55, w: 2.1, low: 5.8, top: 7, lights: [1, 1, 1], panes: [2, 3], rise: 0.26, seed: 5 },
    { x: 8.98, w: 1.1, low: 4.93, top: 7, ...tall, seed: 6 },
  ]
  const door: Light = { x: 6.55, w: 1, low: 4.93, top: 5.8, lights: [1, 1], seed: 7 }
  const flat = Math.min(eaves - 0.1, 7.5)
  wall(plot, {
    p: [0, 0],
    q: [wide, 0],
    tops: flat,
    paint: gault,
    holes: [...wins, door].map(holeOf),
    dress: (w) => {
      finish(k, w, { wins: wins.filter((o) => o.low < 5 || o.w < 2), paint: gault })
      archHead(k, wins[4], gault, red)
      joinery(k, wins[4], white)
      joinery(k, door, white)
      // Sills under the outer lights of the middle window only.
      for (const s of [-1, 1]) k.box(6.55 + s * 0.8, 5.75, 0.02, 0.62, 0.1, 0.16, dark)
      band(k, 0, w, 4.85, 0.16, dark, 0.05)
      band(k, 0, w, 0.95, 0.1, dark, 0.07)
      band(k, 0, w, 0.52, 0.12, dark, 0.09)
      k.box(w / 2, 0.2, 0.03, w, 0.6, 0.06, gault.tint)
      // Moulded brick below the gutter, broken by the shaped gable.
      for (const [a, b] of [
        [0.25, 9.72],
        [13.6, w - 0.2],
      ]) {
        band(k, a, b, flat - 0.07, 0.15, dark, 0.09)
        k.box((a + b) / 2, flat + 0.05, 0.16, b - a, 0.12, 0.14, cream)
        for (let x = a + 0.4; x < b; x += 0.9) k.box(x, flat - 0.02, 0.1, 0.03, 0.05, 0.16, cream)
      }
      for (const x of [0.34, w - 0.36]) {
        pipe(k, x, plot.floor(x), flat, cream, 0.05)
        k.box(x, flat - 0.1, 0.14, 0.12, 0.2, 0.12, cream)
      }
      // Two meter cupboards below the windows.
      for (const x of [6.1, 7.95]) k.box(x, 1.72, 0.03, 0.24, 0.5, 0.06, '#c4bba0')
    },
  })
  shaped(plot)
  // Four lights in a lead dormer with a small pediment.
  const [a, b, v] = [5.55, 7.85, 0.62],
    y0 = eaves + steep * v,
    y1 = 9.35
  const back = (y1 - eaves) / steep
  block(k, [a, b, v, back], y0 - 0.1, y1, plain(lead), lead)
  k.box((a + b) / 2, y1 + 0.03, -(v + back) / 2 + 0.1, b - a + 0.24, 0.08, back - v + 0.3, lead)
  k.at(0, 0, -v, 0, () => {
    k.box((a + b) / 2, (y0 + y1) / 2, 0.02, b - a, y1 - y0, 0.05, white)
    for (let i = 0; i < 4; i++) {
      const x = a + 0.3 + (i * (b - a - 0.6)) / 3
      k.box(x, y0 + 0.62, 0.05, 0.44, y1 - y0 - 0.38, 0.02, 'glass:#3a4452')
      for (const s of [-1, 1]) k.box(x + s * 0.25, y0 + 0.62, 0.06, 0.06, y1 - y0 - 0.3, 0.05, white)
    }
    k.box((a + b) / 2, y0 + 0.08, 0.08, b - a + 0.1, 0.09, 0.14, white)
    k.tri([6.2, y1 + 0.05, 0.06], [7.2, y1 + 0.05, 0.06], [6.7, y1 + 0.38, 0.06], white)
    coping(
      k,
      [
        [6.1, y1 + 0.06],
        [6.7, y1 + 0.46],
        [7.3, y1 + 0.06],
      ],
      lead,
      0.3,
      0.06,
      -0.02
    )
  })
}

/** Raised gable with a red coping that ends on corbelled shoulders. */
function verge(k: Kit, w: number, apex: number, at = w / 2) {
  coping(
    k,
    [
      [-0.05, eaves + 0.12],
      [0.42, eaves + 0.12],
      [0.62, eaves + 0.32],
      [at, apex + 0.16],
      [w - 0.62, eaves + 0.32],
      [w - 0.42, eaves + 0.12],
      [w + 0.05, eaves + 0.12],
    ],
    terracotta,
    0.36,
    0.13,
    -0.1
  )
  for (const s of [0, 1])
    for (const [i, out] of [0.24, 0.17, 0.1].entries())
      k.box(s ? w - 0.02 : 0.02, eaves - 0.12 - i * 0.13, 0.04, 0.3, 0.13, out * 2, dark)
}
/** Outline of the raised wall under that coping. */
const raised = (w: number, apex: number, at = w / 2): Vec2[] => [
  [0, eaves + 0.1],
  [0.42, eaves + 0.1],
  [at, apex + 0.12],
  [w - 0.42, eaves + 0.1],
  [w, eaves + 0.1],
]

function westGable(plot: Plot) {
  const { k } = plot
  const wins: Light[] = [
    { x: 7.12, w: 1.65, low: 4.93, top: 7, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 1 },
    { x: 4.45, w: 1.1, low: 4.93, top: 7, ...tall, seed: 5 },
    { x: 1.95, w: 1.7, low: 4.93, top: 7, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 3 },
    { x: 7.12, w: 1.65, low: 1.2, top: 3.35, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 6 },
    { x: 1.95, w: 1.7, low: 1.2, top: 3.35, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 2 },
  ]
  const attic: Light = {
    x: 4.45,
    w: 1.05,
    low: 7.88,
    top: 9.6,
    rise: 0.52,
    lights: [1, 1],
    bars: [0.05],
    panes: [2, 4],
    seed: 4,
  }
  const sides = [-1, 1].map((s): Light => ({ x: 4.45 + s * 1, w: 0.6, low: 7.88, top: 8.85, panes: [2, 3], seed: 8 }))
  const step = Math.max(0, plot.floor(-0.3, 4.2))
  const door: Light = { x: 4.7, w: 1.45, low: step, top: 3.28, rise: 0.72, deep: 0.3 }
  wall(plot, {
    p: [0, deep],
    q: [0, 0],
    tops: raised(deep, ridge),
    paint: dusty,
    holes: [...wins, attic, ...sides, door].map(holeOf),
    dress: (w) => {
      finish(k, w, { wins, paint: dusty })
      for (const o of [attic, ...sides]) joinery(k, o, white)
      archHead(k, attic, dusty, red, 0.2, 10)
      // Red imposts run out from the arch, over the side lights.
      for (const s of [-1, 1]) band(k, 4.45 + s * 1.1 - 0.62, 4.45 + s * 1.1 + 0.62, 8.95, 0.17, dark, 0.05)
      k.box(4.45, 7.83, 0.03, 2.9, 0.1, 0.18, dark)
      band(k, 0, w, 7.62, 0.14, dark, 0.05)
      band(k, 0, w, 4.85, 0.16, dark, 0.05)
      band(k, 0, w, 0.95, 0.1, dark, 0.07)
      band(k, 0, w, 0.52, 0.12, dark, 0.09)
      verge(k, w, ridge)
      // Round-headed door under a curved lead hood.
      archHead(k, door, dusty, red, 0.26, 10)
      const paint = '#6d2f2c'
      k.box(4.7, 1.65, -0.27, 1.45, 3.3 - step, 0.04, '#33272a')
      k.box(4.7, step + 1.02, -0.22, 1.3, 2.04, 0.06, paint)
      for (const s of [-1, 1]) {
        k.box(4.7 + s * 0.31, step + 1.5, -0.186, 0.46, 0.92, 0.02, 'glass:#3c434a')
        k.box(4.7 + s * 0.31, step + 0.5, -0.184, 0.46, 0.7, 0.02, '#5c2523')
        k.box(4.7 + s * 0.67, 1.3, -0.2, 0.09, 2.6 - step, 0.1, paint)
      }
      k.box(4.7, step + 1.02, -0.18, 0.05, 2, 0.05, '#4d1f1e')
      k.box(4.7, step + 2.12, -0.2, 1.3, 0.09, 0.1, paint)
      k.box(4.7, step - 0.06, 0.05, 1.7, 0.14, 0.7, 'stone:#a39a88')
      for (let i = 0; i < 10; i++) {
        const t = ((i + 0.5) / 10 - 0.5) * Math.PI
        k.box(
          4.7 + 1.02 * Math.sin(t),
          2.56 + 1.02 * Math.cos(t),
          0.36,
          0.34,
          0.05,
          0.8,
          '#333b45',
          0,
          0,
          -t
        )
        k.box(4.7 + 0.985 * Math.sin(t), 2.56 + 0.985 * Math.cos(t), 0.74, 0.32, 0.1, 0.05, '#7f3630', 0, 0, -t)
      }
      for (const s of [-1, 1]) {
        k.box(4.7 + s * 1.02, 2.46, 0.36, 0.14, 0.2, 0.78, '#7f3630')
        k.box(4.7 + s * 1.02, 2.2, 0.14, 0.12, 0.4, 0.2, '#7f3630', 0.5)
      }
    },
  })
  // Short north side beyond the rear range.
  wall(plot, { p: [west, deep], q: [0, deep], tops: eaves, paint: dusty })
  bar(k, [[west, deep + 0.08], eaves], [[0.2, deep + 0.08], eaves], 0.13, 0.12, cream)
}

function eastGable(plot: Plot) {
  const { k } = plot
  const wins: Light[] = [
    { x: 2.85, w: 1.62, low: 4.93, top: 7, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 2 },
    { x: 2.85, w: 1.7, low: 1.25, top: 3.35, ...tall, lights: [1, 1, 1], rise: 0.22, seed: 5 },
    { x: 2.75, w: 0.98, low: 7.76, top: 9, lights: [1, 1], panes: [2, 3], rise: 0.12, seed: 3 },
  ]
  wall(plot, {
    p: [wide, 0],
    q: [wide, low.back],
    tops: raised(low.back, low.y),
    paint: gault,
    holes: wins.map(holeOf),
    dress: (w) => {
      finish(k, w, { wins, paint: gault })
      band(k, 0, w, 7.62, 0.14, dark, 0.05)
      band(k, 0, w, 4.85, 0.16, dark, 0.05)
      band(k, 0, w, 0.95, 0.1, dark, 0.07)
      band(k, 0, w, 0.52, 0.12, dark, 0.09)
      verge(k, w, low.y)
    },
  })
  wall(plot, { p: [wide, low.back], q: [east, low.back], tops: eaves, paint: gault, from: 4 })
  // One storey behind a parapet, between the gable and the rear range.
  const high = 4.3
  const lights = [1.05, 2.85].map((x, i): Light => ({ x, w: 0.95, low: 1.3, top: 2.95, ...tall, bars: [0.95], seed: i }))
  wall(plot, {
    p: [wide, low.back],
    q: [wide, 9.5],
    tops: [
      [0, high],
      [3.1, high],
      [3.1001, high + 0.25],
      [4, high + 0.25],
    ],
    paint: gault,
    holes: lights.map(holeOf),
    dress: (w) => {
      finish(k, w, { wins: lights, paint: gault })
      band(k, 0, w, 3.75, 0.12, dark, 0.05)
      coping(
        k,
        [
          [0, high],
          [3.1, high],
          [3.1, high + 0.25],
          [w, high + 0.25],
        ],
        terracotta
      )
    },
  })
  wall(plot, {
    p: [wide, 9.5],
    q: [east, 9.5],
    tops: high + 0.25,
    paint: gault,
    dress: (w) => coping(k, [[0, high + 0.25], [w, high + 0.25]], terracotta),
  })
  deck(k, east, wide, low.back, 9.5, 3.95, lead)
}

/** Heights of the three storeys of the rear range, as [sill, crown]. */
const storeys = { ground: [1.15, 2.95], middle: [4.05, 5.85], upper: [6.95, 8.5] }
const windowAt = (x: number, storey: keyof typeof storeys, w = 1.08, lift = 0): Light => {
  const [sill, top] = storeys[storey]
  return {
    x,
    w,
    low: sill + lift,
    top: top + lift,
    lights: w > 0.7 ? [1, 1] : [1],
    bars: [(top - sill) * 0.52],
    panes: w > 0.7 ? [2, 2] : [2, 2],
    rise: w > 0.7 ? 0.14 : 0.07,
    seed: Math.round(x * 3) + (storey === 'upper' ? 1 : 4),
  }
}
/** Rainwater head and pipe below a dip of the parapet. */
function rainwater(k: Kit, x: number, base: number) {
  k.box(x, parapet - 0.42, 0.05, 0.16, 0.14, 0.12, dark)
  k.cyl(x, parapet - 0.78, 0.14, 0.17, 0.09, 0.34, cream, 8)
  pipe(k, x, base, parapet - 0.9, cream, 0.05)
}

function rearRange(plot: Plot) {
  const { k, floor } = plot
  const plinth = (w: number) => {
    band(k, 0, w, 0.95, 0.1, dark, 0.06)
    band(k, 0, w, 3.96, 0.14, dark, 0.05)
  }
  // East side. X runs from the front gable to the north.
  const e = (v: number) => v - low.back,
    long = rear - low.back
  const small = [13.5, 16.9, 20.15, 23.4]
  const eastWins = [
    windowAt(e(8.35), 'upper', 1.1, 0.62),
    windowAt(e(8.6), 'middle', 1.1, 0.7),
    windowAt(e(11.2), 'upper', 0.55),
    windowAt(e(11.5), 'middle', 0.52),
    ...small.flatMap((v) => [windowAt(e(v), 'upper'), windowAt(e(v), 'middle'), windowAt(e(v), 'ground')]),
  ]
  crestWall(
    plot,
    [east, low.back],
    [east, rear],
    [
      [0, parapet],
      ...gablet(e(8.2), 2.05, parapet, 11.25),
      ...small.flatMap((v) => gablet(e(v), 1.2, parapet, peak)),
      [long, parapet],
    ],
    gault,
    eastWins.map(holeOf),
    terracotta,
    (w) => {
      finish(k, w, { wins: eastWins, paint: gault })
      plinth(w)
      band(k, 0, 4.4, 7.49, 0.14, dark, 0.05)
      band(k, 4.3, w, 6.87, 0.14, dark, 0.05)
      k.box(4.36, 7.18, 0.02, 0.14, 0.76, 0.08, dark)
      for (const v of [12, 15.2, 18.5, 21.8]) rainwater(k, e(v), floor(east + 0.3, v))
      // Iron tie high in the big gable.
      k.box(e(8.2), 10.2, 0.04, 0.05, 0.7, 0.05, '#4d3b34')
      for (const s of [-1, 1]) k.box(e(8.2), 10.2 + s * 0.38, 0.03, 0.17, 0.17, 0.06, dark)
    }
  )
  // West side. X runs from the north to the front range.
  const o = (v: number) => rear - v
  const three = [23.6, 20.45, 17.5]
  const westWins = [
    ...three.flatMap((v) => [windowAt(o(v), 'upper'), windowAt(o(v), 'middle'), windowAt(o(v), 'ground')]),
    ...[15.35, 13.6].flatMap((v) => [windowAt(o(v), 'upper', 0.78), windowAt(o(v), 'middle', 0.78)]),
    windowAt(o(14.5), 'ground', 1.08),
    windowAt(o(11.7), 'upper', 1.08),
    windowAt(o(11.7), 'middle', 1.08),
    windowAt(o(11.7), 'ground', 1.08),
  ]
  crestWall(
    plot,
    [west, rear],
    [west, deep],
    [
      [0, parapet],
      ...three.flatMap((v) => gablet(o(v), 1.2, parapet, peak)),
      ...gablet(o(10.9), 1.98, parapet, 10.95),
      [o(deep), parapet],
    ],
    dusty,
    westWins.map(holeOf),
    terracotta,
    (w) => {
      finish(k, w, { wins: westWins, paint: dusty })
      plinth(w)
      band(k, 0, w, 6.87, 0.14, dark, 0.05)
      for (const v of [22.05, 18.95, 14.5]) rainwater(k, o(v), floor(west - 0.3, v))
    }
  )
  // North end.
  const n = east - west
  const ends = [2.9, 8.1]
  const northWins = ends.flatMap((x) => [windowAt(x, 'upper'), windowAt(x, 'middle'), windowAt(x, 'ground')])
  crestWall(
    plot,
    [east, rear],
    [west, rear],
    [[0, parapet], ...ends.flatMap((x) => gablet(x, 1.5, parapet, peak)), [n, parapet]],
    dusty,
    northWins.map(holeOf),
    terracotta,
    (w) => {
      finish(k, w, { wins: northWins, paint: dusty })
      plinth(w)
      band(k, 0, w, 6.87, 0.14, dark, 0.05)
    }
  )
  // Backs of the parapets.
  for (const [p, q] of [
    [[east - 0.3, rear], [east - 0.3, low.back + 0.1]],
    [[west + 0.3, deep], [west + 0.3, rear]],
    [[west, rear - 0.3], [east, rear - 0.3]],
  ] as [Vec2, Vec2][])
    wall(plot, { p, q, tops: parapet, from: flat - 0.05, paint: dusty })
  // Ends of the parapets over the roofs of the front.
  wall(plot, { p: [10.4, low.back + 0.1], q: [east, low.back + 0.1], tops: parapet, from: 7, paint: dusty })
  wall(plot, { p: [west, deep], q: [6, deep], tops: parapet, from: 7.4, paint: dusty })
  // Small tiled roofs behind the gables.
  const saddle = (v: number, half: number, top: number, from: number, to: number) => {
    const rise = (top - flat) / half
    slope(plot, rect(from, to, v - half, v), pitch(v, top, rise), clay)
    slope(plot, rect(from, to, v, v + half), pitch(v, top, -rise), clay)
    k.rod(from, top + 0.02, -v, to, top + 0.02, -v, 0.07, dark, 6)
  }
  for (const v of small) saddle(v, 1.15, peak - 0.1, 9.8, east - 0.02)
  saddle(8.2, 2.1, 11.1, 8.8, east - 0.02)
  for (const v of three) saddle(v, 1.15, peak - 0.1, west + 0.02, 7)
  saddle(10.9, 1.98, 10.8, west + 0.02, 7.6)
  for (const x of ends) {
    const u = east - x,
      rise = (peak - 0.1 - flat) / 1.4
    slope(plot, rect(u - 1.4, u, 22.4, rear - 0.02), [rise, 0, peak - 0.1 - rise * u], clay)
    slope(plot, rect(u, u + 1.4, 22.4, rear - 0.02), [-rise, 0, peak - 0.1 + rise * u], clay)
  }
}

function roofs(plot: Plot) {
  const { k } = plot
  const main = pitch(0, eaves, steep)
  const hip = spine + (ridge - low.y) / fall
  slope(
    plot,
    [
      [-0.02, -0.14],
      [hip, -0.14],
      [hip, low.v],
      [spine, mid],
      [-0.02, mid],
    ],
    main,
    clay
  )
  slope(plot, rect(hip, wide + 0.02, -0.14, low.v), main, clay)
  const lower = pitch(low.v, low.y, -steep),
    valley = spine + (ridge - eaves) / fall
  slope(
    plot,
    [
      [hip, low.v],
      [wide + 0.02, low.v],
      [wide + 0.02, low.back + 0.1],
      [valley, low.back + 0.1],
    ],
    lower,
    clay
  )
  slope(plot, rect(-0.02, spine, mid, deep + 0.12), pitch(mid, ridge, -steep), clay)
  // Slopes of the rear range. The first one also closes the front range to the east.
  slope(
    plot,
    [
      [spine, mid - 0.02],
      [hip, low.v],
      [valley, low.back],
      [valley, low.back + 0.4],
      [spine, low.back + 0.4],
    ],
    eastward,
    clay
  )
  const end = rear - 0.5,
    back = end - foot
  slope(
    plot,
    [
      [spine, low.back + 0.4],
      [spine + foot, low.back + 0.4],
      [spine + foot, end],
      [spine, back],
    ],
    eastward,
    clay
  )
  slope(
    plot,
    [
      [spine, mid - 0.05],
      [spine, deep],
      [spine - (ridge - eaves) / fall, deep],
    ],
    westward,
    clay
  )
  slope(
    plot,
    [
      [spine - foot, deep],
      [spine, deep],
      [spine, back],
      [spine - foot, end],
    ],
    westward,
    clay
  )
  slope(
    plot,
    [
      [spine, back],
      [spine + foot, end],
      [spine - foot, end],
    ],
    pitch(back, ridge, -fall),
    clay
  )
  deck(k, spine + foot - 0.02, east, low.back + 0.1, rear, flat, lead)
  deck(k, west, spine - foot + 0.02, deep, rear, flat, lead)
  deck(k, west, east, end - 0.02, rear, flat - 0.004, lead)
  const tile = coat('brick:#77483d').tint
  for (const [a, y0, b, y1] of [
    [[0.2, mid], ridge, [spine, mid], ridge],
    [[spine, mid], ridge, [spine, back], ridge],
    [[hip, low.v], low.y, [wide - 0.2, low.v], low.y],
    [[spine, mid], ridge, [hip, low.v], low.y],
    [[spine, back], ridge, [spine + foot, end], flat],
    [[spine, back], ridge, [spine - foot, end], flat],
  ] as [Vec2, number, Vec2, number][])
    k.rod(a[0], y0 + 0.03, -a[1], b[0], y1 + 0.03, -b[1], 0.1, tile, 6)
  // Lead beside the raised gables.
  for (const [u, v, y] of [
    [0.2, mid, ridge],
    [wide - 0.2, low.v, low.y],
  ])
    bar(k, [[u, 0.1], eaves + 0.12], [[u, v], y + 0.03], 0.22, 0.03, lead)
  shaft(k, [5.05, 6.35, 3.6, 4.5], 10.4, 12.95, 2)
  shaft(k, [12, 13.2, 4.8, 5.7], 7.2, 12.2, 2)
  shaft(k, [7.5, 8.8, 17.1, 18.1], 10.6, 12.75, 3)
  shaft(k, [4.2, 5, 18.6, 19.4], 9.1, 11.45, 2)
  shaft(k, [8.1, 9.3, 23.6, 24.5], 9.1, 12.2, 2)
}

const model: BuildingDetail = {
  id: 'w134014621',
  name: 'The Mill House, Brookfields Hospital',
  aliases: ['Brookfields Hospital', 'Infectious Diseases Hospital', '351 Mill Road'],
  view: [2513.8, 852.6, 2502.2, 842, 5.2],
  wall: 'gault:#a89b79',
  roof: clay,
  eaves,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[7], points[0], (plot) => {
      forecourt(k, [-0.1, wide + 0.2], [-2, 0])
      front(plot)
      westGable(plot)
      eastGable(plot)
      rearRange(plot)
      roofs(plot)
    })
    return true
  },
}
export default model
