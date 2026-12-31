import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { voussoirs } from '../regional/homeFronts'
import { arch, cut, ring } from '../regional/tenisonMasonry'
import { length } from '../streetPlan'
import { cornerRoom, glass } from './petersfieldBars'
import type { BuildingDetail } from './types'

// 1909 hall on the corner of Merton and Hardwick Streets.
// Hugh Venables, 2 August 2014. https://www.geograph.org.uk/photo/4111493
const yellow = 'gault:#d4c699:#99846a:0.75',
  red = 'brick:#98503d:#85604e:0.62',
  slate = 'slate:#4d4b45',
  trim = '#4f3429',
  iron = '#272725',
  frame = '#f0eee3',
  eaves = 3.84,
  peak = 8.13
const stock = coat(yellow),
  rubbed = coat(red)
const bands: Bands = [
  [0.24, coat('gault:#ac9f7b')],
  [2.62, stock],
  [2.71, rubbed],
  [5.65, stock],
  [5.75, rubbed],
  [9, stock],
]

// The windows have flat heads. Checkerwork fills the space between the
// head and arch, continuing the pale brick of the surrounding wall.
function tympanum(k: Kit, { x, w, top }: Opening) {
  const r = w / 2
  voussoirs(k, x, top, r, 0.024, rubbed, stock)
  for (let row = 0; row < 10; row++) {
    const h = row * 0.076 + 0.009
    const half = Math.sqrt(r * r - h * h)
    for (let i = -3; i <= 3; i++) {
      const u = i * 0.458 + (row % 2) * 0.229
      const a = Math.max(u - 0.103, -half)
      const b = Math.min(u + 0.103, half)
      if (b > a) sheet(k, x + a, x + b, top + h, top + h + 0.063, 0.006, row % 3 ? '#924d38' : '#a95844')
    }
  }
}

function boardedDoor(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  const r = w / 2,
    spring = top - r
  voussoirs(k, x, spring, r, deep, rubbed, stock)
  cut(k, ring({ x, w, sill: low, head: top, rise: r }), [], 'weatheredOak:#685642', -deep)
  for (let i = 1; i < 12; i++) {
    const u = x - r + (w * i) / 12
    sheet(k, u - 0.006, u + 0.006, low, spring - 0.04, 0.006 - deep, '#271f19')
  }
  for (const sign of [-1, 1])
    for (const rise of [0, 0.15, 0.3, 0.45]) {
      const dx = (Math.sqrt(2 * r * r - rise * rise) - rise) / 2
      k.rod(
        x,
        spring + rise,
        -deep + 0.007,
        x + sign * dx,
        spring + rise + dx,
        -deep + 0.007,
        0.007,
        '#33291f',
        4
      )
    }
  for (const h of [low + 0.062, spring - 0.03]) k.box(x, h, -deep + 0.021, w, 0.09, 0.045, '#493a2c')
  k.box(x - r + 0.083, low + 1.06, -deep + 0.049, 0.042, 0.167, 0.04, iron)
  k.box(x, low - 0.042, -0.036, w + 0.04, 0.083, 0.31, '#99917e')
}

