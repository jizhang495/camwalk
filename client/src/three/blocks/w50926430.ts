import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from '../regional/homeFinish'
import {
  door,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { blind, boundary, brickWall, paved } from '../regional/sturtonCorners'
import { shopWall } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// 102 Sturton Street, once the corner shop at Sleaford Street and a house now.
// Clean yellow brick with its corner cut off from the pavement to the eaves.
// The white shop windows and the two sloping blind boxes are still there.
// Seen on: https://www.geograph.org.uk/photo/6661189 (1 November 2020, by night)
// and https://www.geograph.org.uk/photo/6654618 (13 April 2019). Opening sizes
// are scaled from these. The roof follows the 2019 survey and runs on into 104.
// The back and the garden wall are estimates.
const yellow = coat('gault:#d3c292'),
  repair = coat('gault:#a9a18e'),
  mixed = coat('gault:#b99a70'),
  slates = coat('slate:#5d6167')
const white = '#efefeb',
  lead = '#8a8c90',
  iron = '#24272a',
  net = '#cdd5d3'
const eaves = 5.6,
  top = 7.7,
  mid = 3.65,
  depth = 7.75
const run = (top - eaves) / mid
const clean: Bands = [[99, yellow]]
const yard: Bands = [[99, mixed]]
/** Ends of the cut corner. */
const A: Vec2 = [6.3, 0],
  B: Vec2 = [7.51, -1.2]

const shop = (x: number, w: number) => opening(x, w, 0.76, 2.64, 0.1, white)
/** Shop window of four lights with a top light over each and nets behind them. */
function shopWindow(k: Kit, o: Opening) {
  lights(k, o, { frame: white, parts: 4, transom: 2.1, glass: 'glass:#454c50' })
  blind(k, o, o.low + 0.06, 2.07, net)
  for (let i = 0; i < 4; i++) {
    const x = o.x + ((i - 1.5) * (o.w - 0.12)) / 4
    for (const d of [-0.12, 0.05, 0.17])
      sheet(k, x + d, x + d + 0.02, o.low + 0.07, 2.06, 0.012 - o.deep, '#b9c3c2')
  }
  k.box(o.x, 0.63, 0.035, o.w + 0.14, 0.2, 0.07, white)
  k.box(o.x, 0.75, 0.06, o.w + 0.2, 0.05, 0.15, white)
  k.box(o.x, 0.52, 0.045, o.w + 0.16, 0.05, 0.1, dim(white, 0.93))
}
function pilaster(k: Kit, x: number, w: number, low = 0.5) {
  k.box(x, (low + 2.72) / 2, 0.035, w, 2.72 - low, 0.07, white)
  k.box(x, low + 0.13, 0.045, w + 0.05, 0.26, 0.09, white)
}
/** Sloping blind box with a lead top on two scrolled brackets. */
function blindBox(k: Kit, from: number, to: number) {
  const [x, w] = [(from + to) / 2, to - from]
  k.box(x, 2.87, 0.05, w, 0.36, 0.1, white)
  k.box(x, 3.17, 0.25, w + 0.08, 0.2, 0.42, white)
  k.box(x, 3.3, 0.25, w + 0.14, 0.05, 0.5, lead, 0.1)
  k.box(x, 3.05, 0.14, w, 0.05, 0.22, dim(white, 0.9))
  for (const e of [from + 0.12, to - 0.12]) {
    k.box(e, 2.86, 0.13, 0.13, 0.3, 0.12, white)
    k.box(e, 2.98, 0.2, 0.13, 0.14, 0.14, white)
    k.ball(e, 2.72, 0.12, 0.075, 0.08, 0.07, white)
    // Iron arm of the old blind.
    k.rod(e + 0.13, 3.07, 0.4, e + 0.13, 2.7, 0.12, 0.013, '#d6d6d1', 5)
    k.rod(e + 0.13, 2.7, 0.12, e + 0.13, 2.3, 0.09, 0.013, '#d6d6d1', 5)
  }
}
function upper(k: Kit, o: Opening) {
  sash(k, o, { frame: white, lights: 2 })
  sheet(
    k,
    o.x - o.w / 2 + 0.06,
    o.x + o.w / 2 - 0.06,
    o.low + 0.06,
    (o.low + o.top) / 2 - 0.03,
    0.009 - o.deep,
    '#b4bdbc'
  )
  k.box(o.x, o.top + 0.15, 0.008, o.w + 0.34, 0.3, 0.03, white)
  sill(k, o, white, 0.07, 0.1, 0.12)
}

function fronts(k: Kit, s: Site) {
  // Sturton Street.
  const ground = [shop(1.36, 2.26), shop(4.5, 2.2)],
    first = [1.7, 4.64].map((x) => opening(x, 0.84, 3.72, 5.12, 0.1))
  wall(k, s, [0, 0], A, { tops: eaves, bands: clean, ops: [...ground, ...first] }, () => {
    for (const o of ground) shopWindow(k, o)
    for (const o of first) upper(k, o)
    pilaster(k, 0.12, 0.2)
    pilaster(k, 2.81, 0.6, 0.24)
    pilaster(k, 5.72, 0.22)
    k.box(1.36, 2.89, 0.04, 2.7, 0.33, 0.08, white)
    k.box(1.36, 3.09, 0.06, 2.72, 0.06, 0.15, lead)
    blindBox(k, 2.75, 5.95)
    // Brickwork made good where a flue or a sign was taken away.
    k.at(0, 0, 0.004, 0, () => {
      const [l, r] = [2.98, 3.34]
      const strip: Vec2[] = [
        [l, 3.36],
        [r, 3.36],
        [r, eaves - 0.2],
        [l, eaves - 0.2],
      ]
      const [a, b, c, d] = strip.map(([x, y]): Point => [x, y, 0])
      const uv = strip.map(([x, y]): Vec2 => [x, y])
      k.tri(a, b, c, repair.tint, [uv[0], uv[1], uv[2]])
      k.tri(a, c, d, repair.tint, [uv[0], uv[2], uv[3]])
    })
    pipe(k, 0.05, s.foot([0, 0], [0.4, 0]) + 0.12, eaves - 0.15, 0.13, iron)
  })

  // Door across the corner.
  const step = s.grade(7.1, -0.4) + 0.05
  const wide = Math.hypot(B[0] - A[0], B[1] - A[1])
  const entry = opening(wide / 2, 1.3, step, 2.74, 0.12, white)
  wall(k, s, A, B, { tops: eaves, bands: clean, ops: [entry] }, () => {
    const [x, z] = [entry.x, -entry.deep]
    for (const d of [-1, 1]) k.box(x + d * 0.62, (step + 2.74) / 2, z + 0.06, 0.07, 2.74 - step, 0.12, white)
    k.box(x, 2.3, z + 0.06, 1.18, 0.1, 0.12, white)
    k.box(x, 2.71, z + 0.06, 1.18, 0.06, 0.12, white)
    sheet(k, x - 0.59, x + 0.59, 2.35, 2.68, z + 0.02, 'glass:#59584f')
    // Two leaves of five panels.
    const green = '#c4cdc1'
    const [low, high] = [step + 0.02, 2.25]
    for (const d of [-1, 1]) {
      const c = x + d * 0.293
      k.box(c, (low + high) / 2, z + 0.03, 0.572, high - low, 0.05, green)
      let y = low + 0.1
      for (const h of [0.44, 0.4, 0.42, 0.28, 0.28]) {
        const tall = (h * (high - low - 0.2)) / 1.82
        sheet(k, c - 0.2, c + 0.2, y + 0.02, y + tall - 0.04, z + 0.057, dim(green, 0.66))
        sheet(k, c - 0.185, c + 0.188, y + 0.033, y + tall - 0.055, z + 0.06, dim(green, 0.97))
        y += tall
      }
    }
    k.box(x, (low + high) / 2, z + 0.058, 0.02, high - low, 0.012, dim(green, 0.8))
    k.ball(x - 0.07, step + 0.98, z + 0.09, 0.035, 0.035, 0.035, '#a88a4c')
    k.box(x, step - 0.05, 0.02, 1.36, 0.12, 0.26, '#8d8a83')
    k.box(wide / 2, 2.92, 0.05, wide + 0.06, 0.29, 0.1, white)
    k.box(wide / 2, 3.13, 0.06, wide + 0.04, 0.14, 0.12, lead)
    k.cyl(wide / 2 - 0.1, 4.92, 0.05, 0.16, 0.16, 0.09, '#e0b53c', 6, Math.PI / 2)
    k.box(wide / 2 - 0.1, 4.92, 0.1, 0.12, 0.07, 0.01, '#dfe3e6')
  })

  // Sleaford Street.
  const side = shop(2.1, 2.9),
    over = [opening(2.06, 0.86, 3.72, 5.12, 0.1), opening(5.5, 0.84, 3.72, 5.12, 0.1)],
    house = opening(5.6, 0.94, s.grade(7.8, -6.8) + 0.07, 2.42, 0.14, white)
  const C = s.ring[1]
  wall(k, s, B, C, { tops: eaves, bands: clean, ops: [side, ...over, house], phase: 8 }, (w) => {
    shopWindow(k, side)
    for (const o of over) upper(k, o)
    pilaster(k, 0.42, 0.24)
    pilaster(k, 3.74, 0.24)
    blindBox(k, 0.18, 4.95)
    door(k, house, { paint: '#2c4038', frame: white, over: 0.42, step: '#8d8a83' })
    k.box(4.86, 1.62, 0.02, 0.18, 0.22, 0.03, '#3a3d3b')
    pipe(k, w - 0.08, 0.05, eaves - 0.15, 0.08, iron)
  })
}

function backs(k: Kit, s: Site) {
  const [, C, D, E, F] = s.ring
  const inner = 4.6,
    high = 6.4,
    lowEnd = 4.75
  wall(k, s, C, D, { tops: eaves, bands: yard })
  const landing = opening(1.6, 0.7, 4.3, 5.3)
  wall(k, s, D, [0, D[1]], { base: 2.2, tops: eaves, bands: yard, ops: [] })
  const kitchen = opening(1.5, 1, 1.05, 2.05),
    back = opening(3.1, 0.88, s.grade(6.3, -10.8) + 0.05, 2.08)
  wall(k, s, D, E, { tops: 2.4, bands: yard, ops: [kitchen, back] }, () => {
    lights(k, kitchen, { frame: white, parts: 2 })
    door(k, back, { paint: '#e4e4df', frame: white, kind: 'glazed' })
  })
  const p: Vec2 = [inner, -11.6]
  wall(k, s, E, p, {
    tops: [
      [0, 2.4],
      [E[0] - inner, 3.1],
    ],
    bands: yard,
  })
  wall(k, s, p, F, {
    tops: [
      [0, lowEnd],
      [inner - F[0], high],
    ],
    bands: yard,
  })
  wall(k, s, [inner, -7.7], p, { base: 2.2, tops: lowEnd, bands: yard, ops: [landing] }, () => {
    sash(k, landing, { frame: white })
    sill(k, landing, white)
  })
  slope(
    k,
    s,
    [
      [inner - 0.02, 3.12, -7.72],
      [5.98, 2.38, -7.72],
      [5.98, 2.38, -11.68],
      [inner - 0.02, 3.12, -11.68],
    ],
    slates,
    2.4
  )
  // Party wall with 104. Only the part over the wing can be seen.
  const step: Vec2 = [-0.15, -7.3]
  wall(k, s, F, step, { tops: high, bands: yard })
  wall(k, s, step, [0, 0], {
    base: 1,
    tops: [
      [0, eaves],
      [mid, top - 0.02],
      [7.3, eaves],
    ],
    bands: yard,
  })
  const fall = (high - lowEnd) / (inner - F[0])
  const y = (x: number) => high - fall * (x - F[0]) + 0.03
  const slopeZ = (h: number) => -mid - ((top - h) * (depth - mid)) / (top - eaves)
  const [l, m, r, far] = [-0.26, 2.2, 4.75, -11.8]
  slope(
    k,
    s,
    [
      [l, y(l), slopeZ(y(l)) + 0.05],
      [m, y(m), slopeZ(y(m)) + 0.05],
      [m, y(m), far],
      [l, y(l), far],
    ],
    slates,
    lowEnd
  )
  slope(
    k,
    s,
    [
      [m, y(m), slopeZ(y(m)) + 0.05],
      [r, y(r), -7.7],
      [r, y(r), far],
      [m, y(m), far],
    ],
    slates,
    lowEnd
  )
  eavesBoard(k, [inner, -7.75], p, lowEnd, { trim: '#dcdcd6', gutter: iron, out: 0.14, drop: 0.03 })
}

function roof(k: Kit, s: Site) {
  const over = 0.2
  const lip = eaves - over * run
  const peak: Point = [7.5 - mid, top, -mid]
  const end: Point = [-0.02, top, -mid]
  const behind = (top - eaves) / (depth - mid)
  const [n, e, c]: Point[] = [
    [6.383, lip, over],
    [7.7, lip, -1.117],
    [7.7, lip, -mid - (top - lip) / behind],
  ]
  slope(k, s, [[-0.02, lip, over], n, peak, end], slates, eaves)
  slope(k, s, [n, e, peak], slates, eaves)
  slope(k, s, [e, c, peak], slates, eaves)
  slope(k, s, [c, [-0.02, lip, c[2]], end, peak], slates, eaves)
  for (const p of [n, e, c]) ridge(k, peak, p, '#77736c', 0.075)
  ridge(k, end, peak, '#77736c', 0.085)
  const trim = { trim: '#2c2f32', gutter: iron, out: over, drop: over * run }
  eavesBoard(k, [0, 0], A, eaves, { ...trim, ends: [0, 0.08] })
  eavesBoard(k, A, B, eaves, { ...trim, ends: [0.08, 0.08] })
  eavesBoard(k, B, [7.55, -7.8], eaves, { ...trim, ends: [0.08, 0.2] })
  eavesBoard(k, [7.55, -7.75], [4.6, -7.75], eaves, { ...trim, ends: [0.2, 0] })
  stack(k, {
    x: 0,
    z: -3.5,
    wide: 0.62,
    long: 2.3,
    low: 6.8,
    top: 8.72,
    pots: 6,
    brick: mixed,
    clay: '#b8492d',
    tall: 0.55,
  })
  k.rod(0.1, 8.6, -2.9, 0.1, 10.4, -2.9, 0.018, '#8f9294', 5)
  for (let i = 0; i < 5; i++) k.box(0.1, 10.25, -3.2 + i * 0.2, 0.44 - i * 0.05, 0.015, 0.015, '#8f9294')
  k.box(0.1, 10.27, -2.8, 0.015, 0.015, 1.1, '#8f9294')
  stack(k, {
    x: 5.65,
    z: -5.2,
    wide: 0.55,
    long: 0.78,
    low: 6.1,
    top: 8.3,
    pots: 0,
    brick: coat('gault:#c2a07a'),
  })
  for (const [z, h] of [
    [-5.38, 0.75],
    [-5.02, 0.62],
  ]) {
    k.cyl(5.65, 8.32 + h / 2, z, 0.1, 0.135, h, '#cdb98a', 8)
    k.cyl(5.65, 8.34 + h, z, 0.135, 0.135, 0.07, '#cdb98a', 8)
  }
  k.cyl(5.65, 9.2, -5.38, 0.15, 0.15, 0.03, '#8d9092', 8)
}

const model: BuildingDetail = {
  id: 'w50926430',
  name: '102 Sturton Street',
  aliases: ['Sleaford Street corner shop'],
  view: [1572.9, 60.4, 1578.6, 53.2, 3.1],
  mass(k, building) {
    onFront(k, building, 5, (s) => {
      fronts(k, s)
      backs(k, s)
      roof(k, s)
      if (k.scope === 'building') return
      paved(
        k,
        s,
        [
          [0.05, 0.02],
          [2.6, 0.02],
          [5.2, 0.02],
          [6.3, 0.02],
          [6.93, -0.58],
          [7.53, -1.2],
          [7.55, -4],
        ],
        [
          [0.05, 0.75],
          [2.6, 0.85],
          [5.2, 1.05],
          [6.9, 1.6],
          [8.7, 1.3],
          [8.5, -0.6],
          [7.85, -4],
        ]
      )
      // Garden wall and door on Sleaford Street.
      boundary(k, s, shopWall, brickWall('gault:#ab9a78', '#8d8778', { cap: 0.07, over: 0.03 }))
      const [x, z] = [7.555, -11.7]
      const y = s.grade(7.9, z)
      onEdge(k, [x + 0.13, z + 0.46], [x + 0.13, z - 0.46], (w) => {
        k.box(w / 2, y + 0.98, -0.12, w, 1.96, 0.32, '#3b4a43')
        for (let i = 1; i < 6; i++)
          sheet(k, (i * w) / 6 - 0.006, (i * w) / 6 + 0.006, y + 0.05, y + 1.93, 0.043, '#27332e')
        k.box(w / 2, y + 2.02, -0.12, w + 0.3, 0.13, 0.3, '#b7ab92')
        k.box(w - 0.12, y + 1, 0.05, 0.04, 0.12, 0.03, '#a9a08a')
      })
    })
    return true
  },
}
export default model
