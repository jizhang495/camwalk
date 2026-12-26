import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, side, type Plot } from '../regional/fitzroyParts'
import { apron, cover, light, oriel, otherWalls, pier, reveal, Roof, row, wall, type Eave, type Hole } from '../regional/fitzroySouthParts'
import type { BuildingDetail } from './types'

// Paradise Court, 45 to 47 Paradise Street and 3 to 6 City Road, late 20th
// century: orange-buff brick under deep black-boarded eaves, narrow white
// windows, white arched door hoods, a row of openings right under the eaves and
// a big white bay window beside the corner.
// https://www.geograph.org.uk/photo/7773542 (14 May 2024, along City Road)
// https://www.geograph.org.uk/photo/7773541 (14 May 2024, eaves and bay at the corner)
// https://www.geograph.org.uk/photo/3165696 (2012, the bay from City Road)
// The three roof levels follow the 2019 survey. The northern third of the City
// Road front, most of the Paradise Street front and the court are estimates.
const brick = 'gault:#c69c68',
  tile = 'slate:#7f7b78',
  white = 'enamel:#eff0ec',
  boards = 'matte:#26282a',
  black = 'metal:#232628',
  sill = 'stone:#b5ab9a',
  glass = 'glass:#54656f'
const eave = 6.6,
  lower = 5.6,
  far = 5.5,
  slope = 0.55,
  out = 0.95,
  step = 13.2,
  bend = 20.3

const sash = light({ paint: white, rows: 2, deep: 0.08, sill, jamb: brick, glass, stile: 0.065 })
const at = (x: number, b: number, w = 0.75, h = 1.35): Hole => ({ l: x - w / 2, r: x + w / 2, b, t: b + h, paint: sash })
/** Row of openings between brick piers under the eaves, with dark windows well behind them. */
const loggia = (l: number, n: number, pitch: number, b: number, t: number): Hole[] =>
  Array.from({ length: n }, (_, i) => ({
    l: l + i * pitch,
    r: l + i * pitch + pitch - 0.42,
    b,
    t,
    paint(k: Kit, h: Hole) {
      reveal(k, h, 0.34, brick, sill)
      panes(k, (h.l + h.r) / 2, (h.b + h.t) / 2, -0.33, h.r - h.l - 0.03, h.t - h.b - 0.03, 1, 1, 'enamel:#4a3d33', { glass: 'glass:#3c464b', stile: 0.07 })
    },
  }))
/** White door in a shallow recess under an arched hood. */
function doorway(k: Kit, x: number, y: number) {
  k.box(x, y + 1.02, 0.02, 1, 2.04, 0.05, white)
  for (const [b, h] of [[0.5, 0.62], [1.42, 0.86]])
    for (const s of [-1, 1]) k.box(x + s * 0.21, y + b, 0.05, 0.32, h, 0.02, 'enamel:#dcdeda')
  for (const s of [-1, 1]) k.box(x + s * 0.55, y + 1.05, 0.06, 0.12, 2.1, 0.14, white)
  k.box(x + 0.36, y + 1, 0.08, 0.05, 0.12, 0.05, 'metal:#c9b27a')
  k.box(x, y + 0.01, 0.16, 1.2, 0.09, 0.36, sill)
  const n = 9
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * (i + 0.5)) / n
    k.box(x + 0.62 * Math.cos(a), y + 2.12 + 0.62 * Math.sin(a), 0.24, 0.09, (Math.PI * 0.62) / n + 0.03, 0.5, white, 0, 0, a)
  }
  k.cyl(x, y + 2.12, 0.02, 0.58, 0.58, 0.05, 'matte:#6d6a66', 18, Math.PI / 2)
}
const hole = (x: number, y: number): Hole => ({ l: x - 0.5, r: x + 0.5, b: y, t: y + 2.05, paint: () => {} })

function roofs(r: Vec2[]) {
  const front: Eave = { a: r[0], b: r[1], h: eave, slope, out },
    south: Eave = { a: r[1], b: r[2], h: eave, slope, out },
    yard: Eave = { a: [33.4, 8.7], b: [0, 8.7], h: eave, slope, out: 1.6 },
    court: Eave = { a: r[3], b: r[4], h: eave, slope, out: 0.4 }
  return [
    // The cut corner lies under the next roof: uncut, the slope to the court would hang out over Paradise Street.
    new Roof([front, south, { a: [34.6, 7], b: [31.6, 10.4], out: 0, bare: true }, yard, { a: [step, 12], b: [step, -2], out: 0.12 }], tile),
    new Roof([front, south, { a: [40, bend], b: [20, bend], out: 0.12 }, court], tile),
    new Roof([{ ...south, h: far }, { a: r[2], b: r[3], h: far, slope: 0.9, out: 0.6 }, { ...court, h: far }, { a: [20, bend - 0.1], b: [40, bend - 0.1], out: 0, bare: true }], tile),
    new Roof([{ ...front, h: lower }, { a: [step + 0.1, -2], b: [step + 0.1, 12], out: 0, bare: true }, { ...yard, h: lower }, { a: r[5], b: r[0], h: lower, slope: 0.9, out: 0.6 }], tile),
  ]
}