function frontage(k: Kit, s: Site, tops: Vec2[]) {
  const x = s.width / 2
  const pair = [x - 2.75, x + 2.75].map((u) => opening(u, 1.73, 1.63, 3.11))
  const gate = { ...opening(x, 1.31, 0.18, 3.38, 0.156), round: true }
  const vent = opening(x, 1.63, 4.29, 5.71, 0.137)
  wall(k, s, s.ring[1], s.ring[2], { tops, bands, ops: [...pair, gate, vent] }, () => {
    for (const o of pair) {
      tympanum(k, o)
      lights(k, o, { frame, parts: 2, glass: 'glass:#31554a' })
      k.box(o.x + 0.409, 2.744, -0.067, 0.812, 0.079, 0.086, frame)
      sill(k, o, frame, 0.055, 0.075, 0.065)
      k.box(o.x, o.low - 0.125, 0.004, o.w + 0.21, 0.1, 0.16, '#6f432e')
    }
    boardedDoor(k, gate)
    tympanum(k, vent)
    sheet(k, x - 0.815, x + 0.815, vent.low, vent.top, -vent.deep, '#574d42')
    for (const side of [-1, 1]) k.box(x + side * 0.792, 5, -0.083, 0.04, 1.42, 0.108, frame)
    k.box(x, 5.691, -0.067, 1.57, 0.042, 0.125, frame)
    sill(k, vent, '#372d24', 0.117, 0.12, 0.105)
    k.box(x, 5.04, -0.095, 0.439, 0.436, 0.119, '#dbd5bf')
    for (let i = -4; i <= 4; i++) k.box(x + i * 0.041, 5.04, -0.027, 0.024, 0.35, 0.02, '#827969')
    k.box(x + 1.29, 4.54, 0.086, 0.224, 0.218, 0.18, frame, -0.47)
    k.box(x + 1.29, 4.387, 0.088, 0.108, 0.084, 0.128, iron)

    // White rainwater shoe on the left corner and the aerial at the apex.
    pipe(k, -0.05, 0.08, 3.47, 0.069, frame, 0.057)
    k.rod(-0.05, 3.47, 0.069, -0.26, 3.59, 0.069, 0.059, frame, 7)
    for (const h of [0.23, 1.27, 3.46]) k.box(-0.05, h, 0.056, 0.167, 0.056, 0.171, frame)
    pipe(k, x, 6.83, 10.34, 0.137, iron, 0.018)
    for (const h of [6.91, 7.91]) k.box(x, h, 0.083, 0.244, 0.056, 0.18, iron)
    k.rod(x - 0.67, 9.65, 0.14, x + 0.22, 10.08, 0.14, 0.012, iron, 4)
    for (let i = 0; i < 6; i++) k.box(x - 0.564 + i * 0.14, 9.71 + i * 0.067, 0.14, 0.018, 0.018, 0.47, iron)
    verge(k, tops, 0.051, trim, 0.231, 0.123)
    verge(k, tops, 0.071, iron, 0.069, 0.168)
  })
}

function mertonStreet(k: Kit, s: Site) {
  const [back, left] = s.ring,
    d = length(back, left)
  const windows = [2.69, 5.95, 8.72, 11.44, 13.74].map((v, i) =>
    opening(d - v, i ? 1.04 : 1.17, i ? 1.42 : 2.19, 3.08, 0.17)
  )
  wall(
    k,
    s,
    back,
    left,
    {
      tops: eaves,
      bands: [
        [0.23, bands[0][1]],
        [4, stock],
      ],
      ops: windows,
    },
    () => {
      for (const o of windows) {
        const { x, w, low, top } = o
        lights(k, o, { parts: 3, transom: 2.77, frame, glass })
        sill(k, o, '#69422f', 0.08, 0.12, 0.086)
        arch(k, { x, w: w + 0.105, sill: low, head: top + 0.129, rise: 0.129 }, 0.213, 'stock:#d07555')
      }
      pipe(k, d - 4.38, 0.13, eaves - 0.177, 0.11, frame)
      for (const x of [d - 1.28, d - 6.58, d - 12.34]) k.box(x, 0.328, 0.01, 0.299, 0.183, 0.037, '#5d5040')
    }
  )
  eavesBoard(k, back, left, eaves, { out: 0.157, drop: 0.119, trim, gutter: iron })
}

function gable(w: number): Vec2[] {
  return [
    [0, eaves],
    [0.91, 4.54],
    [w / 2, peak],
    [w - 0.91, 4.54],
    [w, eaves],
  ]
}

