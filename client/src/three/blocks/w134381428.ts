import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, dim, face, flat, sheet, type Point } from '../regional/homeFinish'
import {
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { door, sill } from '../regional/stMatthewsBlocks'
import { flatArch } from '../regional/sturtonCorners'
import { lid } from '../regional/sturtonParts'
import { block, gap, slates } from '../regional/norfolkCorners'
import { swan } from '../regional/norfolkCornersPlan'
import type { BuildingDetail } from './types'

// 77 Norfolk Street at the corner of Norfolk Terrace, the former White Swan.
// Yellow painted brick over the grey front of the old bar, whose door stands across
// the corner below the first floor. Openings are scaled from the photograph of
// 11 September 2020 on https://capturingcambridge.org/petersfield/norfolk-street/77-norfolk-street-the-swan/
// and checked against https://www.geograph.org.uk/photo/5293461 (25 February 2017).
// The roofs follow the 2019 height survey. The yard side is an estimate.
const ochre = coat('painted:#dfb765'),
  grey = '#7b7272',
  bar = flat(grey),
  black = '#2a2a2e',
  frame = '#34343a',
  flint = coat('dash:#a99c86')
const bands: Bands = [
    [0.34, coat('painted:#2b2a2b')],
    [99, ochre],
  ],
  yard: Bands = [[99, coat('gault:#a79065')]]
const eaves = 5.3,
  top = 7.6,
  mid = -4.3,
  W = 9.36,
  cut = 0.86,
  back = -13,
  out = 0.1
/** Height below which the old bar projects. */
const head = 2.62
const [, D, E, , P, Q] = swan.ring

type Bar = { pilasters: number[]; windows: number[]; w: number; panel: Vec2; from: number; to: number }
/** One side of the bar front. X runs from the left end of its wall. */
function barFront(k: Kit, s: Site, p: Vec2, q: Vec2, { pilasters, windows, w, panel, from, to }: Bar) {
  const ops = windows.map((x): Opening => opening(x, w, 1.14, 2.44, 0.11))
  const foot = s.foot(p, q)
  wall(k, s, p, q, { tops: head, bands: [[99, bar]], ops }, () => {
    for (const o of ops) {
      flatArch(k, o, 0.2, bar)
      sash(k, o, { frame, lights: 1, glass: 'glass:#2b343b' })
    }
    const [l, r] = [Math.min(...windows) - w / 2, Math.max(...windows) + w / 2]
    k.box((l + r) / 2, 1.09, 0.03, r - l + 0.16, 0.1, 0.1, grey)
    // Panel with cut corners below the windows.
    const line = (a: number, b: number, c: number, d: number, tint: string, z: number) =>
      sheet(k, a, b, c, d, z, tint)
    line(panel[0], panel[1], 0.42, 0.92, dim(grey, 0.72), 0.006)
    line(panel[0] + 0.025, panel[1] - 0.018, 0.438, 0.895, dim(grey, 1.05), 0.016)
    for (const x of panel)
      for (const y of [0.42, 0.92]) k.box(x, y, 0.012, 0.12, 0.12, 0.024, grey, 0, 0, Math.PI / 4)
    for (const x of pilasters) {
      k.box(x, (foot + head) / 2, 0.03, 0.31, head - foot, 0.06, grey)
      sheet(k, x - 0.09, x + 0.09, 0.62, 2.42, 0.0615, dim(grey, 0.7))
      sheet(k, x - 0.075, x + 0.08, 0.635, 2.4, 0.063, dim(grey, 1.04))
      k.box(x, foot + 0.2, 0.045, 0.37, 0.4, 0.09, grey)
      k.box(x, 2.54, 0.045, 0.36, 0.07, 0.09, grey)
      k.cyl(x, 2.86, 0.085, 0.085, 0.085, 0.03, dim(grey, 0.9), 14, Math.PI / 2)
      k.cyl(x, 2.86, 0.09, 0.06, 0.06, 0.03, dim(grey, 1.08), 12, Math.PI / 2)
    }
    k.box((from + to) / 2, foot + 0.12, 0.02, to - from, 0.24, 0.05, grey)
  })
}
/** Frieze and cornice along both sides of the corner. */
function entablature(k: Kit) {
  const l = 4.6,
    end = -4.75
  for (const [low, high, d, by] of [
    [head, 2.72, 0.16, 1],
    [2.72, 3.02, 0.12, 1.02],
    [3.02, 3.1, 0.2, 0.95],
    [3.1, 3.2, 0.32, 1],
    [3.2, 3.24, 0.36, 0.82],
  ]) {
    const y = (low + high) / 2,
      h = high - low,
      t = dim(grey, by)
    k.box((l + W + d) / 2, y, (d - 0.05) / 2, W + d - l, h, d + 0.05, t)
    k.box(W + (d - 0.05) / 2, y, (end - 0.05) / 2, d + 0.05, h, -end - 0.05, t)
  }
}
function fronts(k: Kit, s: Site) {
  // Norfolk Street.
  const x = 4.65
  const low = opening(1.95, 0.94, 0.98, 2.42, 0.1, grey),
    upper = [1.95, 6.3].map((at) => opening(at, 0.94, 3.45, 4.86, 0.1, '#d3ab5d'))
  const window = (o: Opening) => {
    sash(k, o, { frame, lights: 1 })
    block(k, o, grey, 0.28, 0.22, 0.014)
    sill(k, o, grey, 0.06, 0.1, 0.14)
  }
  wall(k, s, [0, 0], [x, 0], { tops: head, bands, ops: [low] }, () => window(low))
  wall(k, s, [0, 0], [W, 0], { base: head, tops: eaves, bands, ops: upper }, () => {
    for (const o of upper) window(o)
    k.box(4.1, 3.62, 0.05, 0.26, 0.2, 0.1, '#d9d6cb')
    pipe(k, 2.86, s.foot([0, 0], [4, 0]) + 0.05, eaves - 0.12, 0.07, black)
  })
  k.box(x, 1.25, out / 2, 0.02, 2.75, out, grey)
  barFront(k, s, [x, out], [P[0] - 0.04, out], {
    pilasters: [0.17, 2.62, 3.66],
    windows: [0.9, 1.86],
    w: 0.84,
    panel: [0.52, 2.24],
    from: 0,
    to: 3.8,
  })
  // The number beside the door.
  onEdge(k, [x, out], [P[0], out], () => {
    k.box(3.12, 1.72, 0.012, 0.19, 0.15, 0.024, '#2d3a63')
    k.sign(3.12, 1.72, 0.026, 0.16, 0.12, '77', '#2d3a63', '#eceae4', 0, { height: 0.72, border: true })
  })
  // Norfolk Terrace.
  const over = [4.85, 7.9, 11.5].map((at) => opening(at, 0.86, 3.45, 4.86, 0.1, '#d3ab5d')),
    entry = opening(5.95, 0.92, s.grade(W + 0.3, -5.95) + 0.3, 2.5, 0.16, '#d3ab5d'),
    tall = opening(8.4, 0.84, 0.95, 2.4, 0.1, '#d3ab5d'),
    small = opening(11.25, 0.5, 1.35, 2.05, 0.1, '#d3ab5d')
  const end: Vec2 = [Q[0] + 0.005, back],
    turn: Vec2 = [W, -4.72]
  const from = -turn[1]
  const shifted = [entry, tall, small].map((o) => ({ ...o, x: o.x - from }))
  wall(k, s, turn, end, { tops: head, bands, ops: shifted, phase: from }, () => {
    const [a, b, c] = shifted
    door(k, a, { paint: black, frame: black, over: 0.36, step: '#8f8a80' })
    k.box(a.x, a.low - 0.28, 0.35, 1.1, 0.24, 0.5, '#8f8a80')
    block(k, a, grey, 0.3, 0.16, 0.014)
    window(b)
    sash(k, c, { frame, lights: 1 })
    block(k, c, grey, 0.2, 0.06, 0.014)
    sill(k, c, grey, 0.05, 0.08, 0.08)
    k.box(a.x + 0.66, a.low + 1, 0.06, 0.03, 0.5, 0.03, '#d9d6cb')
  })
  wall(k, s, [W, 0], end, { base: head, tops: eaves, bands, ops: over }, () => {
    for (const o of over) window(o)
    pipe(k, 6.95, s.foot(turn, end) + 0.05, eaves - 0.12, 0.07, black)
  })
  barFront(k, s, [W + out, Q[1] + 0.04 - 0], [W + out, turn[1]], {
    pilasters: [0.17, 1.3, 3.66],
    windows: [2.05, 2.92],
    w: 0.74,
    panel: [1.72, 3.26],
    from: 0,
    to: 3.8,
  })
  k.box(W + out / 2, 1.25, turn[1], out, 2.75, 0.02, grey)
  // Door across the corner, under the overhang.
  const step = s.grade(9.4, 0.1) + 0.12
  const wide = Math.hypot(Q[0] - P[0], Q[1] - P[1])
  const main = opening(wide / 2, 0.94, step, head - 0.02, 0.1)
  wall(k, s, P, Q, { tops: head, bands: [[99, bar]], ops: [main] }, () => {
    const z = -main.deep
    sheet(k, main.x - 0.47, main.x + 0.47, step, 2.6, z + 0.004, '#1c1b1c')
    sheet(k, main.x - 0.45, main.x + 0.45, 2.24, 2.58, z + 0.014, 'glass:#4a4744')
    k.box(main.x, 2.2, z + 0.06, 0.94, 0.09, 0.12, black)
    k.box(main.x, 2.29, z + 0.05, 0.94, 0.04, 0.09, dim(black, 1.4))
    for (const d of [-1, 1]) k.box(main.x + d * 0.445, (step + 2.6) / 2, z + 0.05, 0.05, 2.6 - step, 0.1, black)
    k.box(main.x, (step + 2.16) / 2, z + 0.02, 0.84, 2.16 - step, 0.045, '#2f2c2e')
    // Six panels.
    const h = 2.16 - step
    for (const d of [-1, 1])
      for (const [a, b] of [
        [0.08, 0.36],
        [0.44, 0.74],
        [0.8, 0.94],
      ]) {
        const c = main.x + d * 0.2
        sheet(k, c - 0.14, c + 0.14, step + a * h, step + b * h, z + 0.044, '#171618')
        sheet(k, c - 0.118, c + 0.124, step + a * h + 0.016, step + b * h - 0.022, z + 0.047, '#3a3639')
      }
    k.ball(main.x, step + 0.95, z + 0.07, 0.035, 0.035, 0.03, '#6b6256')
    k.ball(main.x, step + 1.52, z + 0.06, 0.06, 0.09, 0.03, '#1b1a1b')
    k.box(main.x, step - 0.08, 0.08, 1.2, 0.16, 0.42, '#a19a8c')
  })
  // Piers that join the door wall to both sides of the bar.
  const base = s.foot(P, Q)
  k.box(P[0] - 0.04, (base + head) / 2, 0.03, 0.12, head - base, 0.14, grey)
  k.box(W + 0.03, (base + head) / 2, Q[1] + 0.04, 0.14, head - base, 0.12, grey)
  // Ceiling over the door, 6 mm under the frieze.
  const under = head - 0.006
  const tri: Point[] = [
    [P[0] - 0.05, under, 0.02],
    [Q[0] + 0.02, under, Q[1] - 0.05],
    [W + 0.02, under, 0.02],
  ]
  face(
    k,
    tri,
    flat(dim(grey, 0.62)),
    tri.map(([u, , v]): Vec2 => [u, v])
  )
}
function backs(k: Kit, s: Site) {
  const w: Vec2 = [Q[0] + 0.005, back],
    d: Vec2 = [4.47, back]
  wall(k, s, w, d, {
    base: 1.8,
    tops: [
      [0, eaves],
      [1.65, 6.2],
      [w[0] - d[0], eaves],
    ],
    bands: yard,
  })
  const ops = [opening(1.4, 0.8, 3.4, 4.7), opening(1.3, 1, 1, 2.2)]
  wall(k, s, d, D, { tops: eaves, bands: yard, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: '#e4e2da' })
      sill(k, o, '#d9d5c9')
    }
  })
  const more = [opening(1.6, 0.8, 3.4, 4.7), opening(3.2, 0.86, s.grade(1.2, -9.2) + 0.06, 2.1)]
  wall(k, s, D, E, { tops: eaves, bands: yard, ops: more }, () => {
    sash(k, more[0], { frame: '#e4e2da' })
    sill(k, more[0], '#d9d5c9')
    door(k, more[1], { paint: '#4a5a58', kind: 'glazed' })
  })
  wall(k, s, E, [0, 0], {
    tops: [
      [0, eaves],
      [4.4, top],
      [8.8, eaves],
    ],
    bands: yard,
  })
  // Flint wall of the yard and the store behind it.
  const [f, g]: Vec2[] = [
    [9.3, -14.19],
    [4.46, -14.22],
  ]
  const rough: Bands = [[99, flint]]
  for (const [p, q] of [
    [w, f],
    [f, g],
    [g, d],
  ])
    wall(k, s, p, q, { tops: 2.1, bands: rough }, (n) =>
      k.box(n / 2, 2.13, -0.1, n + 0.04, 0.09, 0.28, '#8a5e4b')
    )
  lid(k, [w, f, g, d], 2.04)
}
function roof(k: Kit, s: Site) {
  const o = 0.2,
    lip = eaves - o * 0.535
  const J: Point = [5.26, top, mid],
    H: Point = [7.7, 6.23, -6.92],
    V: Point = [4.42, eaves - 0.03, -8.82],
    far = back - 0.12
  slope(k, s, [[-0.02, lip, o], [W + o, lip, o], J, [-0.02, top, mid]], slates, eaves)
  slope(k, s, [[W + o, lip, o], [W + o, lip, H[2]], H, J], slates, eaves)
  slope(k, s, [[W + o, lip, H[2]], [W + o, lip, far], [H[0], H[1], far], H], slates, eaves)
  slope(k, s, [[-0.1, top, mid], J, H, V, [-0.1, eaves - 0.03, -8.9]], slates, eaves)
  slope(k, s, [H, [H[0], H[1], far], [4.3, 5.24, far], [4.3, 5.24, -8.86]], slates, eaves)
  ridge(k, [0, top, mid], J, '#4c4d50', 0.085)
  ridge(k, J, [W + o, lip, o], '#4c4d50', 0.075)
  ridge(k, J, H, '#4c4d50', 0.05)
  ridge(k, H, [H[0], H[1], far], '#4c4d50', 0.08)
  const trim = { trim: black, gutter: black, out: o, drop: o * 0.535 }
  eavesBoard(k, [0, 0], [W, 0], eaves, { ...trim, ends: [0, 0.25] })
  eavesBoard(k, [W, 0], [Q[0], back], eaves, { ...trim, ends: [0.25, 0.1] })
  eavesBoard(k, [4.5, back], D, eaves - 0.02, { ...trim, ends: [0.1, 0] })
  eavesBoard(k, D, E, eaves, { ...trim })
  stack(k, {
    x: 2.6,
    z: -6.2,
    wide: 0.62,
    long: 0.95,
    low: 6,
    top: 8.35,
    pots: 2,
    brick: coat('brick:#8f4a3c'),
    clay: '#b0503a',
    across: true,
  })
  stack(k, {
    x: 7.6,
    z: back + 0.36,
    wide: 0.6,
    long: 0.95,
    low: 5.6,
    top: 7.35,
    pots: 1,
    brick: coat('gault:#7a6b52'),
    across: true,
  })
}

const model: BuildingDetail = {
  id: 'w134381428',
  name: '77 Norfolk Street',
  aliases: ['Former White Swan'],
  view: [1345.4, -65.2, 1351.6, -58.6, 2.9],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      fronts(k, s)
      entablature(k)
      backs(k, s)
      roof(k, s)
      gap(k, [
        [0, -0.1],
        [0, 1.4],
        [9.7, 1.6],
        [9.7, -0.9],
      ])
      if (k.scope === 'building') return
      // Black bollard at the kerb.
      const [x, z] = swan.bollard
      terrain(k, () => {
        k.cyl(x, 0.42, z, 0.055, 0.075, 0.84, black, 10)
        k.cyl(x, 0.1, z, 0.095, 0.11, 0.2, black, 10)
        k.cyl(x, 0.86, z, 0.08, 0.08, 0.05, black, 10)
        k.ball(x, 0.95, z, 0.07, 0.08, 0.07, black)
      })
    })
    return true
  },
}
export default model