function cityRoad(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { ring: r, base, grade } = p
  const [g, f] = [0.95, 3.75],
    doors = [5.3, 17.3, 24.6]
  wall(k, r[0], r[1], base, top, brick, [
    ...doors.map((x) => hole(x, grade(x))),
    // North part, one step lower.
    ...[1.6, 3.4, 7.4, 9.4, 11.6].map((x) => at(x, grade(x) + g)),
    ...[1.6, 3.4, 5.3, 7.4].map((x) => at(x, 3.4)),
    ...loggia(8.7, 3, 1.4, 3.95, 5.35),
    // The part next to the corner.
    ...[14.7, 19.3, 21.6, 27.4, 29.4, 31.4].map((x) => at(x, grade(x) + g)),
    ...[14.7, 17.3, 19.3].map((x) => at(x, f)),
    ...loggia(21.4, 6, 1.62, 4.75, 6.25),
  ])
  side(k, r[0], r[1], (w) => {
    for (const x of doors) doorway(k, x, grade(x))
    k.box((21.4 + 21.4 + 6 * 1.62 - 0.42) / 2, 4.7, 0.05, 6 * 1.62 - 0.1, 0.1, 0.2, sill)
    // Corner pier and pipes.
    pier(k, w - 0.7, w, base, eave - 0.1, 0.12, 0, brick)
    for (const x of [0.35, step + 0.25, w - 0.85]) pipe(k, x, base, x < step ? lower - 0.2 : eave - 0.2, 0.1, black)
  })
}

function paradiseStreet(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { ring: r, base, grade, w } = p
  const y = grade(w),
    g = y + 0.95,
    doors = [9.2, 16.2, 25.2]
  wall(k, r[1], r[2], base, top, brick, [
    ...doors.map((x) => hole(x, y)),
    ...[2.5, 6.4, 7.6, 11.4, 13.4, 18.4, 22.4, 27.6].map((x) => at(x, g)),
    ...[6.4, 9.2, 11.4].map((x) => at(x, 3.75)),
    ...loggia(13.2, 4, 1.62, 4.75, 6.25),
    ...[22.4, 25.2, 27.6].map((x) => at(x, 3.3)),
  ])
  side(k, r[1], r[2], (q) => {
    for (const x of doors) doorway(k, x, y)
    k.box(16.3, 4.7, 0.05, 6.3, 0.1, 0.2, sill)
    for (const x of [5.2, bend, q - 0.35]) pipe(k, x, base, (x < bend - 1 ? eave : far) - 0.2, 0.1, black)
  })
  // White bay window with a low transom of small panes at the top.
  const along = (d: number): Vec2 => {
    const t = d / Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])
    return [r[1][0] + (r[2][0] - r[1][0]) * t, r[1][1] + (r[2][1] - r[1][1]) * t]
  }
  oriel(k, [along(1.1), along(3.9)], 0.75, [3.55, 3.95, 5.25, 5.75], [4], white, { glass, tray: white, trayHigh: 0.42, cap: 'metal:#4a4d50', bar: 0.085 })
}

const model: BuildingDetail = {
  id: 'w171152270',
  name: 'Paradise Court',
  view: [936, -210.5, 942.1, -215.4, 4.6],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 2.5,
  mass(k, site) {
    if (site.points.length !== 6) return false
    // The footways of both streets reach the walls.
    apron(
      k,
      'flags:#c3bdb0',
      [[954.7, -246.1], [941.9, -215.3], [939.7, -216.2], [952.5, -247]],
      [[941.9, -215.3], [969.8, -203.6], [968.9, -201.4], [939.7, -213.6], [939.7, -216.2]]
    )
    plot(k, site, 4, (p) => {
      const { ring: r, base } = p,
        all = roofs(r),
        top = cover(all)
      for (const q of all) q.paint(k, black, boards, 0.2)
      // Gables where the roof steps down along either street.
      wall(k, [33.46, bend - 0.02], [23.87, bend - 0.02], far - 0.3, (q) => all[1].height([q[0], bend - 0.1]) ?? far, brick)
      wall(k, [step + 0.02, 10.1], [step + 0.02, 0], lower - 0.3, (q) => all[0].height([step + 0.1, q[1]]) ?? lower, brick)
      cityRoad(k, p, top)
      paradiseStreet(k, p, top)
      const door = light({ paint: white, deep: 0.08, jamb: brick, glass: 'enamel:#d9dbd6' })
      otherWalls(k, p, [0, 1], top, brick, undefined, {
        2: [at(3, 3.3), at(6.6, 3.3), at(3, 0.9)],
        3: [...row(2.4, 3.6, 5, 1.2, 0.95, 1.25, light({ cols: 2, paint: white, jamb: brick })), ...row(2.4, 3.6, 5, 1.2, 3.55, 1.2, light({ cols: 2, paint: white, jamb: brick }))],
        4: [
          ...row(2, 3.6, 6, 1.2, 3.3, 1.15, light({ cols: 2, paint: white, jamb: brick })),
          ...row(3.8, 7.2, 3, 0.95, base + 0.35, 2.05, door),
          ...row(5.6, 7.2, 3, 1.2, 0.95, 1.25, light({ cols: 2, paint: white, jamb: brick })),
        ],
        5: [at(3, 3.3), at(6.6, 3.3)],
      })
    })
    return true
  },
}
export default model