// The slopes flatten at the feet of the rafters. Follow the small splay
// in the plan from the front gable to the narrower back wall.
function hall(k: Kit, s: Site) {
  const [back, left, right, rear] = s.ring,
    rearWidth = length(back, rear)
  const front = gable(s.width),
    end = gable(rearWidth)
  frontage(k, s, front)
  mertonStreet(k, s)
  wall(k, s, rear, back, { tops: end, bands })
  wall(k, s, right, rear, { tops: eaves, bands })
  eavesBoard(k, right, rear, eaves, { out: 0.133, drop: 0.098, trim, gutter: iron })
  const roof = (p: Vec2, q: Vec2, line: Vec2[]) =>
    line.map(([u, h]): Point => {
      const t = u / length(p, q)
      return [p[0] + t * (q[0] - p[0]), h, p[1] + t * (q[1] - p[1])]
    })
  const a = roof(left, right, front),
    b = roof(back, rear, end)
  for (let i = 1; i < a.length; i++) {
    slope(k, s, [a[i - 1], b[i - 1], a[i]], coat(slate), eaves)
    slope(k, s, [b[i - 1], b[i], a[i]], coat(slate), eaves)
  }
  ridge(k, a[2], b[2], '#57483e', 0.082)
}

// Four full-length tables in the club's separate snooker room.
// The side casements look across the baize and the low suspended shades.
function snooker(k: Kit) {
  const height = 3.46
  cornerRoom(
    k,
    [
      [0.033, -15.64],
      [0.033, -0.204],
      [8.56, -0.204],
      [8.56, -15.64],
    ],
    1,
    height,
    '#e9e2d1',
    '#694637'
  )
  for (const z of [-4.04, -11.63]) {
    k.at(8.486, 0, z, -Math.PI / 2, () => {
      k.box(0, 1.58, 0.051, 1.19, 0.684, 0.096, '#633c29')
      k.box(0, 1.58, 0.11, 1.103, 0.582, 0.03, '#272623')
      for (const y of [1.461, 1.705]) {
        k.box(0, y, 0.132, 1, 0.023, 0.019, '#a38049')
        for (let i = 0; i < 10; i++) k.box((i - 4.5) * 0.092, y + 0.053, 0.131, 0.012, 0.037, 0.014, frame)
      }
    })
  }
  for (const x of [2.35, 6.42])
    for (const z of [-4.04, -11.63]) {
      k.at(x, 0, z, 0, () => {
        const timber = '#603820'
        k.box(0, 0.717, 0, 2.014, 0.242, 3.842, timber)
        k.box(0, 0.843, 0, 1.81, 0.027, 3.64, '#236341')
        for (const sign of [-1, 1]) {
          k.box(sign * 0.949, 0.867, 0, 0.105, 0.085, 3.841, '#764c32')
          k.box(0, 0.867, sign * 1.876, 1.789, 0.085, 0.091, '#764c32')
          for (const t of [-1, 0, 1]) {
            k.box(sign * 0.788, 0.308, t * 1.593, 0.169, 0.616, 0.154, timber)
            k.cyl(sign * 0.899, 0.912, t * 1.808, 0.065, 0.066, 0.018, iron, 7)
          }
          k.box(0, 2.767, sign * 0.817, 0.017, height - 2.074, 0.017, iron)
        }
        k.box(0, 2.069, 0, 0.725, 0.133, 2.85, '#274e40')
        k.box(0, 1.996, 0, 0.678, 0.015, 2.797, 'light:#ffefc3')
        k.ball(-0.16, 0.887, 0.943, 0.028, 0.028, 0.028, frame)
        for (const s of [-1, 0, 1]) k.ball(0.059 * s, 0.887, -0.69 + 0.023 * s, 0.028, 0.028, 0.028, '#ba2926')
      })
    }
}

export default {
  id: 'w174752222',
  name: 'Newnham Croft Institute hall',
  partOf: 'w174752205',
  view: [-587.2, 982.23, -595.3, 983.54, 3.64],
  eaves,
  roofRise: peak - eaves,
  wall: yellow,
  roof: slate,
  mass(k, building) {
    if (building.points.length !== 4) return false
    onFront(k, building, 1, (s) => {
      hall(k, s)
      k.at(0, 0.16, 0, 0, () => snooker(k))
    })
    return true
  },
} satisfies BuildingDetail
