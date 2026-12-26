import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { lawGrounds } from '../regional/lawGrounds'
import { lawColumn, lawDrum, lawOrigin, lawTurn } from '../regional/lawPlan'
import { louvre, pane, quad, type Point } from '../regional/sidgwickFronts'
import type { BuildingDetail } from './types'

// Faculty of Law, the David Williams Building, by Foster and Partners, opened
// 1995. Half a barrel vault runs east to west. Its north slope is one lattice
// of glass triangles under the lip of a metal roof. A sheer glass wall cuts
// the west end, and the roof sails past it to a point on one white column.
// Views from the west and north-west:
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_University_Faculty_of_Law.jpg (15 September 2018)
// https://commons.wikimedia.org/wiki/File:Law_Faculty_University_of_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:Faculty_of_Law,_Cambridge.jpg (13 November 2004)
// https://cambridge2000.com/cambridge2000/html/0004/P4060555.html (6 April 2000)
// https://www.geograph.org.uk/photo/517781 (29 July 2007)
// North lattice, west wall and entrance close up, 2011 and 2017:
// https://manchesterhistory.net/architecture/1990/lawlibrary.html
// North slope and roof from above, 21 November 2006:
// https://www.cai.cam.ac.uk/alumni/stephen-hawking-building
// South front, 25 September 2005:
// https://www.e-architect.com/cambridge/institute-criminology-building
//
// The section is measured in the 2022 surface, stretched by a tenth to the
// mapped depth. No photograph of the east end was found, so that is an estimate.
const steel = 'metal:#c9cdca',
  white = 'enamel:#e9ebe6',
  roofing = 'metal:#b4babc',
  seam = 'metal:#949b9e',
  dark = 'metal:#3a4446',
  deck = 'matte:#7d878c',
  trim = 'enamel:#c3c8c8',
  kerb = 'matte:#bdb8ab',
  joint = 'matte:#6f6d65'
const glass = ['glass:#6d999a', 'glass:#74a0a0', 'glass:#679395'],
  inner = 'glass:#8fb3b0',
  post = 'glass:#a6c5bf'
// Smooth panels cast to look like stone, in three close shades.
const stones = ['matte:#c6c1b4', 'matte:#c1bbae', 'matte:#cbc6ba'],
  milky = ['enamel:#b9cec4', 'enamel:#bfd3c9', 'enamel:#b3c9bf']

/** Lines of the glass: metres south of the north edge, then height. The rows
 * are equal along the curve, so they close up towards the crown. */
const rows: Vec2[] = [
  [0, 0.3],
  [0.11, 2.4],
  [0.38, 4.5],
  [0.78, 6.6],
  [1.35, 8.6],
  [2.3, 10.45],
  [3.6, 12.1],
  [5.3, 13.6],
  [7.25, 14.95],
  [9.4, 16.1],
  [11.7, 17.1],
  [14.1, 17.85],
  [16.55, 18.35],
  [19, 18.5],
  [21.5, 18.4],
  [23.9, 18.05],
  [26.3, 17.45],
]
/** Rails on the upright walls stand level with the rows up to the crown. */
const rails = rows.slice(0, 13).map((p) => p[1])
/** Metal roof, from its lip over the lattice to the south eave. */
const roof: Vec2[] = [
  [6.9, 16.05],
  [9.4, 17],
  [11.7, 17.75],
  [14.1, 18.4],
  [16.55, 18.85],
  [19, 19],
  [21.5, 18.9],
  [23.9, 18.5],
  [26.3, 17.9],
  [28.6, 17.15],
  [30.85, 16.35],
  [33.6, 15.35],
]
const lip = 9.4,
  thick = 0.32,
  eave = roof[roof.length - 1][0]
function level(line: Vec2[], v: number) {
  let i = 1
  while (i < line.length - 1 && line[i][0] < v) i++
  const [[a, y], [b, z]] = [line[i - 1], line[i]]
  return y + ((v - a) / (b - a)) * (z - y)
}
const top = (v: number) => level(roof, v),
  under = (v: number) => top(v) - thick

type Plan = {
  ring: Vec2[]
  west: (v: number) => number
  edge: (v: number, out: number) => number
  east: number
}
/** The mapped outline in metres east and south of its north-east corner. */
function planOf(b: Feature): Plan {
  const [c, s] = [Math.cos(lawTurn), Math.sin(lawTurn)]
  const ring = b.points.map(([x, z]): Vec2 => {
    const [p, q] = [x - lawOrigin[0], z - lawOrigin[1]]
    return [p * c - q * s, p * s + q * c]
  })
  // Points 8 to 14 hold the foot of the west wall. The roof follows its last
  // line past the corner to the point.
  const line = ring.slice(8, 15)
  const span = (v: number) => {
    let i = 1
    while (i < line.length - 1 && line[i][1] < v) i++
    return [line[i - 1], line[i]]
  }
  const west = (v: number) => {
    const [a, d] = span(v)
    return a[0] + ((v - a[1]) / (d[1] - a[1])) * (d[0] - a[0])
  }
  const edge = (v: number, out: number) => {
    const [a, d] = span(v)
    return west(v) - (out * length(a, d)) / (d[1] - a[1])
  }
  return { ring, west, edge, east: Math.max(ring[6][0], ring[7][0]) + 0.5 }
}

/** Paint a wall between two plan points, from its left end seen from outside. */
const along = (k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) =>
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))

type Spot = [number, number]
/** The part of a rectangle below the line from (0, l) to (w, r). */
function below(box: [number, number, number, number], w: number, l: number, r: number): Spot[] {
  const [x, y, X, Y] = box,
    over = ([p, q]: Spot) => q - l - ((r - l) * p) / w
  const ring: Spot[] = [
    [x, y],
    [X, y],
    [X, Y],
    [x, Y],
  ]
  return ring.flatMap((a, i) => {
    const b = ring[(i + 1) % 4],
      [da, db] = [over(a), over(b)]
    const cut: Spot = [a[0] + ((b[0] - a[0]) * da) / (da - db), a[1] + ((b[1] - a[1]) * da) / (da - db)]
    return da <= 1e-6 ? (db > 1e-6 && da < -1e-6 ? [a, cut] : [a]) : db < -1e-6 ? [cut] : []
  })
}
function sheet(k: Kit, ring: Spot[], z: number, tint: string) {
  for (let i = 2; i < ring.length; i++) {
    const at = (n: number): Point => [ring[n][0], ring[n][1], z]
    k.tri(at(0), at(i - 1), at(i), tint)
  }
}
/** Where a level line runs under a sloping head, from left to right. */
function reach(y: number, w: number, l: number, r: number): Spot | undefined {
  if (y >= Math.max(l, r) - 0.1) return
  const x = l === r ? 0 : ((y - l) / (r - l)) * w
  return y <= Math.min(l, r) ? [0, w] : l < r ? [x, w] : [0, x]
}

type Pane = (x: number, y: number) => string
/** One panel of an upright glass wall under a sloping head. Panes are cut at
 * the given lines, so whatever shows through the glass never flickers. */
function panel(k: Kit, w: number, l: number, r: number, tint: Pane, cuts: { x?: number[]; y?: number[] } = {}) {
  const lines = (from: number, to: number, list: number[]) =>
    [from, ...list.filter((n) => n > from + 0.02 && n < to - 0.02), to].sort((a, b) => a - b)
  const xs = lines(0, w, cuts.x ?? []),
    ys = lines(rails[0], Math.max(l, r), [...rails, ...(cuts.y ?? [])])
  for (let i = 1; i < xs.length; i++)
    for (let j = 1; j < ys.length; j++) {
      const box: [number, number, number, number] = [xs[i - 1], ys[j - 1], xs[i], ys[j]]
      const ring = below(box, w, l, r)
      if (ring.length > 2) sheet(k, ring, 0, tint((xs[i - 1] + xs[i]) / 2, (ys[j - 1] + ys[j]) / 2))
    }
  for (const y of rails) {
    const run = reach(y, w, l, r)
    if (run) k.box((run[0] + run[1]) / 2, y, 0.035, run[1] - run[0], 0.075, 0.07, 'enamel:#dde1de')
  }
}
function upright(k: Kit, x: number, h: number) {
  // The lattice comes down to the kerb at the north end of each end wall.
  if (h > rails[0] + 0.1) k.box(x, (rails[0] + h) / 2, 0.02, 0.055, h - rails[0], 0.05, dark)
}

/** Pale kerb under the glass, down past the ground. */
const plinth = (k: Kit, w: number, h = 0.3) => {
  k.box(w / 2, (h - 0.35) / 2, 0.02, w + 0.1, h + 0.35, 0.18, kerb)
  k.box(w / 2, h - 0.01, 0.05, w + 0.1, 0.05, 0.16, steel)
}

// Floors, posts, stairs and a pale stone wall show faintly behind the glass.
// They are panes of a lighter tint, placed from the views of 2004 and 2017.
const floors: Vec2[] = [
  [3.95, 4.4],
  [7.35, 7.8],
  [10.45, 10.9],
]
const flights: [number, number, number, number][] = [
  [8.6, 0.5, 14.6, 4],
  [15.2, 4.3, 21.2, 7.4],
  [21.8, 7.7, 27.8, 10.5],
]

function westWall(k: Kit, p: Plan) {
  const ends = [...rows, [p.ring[14][1], level(rows, p.ring[14][1])] as Vec2]
  const total = ends.reduce((sum, e, i) => (i ? sum + length(spot(i - 1), spot(i)) : 0), 0)
  function spot(i: number): Vec2 {
    return [p.west(ends[i][0]), ends[i][0]]
  }
  let s = 0
  for (let i = 1; i < ends.length; i++) {
    const from = s,
      [l, r] = [ends[i - 1][1], ends[i][1]]
    along(k, spot(i - 1), spot(i), (w) => {
      const column = i % 3 === 2 && i > 3 ? [0.3, 0.66] : []
      // The stone wall of the entrance recess carries on indoors.
      const core = [total - 7.9 - from, total - 4 - from]
      panel(
        k,
        w,
        l,
        r,
        (x, y) => {
          if (column.length && x > column[0] && x < column[1]) return post
          if (x > core[0] && x < core[1] && y < 10.45) return 'glass:#9dbbad'
          if (from + x < 28.4 && floors.some(([a, b]) => y > a && y < b)) return inner
          return glass[(i * 5 + Math.floor(y / 2.1)) % 3]
        },
        { x: [...column, ...core], y: [...floors.flat(), 10.45] }
      )
      for (const [a, y, b, Y] of flights) {
        const [c, d] = [Math.max(0, a - from), Math.min(w, b - from)]
        if (d - c < 0.05) continue
        const at = (x: number) => y + ((from + x - a) / (b - a)) * (Y - y)
        sheet(
          k,
          [
            [c, at(c)],
            [d, at(d)],
            [d, at(d) + 0.32],
            [c, at(c) + 0.32],
          ],
          0.012,
          inner
        )
      }
      upright(k, 0, l)
      if (i === ends.length - 1) k.box(w - 0.03, (0.3 + r) / 2, 0.02, 0.12, r - 0.3, 0.12, steel)
    })
    s += length(spot(i - 1), spot(i))
  }
  for (let i = 8; i < 14; i++) along(k, p.ring[i], p.ring[i + 1], (w) => plinth(k, w))
}

// The lattice: every row is flat, with its joints half a triangle further on
// than in the row below. White tubes stand close behind the dark glazing bars.
const base = 3.95
function lattice(k: Kit, p: Plan) {
  const east = p.east - 0.42
  const at = (u: number, i: number, t = 0, lift = 0): Point => {
    const [a, b] = [rows[i], rows[i + 1]],
      [dv, dy] = [b[0] - a[0], b[1] - a[1]],
      d = Math.hypot(dv, dy)
    return [u, a[1] + dy * t + (lift * dv) / d, a[0] + dv * t - (lift * dy) / d]
  }
  const west = (i: number) => p.west(rows[i][0])
  for (let i = 0; i < 9; i++) {
    const [a, b] = [west(i), west(i + 1)],
      side = (t: number) => a + (b - a) * t
    const band = (t: number, T: number, lift: number, tint: string) =>
      quad(
        k,
        at(east, i, t, lift),
        at(side(t), i, t, lift),
        at(side(T), i, T, lift),
        at(east, i, T, lift),
        tint
      )
    band(0, 1, 0, glass[i % 3])
    const [low, high] = [rows[i][1], rows[i + 1][1]]
    for (const [y, Y] of floors) {
      const [t, T] = [y, Y].map((n) => Math.min(1, Math.max(0, (n - low) / (high - low))))
      if (T - t > 0.02) band(t, T, 0.006, inner)
    }
    band(0.05, 0.105, 0.012, post)
    k.rod(...at(east, i, 0, 0.02), ...at(a, i, 0, 0.02), i ? 0.055 : 0.07, dark, 4)
    const shift = (i % 2) / 2
    const n = Math.ceil((east - Math.min(a, b)) / base) + 2
    for (let j = -1; j < n; j++)
      for (const dir of [-1, 1]) {
        const start = east - 1.1 - (j + shift) * base
        const line = (t: number, move: number) => start + (dir * base * t) / 2 + move
        // Trim each bar at both ends of its row.
        const trim = (move: number, near: number): Spot | undefined => {
          let [t, T] = [near, 1 - near]
          const clip = (f: (n: number) => number) => {
            const [y, z] = [f(0), f(1)]
            if (y < 0 && z < 0) t = 2
            else if (y < 0) t = Math.max(t, y / (y - z))
            else if (z < 0) T = Math.min(T, y / (y - z))
          }
          clip((n) => east - line(n, move))
          clip((n) => line(n, move) - side(n))
          return T - t > 0.05 ? [t, T] : undefined
        }
        const bar = trim(0, 0),
          tube = trim(dir * -0.21, 0.07)
        if (bar)
          k.rod(
            ...at(line(bar[0], 0), i, bar[0], 0.02),
            ...at(line(bar[1], 0), i, bar[1], 0.02),
            0.055,
            dark,
            4
          )
        if (tube) {
          const [t, T] = tube,
            m = dir * -0.21
          quad(
            k,
            at(line(t, m + 0.09), i, t, 0.014),
            at(line(t, m - 0.09), i, t, 0.014),
            at(line(T, m - 0.09), i, T, 0.014),
            at(line(T, m + 0.09), i, T, 0.014),
            post
          )
        }
      }
  }
  along(k, p.ring[7], p.ring[8], (w) => plinth(k, w))
}

/** The white tube on both cut edges of the lattice, up to the roof lip. */
function verges(k: Kit, p: Plan) {
  for (let i = 0; i < 9; i++)
    for (const u of [(v: number) => p.edge(v, 0.06), () => p.east - 0.4]) {
      const [[a, y], [b, Y]] = [rows[i], rows[i + 1]]
      k.rod(u(a), y + 0.06, a - 0.04, u(b), Y + 0.06, b - 0.04, 0.12, 'metal:#d3d7d5', 6)
    }
}

function metalRoof(k: Kit, p: Plan) {
  const out = 0.32,
    west = (v: number) => p.edge(v, out)
  let arc = 0
  for (let i = 1; i < roof.length; i++) {
    const [[a, y], [b, Y]] = [roof[i - 1], roof[i]],
      d = Math.hypot(b - a, Y - y)
    const [la, lb] = [west(a), west(b)]
    quad(k, [p.east, Y, b], [p.east, y, a], [la, y, a], [lb, Y, b], roofing, [
      [arc + d, p.east],
      [arc, p.east],
      [arc, la],
      [arc + d, lb],
    ])
    // Standing seams follow the curve, 0.75 m apart in the view from above.
    for (let u = p.east - 0.75; u > Math.min(la, lb); u -= 0.75) {
      const cut = (t: number) => la + (lb - la) * t
      let [t, T] = [0, 1]
      if (u < cut(0) && u < cut(1)) continue
      if (u < cut(0)) t = (u - la) / (lb - la)
      else if (u < cut(1)) T = (u - la) / (lb - la)
      const at = (n: number, s: number): Point => [u + s, y + (Y - y) * n + 0.022, a + (b - a) * n]
      quad(k, at(T, 0.03), at(t, 0.03), at(t, -0.03), at(T, -0.03), seam)
    }
    arc += d
    // Cut edges over the west wall and the east end.
    if (a < lip) continue
    quad(k, [la, y - thick, a], [lb, Y - thick, b], [lb, Y, b], [la, y, a], trim)
    quad(k, [p.east, Y - thick, b], [p.east, y - thick, a], [p.east, y, a], [p.east, Y, b], trim)
    // The soffit between that edge and the wall, and the wall head above the glass.
    const soffit = (l: number, L: number, r: number, R: number) =>
      quad(k, [l, y - thick, a], [r, y - thick, a], [R, Y - thick, b], [L, Y - thick, b], deck)
    soffit(la, lb, p.west(a) + 0.1, p.west(b) + 0.1)
    soffit(p.east - 0.6, p.east - 0.6, p.east, p.east)
    if (b > 28) continue
    quad(
      k,
      [p.west(a), level(rows, a), a],
      [p.west(b), level(rows, b), b],
      [p.west(b), Y - thick, b],
      [p.west(a), y - thick, a],
      deck
    )
  }
  // The thin lip stands clear of the lattice, open below with a dark back.
  const [[a, y], [b, Y]] = roof
  const l = west(a),
    L = west(b),
    foot = rows[9][1]
  quad(k, [l, y - 0.13, a], [p.east, y - 0.13, a], [p.east, Y - 0.4, b], [L, Y - 0.4, b], deck)
  quad(k, [p.east, y - 0.13, a], [l, y - 0.13, a], [l, y, a], [p.east, y, a], 'enamel:#d4d8d6')
  quad(k, [p.east, foot, b], [L, foot, b], [L, Y - 0.4, b], [p.east, Y - 0.4, b], 'matte:#2f3638')
  for (const [u, U] of [
    [l, L],
    [p.east, p.east],
  ]) {
    quad(k, [u, y - 0.13, a], [U, Y - 0.4, b], [U, Y, b], [u, y, a], trim)
    quad(k, [u, y - 0.13, a], [U, foot, b], [U, foot, b], [U, Y - 0.4, b], deck)
  }
  for (let u = p.east - 1.2; u > L + 0.6; u -= base / 2) k.box(u, foot + 0.26, b - 0.09, 0.5, 0.07, 0.07, white)
}

// South side below the roof. The courses of the stone and the rows of the
// glass share one module, counted from the pavement in the view of 2018.
const course = 0.965,
  line = (n: number) => 1 + n * course
const stoneTop = 11.95,
  slats = 12.4

function stoneWall(k: Kit, w: number, high: number, panels: number[]) {
  const lines = [-0.3, ...Array.from({ length: 15 }, (_, i) => line(i)).filter((y) => y < high - 0.1), high]
  const xs = [0, ...panels, w]
  for (let i = 1; i < lines.length; i++) {
    for (let j = 1; j < xs.length; j++)
      pane(
        k,
        xs[j - 1],
        lines[i - 1],
        0,
        xs[j] - xs[j - 1],
        lines[i] - lines[i - 1],
        stones[(i * 7 + j * 4) % 3]
      )
    if (i > 1) pane(k, 0, lines[i - 1] - 0.012, 0.006, w, 0.024, joint)
  }
  for (const x of panels) pane(k, x - 0.006, -0.3, 0.005, 0.012, high + 0.3, 'matte:#8f8b80')
}

function southWall(k: Kit, w: number) {
  const step = (w - 1.4) / 8,
    panels = Array.from({ length: 8 }, (_, i) => 1.4 + i * step)
  stoneWall(k, w, stoneTop, panels)
  // Two flush pairs of doors with only their joints and handles to show.
  for (const [x, d] of [
    [7.6, 1.8],
    [20.4, 1.5],
  ]) {
    const h = line(2)
    for (const u of [x, x + d / 2, x + d]) pane(k, u - 0.008, 0, 0.009, 0.016, h, joint)
    pane(k, x, h - 0.01, 0.009, d, 0.02, joint)
    for (const s of [-1, 1]) k.box(x + d / 2 + s * 0.09, 1.02, 0.03, 0.03, 0.2, 0.05, steel)
  }
  k.box(w / 2, (stoneTop + slats) / 2, -0.02, w, slats - stoneTop, 0.1, 'metal:#aeb4b5')
  // Horizontal slats screen the plant above, under the shade of the roof.
  louvre(k, 0, slats, -0.06, w, 2.8, 0.14, 'enamel:#e9ebe6', 'matte:#a4aaa8')
  for (let x = 1.4; x < w; x += step / 2) k.box(x, slats + 1.4, 0, 0.03, 2.8, 0.03, 'metal:#a7adac')
  pane(k, 0, slats + 2.8, -0.1, w, under(30.6) - slats - 2.75, 'matte:#363d40')
}

/** Obscured glass in level rows. Clear strips run between posts under a rail. */
function milkyWall(k: Kit, w: number, l: number, r: number, bays: number, strips: number[]) {
  const step = w / bays
  const lines = [
    0.35,
    ...Array.from({ length: 15 }, (_, i) => line(i)).filter((y) => y < Math.min(l, r) - 0.15),
  ]
  lines.push(Math.max(l, r))
  for (let i = 1; i < lines.length; i++) {
    const [y, Y] = [lines[i - 1], lines[i]],
      strip = strips.some((n) => Math.abs(line(n) - y) < 0.01)
    if (!strip)
      for (let j = 0; j < bays; j++)
        sheet(k, below([j * step, y, (j + 1) * step, Y], w, l, r), 0, milky[(i * 5 + j * 7) % 3])
    else {
      const h = Y - y
      for (let j = 0; j < bays; j++) {
        // Now and then a pale blind is down behind the clear pane.
        const blind = (j * 5 + i * 3) % 11 < 3
        pane(k, j * step, y, -0.07, step, h, blind ? 'glass:#93a19e' : 'glass:#46595a')
      }
      for (const [v, d] of [
        [y, 0.05],
        [Y, 0.07],
      ])
        k.box(w / 2, v, -0.01, w, d, 0.16, steel)
      for (let j = 0; j <= bays; j++) {
        const x = Math.min(w - 0.06, Math.max(0.06, j * step))
        k.box(x, y + h / 2 - 0.06, 0.02, 0.1, h + 0.12, 0.16, white)
        k.box(x, Y - 0.04, 0.17, 0.05, 0.06, 0.24, white)
      }
      k.rod(-0.05, Y - 0.03, 0.29, w + 0.05, Y - 0.03, 0.29, 0.055, white, 8)
    }
    if (i > 1 && !strip) pane(k, 0, y - 0.016, 0.008, w, 0.032, 'metal:#a3ada8')
  }
  for (let j = 1; j < bays; j++)
    k.box(j * step, (0.35 + Math.min(l, r)) / 2, 0.004, 0.03, Math.min(l, r) - 0.35, 0.03, 'metal:#a9b0ae')
  for (const [x, h] of [
    [0.04, l],
    [w - 0.04, r],
  ])
    k.box(x, (0.35 + h) / 2, 0.01, 0.1, h - 0.35, 0.1, white)
  plinth(k, w, 0.35)
}

/** Steel drum of the revolving door. Two curved leaves meet in front. */
function revolvingDoor(k: Kit, x: number, z: number) {
  const r = lawDrum.r
  k.at(x, 0, z, 0, () => {
    k.cyl(0, 0.03, 0, r + 0.02, r + 0.02, 0.2, 'metal:#8d9393', 32)
    k.cyl(0, 1.08, 0, r - 0.05, r - 0.05, 1.98, 'glass:#33464a', 32)
    k.cyl(0, 2.32, 0, r + 0.03, r + 0.03, 0.54, 'metal:#cdd1d1', 40)
    k.cyl(0, 2.6, 0, r - 0.02, r + 0.03, 0.04, 'metal:#9ea4a5', 40)
    const round = (a: number, y: number, w: number, h: number, d: number, tint: string, out = 0) =>
      k.box(Math.sin(a) * (r - 0.04 + out), y, Math.cos(a) * (r - 0.04 + out), w, h, d, tint, 0, a)
    for (const a of [-1.62, -0.82, -0.05, 0.05, 0.82, 1.62]) round(a, 1.08, 0.07, 1.96, 0.05, steel)
    for (const a of [-0.17, 0.17]) round(a, 1.32, 0.17, 0.17, 0.012, 'enamel:#f1f2ee', 0.015)
    for (const y of [0.85, 1.5])
      for (let i = 0; i < 12; i++) {
        const a = -0.72 + (i * 1.44) / 11
        if (Math.abs(a) > 0.12) round(a, y, 0.035, 0.035, 0.008, 'enamel:#d9dedb', 0.012)
      }
    for (const a of [-0.4, 0.4]) round(a, 2.36, 0.1, 0.07, 0.05, 'matte:#26292a', 0.08)
  })
}

// The entrance sits in the recess below the point of the roof. Clear glass
// looks into the tall foyer, with the lattice on its far side.
function entrance(k: Kit, p: Plan) {
  const [corner, back] = [p.ring[14], p.ring[0]]
  foyer(k, p)
  along(k, corner, back, (w) => {
    const h = under(27.9) + 0.04,
      bars = [1.5, 2.95]
    const xs = [0, ...bars, w]
    for (let i = 1; i < xs.length; i++)
      pane(
        k,
        xs[i - 1],
        i === 2 ? 2.62 : 0.3,
        0,
        xs[i] - xs[i - 1],
        h - (i === 2 ? 2.62 : 0.3),
        'plateGlass:#8fb5ae'
      )
    for (const y of rails.slice(1)) if (y < h - 0.2) k.box(w / 2, y, 0.035, w, 0.075, 0.07, steel)
    for (const x of bars) k.box(x, (h + 0.1) / 2, 0.01, 0.07, h - 0.1, 0.1, 'metal:#7d8687')
    k.box(0.05, (h + 0.3) / 2, 0, 0.12, h - 0.3, 0.12, steel)
    k.box(w - 0.04, (h + 0.3) / 2, 0, 0.07, h - 0.3, 0.1, dark)
    for (const [a, b] of [
      [0, 1.5],
      [3.45, w],
    ])
      k.box((a + b) / 2, 0, 0.02, b - a, 0.66, 0.18, kerb)
    revolvingDoor(k, lawDrum.along, lawDrum.out)
    // Lettering of 2018 on the corner pane.
    const style = {
      font: 'Arial,Helvetica,sans-serif',
      weight: 700,
      height: 0.74,
      border: false,
      pixelsPerMetre: 900,
    }
    for (const [i, [text, wide]] of (
      [
        ['The David Williams Building', 0.76],
        ['Faculty of Law', 0.39],
        ['Squire Law Library', 0.51],
      ] as const
    ).entries())
      k.sign(0.5 + wide / 2, 2.12 - i * 0.12, 0.012, wide, 0.075, text, 'transparent', '#f3f5f2', 0, style)
  })
  // The west end of the stone wall, bare up to the shadow below the roof.
  along(k, back, p.ring[1], (w) => {
    const high = 14.9
    stoneWall(k, w, high, [w / 2])
    sheet(
      k,
      [
        [0, high],
        [w, high],
        [w, under(p.ring[1][1])],
        [0, under(back[1])],
      ],
      0,
      'matte:#3c4446'
    )
  })
}

function foyer(k: Kit, p: Plan) {
  const [near, far, east] = [27.75, 17.2, -58.6],
    h = 16.6,
    // Keep everything behind the slanting west wall.
    west = (v: number) => p.west(v) + 0.35
  const wall = (a: Vec2, b: Vec2, y: number, Y: number, tint: string) =>
    quad(k, [a[0], y, a[1]], [b[0], y, b[1]], [b[0], Y, b[1]], [a[0], Y, a[1]], tint)
  const floor = (y: number, a: number, b: number, tint: string) =>
    quad(k, [west(b), y, b], [east, y, b], [east, y, a], [west(a), y, a], tint)
  floor(0.1, far, near, 'matte:#9aa099')
  wall([west(far), far], [east, far], 0, h, 'glass:#93b4b2')
  wall([east, far], [east, near], 0, h, 'matte:#aab5af')
  // The stone wall of the recess carries on indoors, in the same courses.
  const inside: [Vec2, Vec2] = [
    [-67.72, 23.4],
    [-67.72, near],
  ]
  wall(...inside, 0, 17.1, 'matte:#b9bdb0')
  along(k, inside[1], inside[0], (w) => {
    for (let i = 0; line(i) < h; i++) k.box(w / 2, line(i), 0, w, 0.024, 0.02, joint)
  })
  for (const y of [4.1, 7.5, 10.6]) {
    floor(y, far, far + 2.8, 'matte:#aeb8b1')
    wall([west(far + 2.8), far + 2.8], [east, far + 2.8], y, y + 0.45, 'matte:#cfd7d0')
    for (const drop of [0.55, 1])
      k.rod(west(far + 2.8), y + drop, far + 2.8, east, y + drop, far + 2.8, 0.025, white, 6)
  }
  // Two white posts, a flight of stairs and the lattice in the far light.
  for (const [u, v] of [
    [-69.1, 26.2],
    [-65.2, 20.6],
  ])
    k.cyl(Math.max(u, west(v) + 0.3), 8.65, v, 0.2, 0.2, 17.3, white, 12)
  for (let i = 0; i < 13; i++) k.box(-65.9 + i * 0.3, 0.4 + i * 0.3, 22.4, 0.34, 0.07, 1.3, 'matte:#d5dad4')
  for (const z of [21.7, 23.1]) k.rod(-66.1, 0.15, z, -62, 4.2, z, 0.08, white, 6)
  for (let u = west(far) + 0.4; u < east - 2; u += 2.6)
    for (const s of [-1, 1])
      for (let y = 0.2; y < 15; y += 4.8)
        k.rod(u + 1.3 - s * 1.3, y, far + 0.06, u + 1.3 + s * 1.3, y + 4.8, far + 0.06, 0.05, white, 4)
}

// The south eave: a deep gutter, slatted panels between two white tubes, and
// brackets reaching out from the wall head to the outer tube.
function canopy(k: Kit, p: Plan) {
  const [from, to] = [p.edge(eave, 0.32), p.east],
    stop = p.ring[2][0]
  k.box((from + to) / 2, top(eave) - 0.18, eave - 0.02, to - from, 0.36, 0.3, 'enamel:#a9afb0')
  k.box((from + to) / 2, top(eave) - 0.02, eave + 0.12, to - from, 0.06, 0.12, 'enamel:#d4d8d6')
  const ceiling = (a: number, b: number, l: [number, number], r: number) =>
    quad(k, [l[0], under(a), a], [r, under(a), a], [r, under(b), b], [l[1], under(b), b], deck)
  // Dark deck over the open point, then over the whole south side.
  for (const [a, b] of [
    [27.7, 28.6],
    [28.6, 30.85],
  ])
    ceiling(a, b, [p.edge(a, 0.3), p.edge(b, 0.3)], -66)
  ceiling(30.4, 30.85, [p.edge(30.4, 0.3), p.edge(30.85, 0.3)], to)
  ceiling(30.85, eave, [p.edge(30.85, 0.3), p.edge(eave, 0.3)], to)
  const gap = 0.1
  for (let v = 31.05; v < 33.3; v += 0.15) {
    if (Math.abs(v - 32.75) < 0.1) continue
    const [a, b] = [v, v + 0.095],
      y = (n: number) => under(n) - gap
    quad(
      k,
      [p.edge(a, -0.1), y(a), a],
      [stop, y(a), a],
      [stop, y(b), b],
      [p.edge(b, -0.1), y(b), b],
      'enamel:#eceee8'
    )
  }
  const tube = (v: number, r: number, drop: number) =>
    k.rod(p.edge(v, -0.05), under(v) - drop, v, stop + 0.05, under(v) - drop, v, r, white, 8)
  tube(32.75, 0.1, 0.2)
  tube(31, 0.075, 0.2)
  const bay = (stop - p.ring[1][0]) / 12
  for (let i = -1; i < 12; i++) {
    const u = p.ring[1][0] + (i + 0.5) * bay,
      out: Point = [u, under(32.75) - 0.2, 32.75]
    for (const s of [-1, 1]) {
      const n = u + (s * bay) / 2
      if (n < p.edge(31, -0.2)) continue
      k.rod(n, under(31) - 0.2, 31, ...out, 0.055, white, 6)
    }
    if (i < 0) continue
    // A strut below each pair carries the load back to the wall head.
    const root = u + (i % 2 ? 0.45 : -0.45) * bay
    k.rod(root, under(30.7) - 1.05, 30.68, ...out, 0.06, white, 6)
    k.rod(root, under(30.7) - 1.05, 30.68, root, under(31) - 0.2, 31, 0.045, white, 6)
    k.box(root, under(30.7) - 1.05, 30.66, 0.16, 0.34, 0.12, white)
  }
  prow(k, p)
}

/** White tubes brace the open point of the roof above the entrance. */
function prow(k: Kit, p: Plan) {
  const hung = (u: number, v: number, drop: number): Point => [u, under(v) - drop, v]
  const rim = (v: number) => hung(p.edge(v, -0.02), v, 0.16)
  const tubes: [Point, Point, number][] = []
  const link = (a: Point, b: Point, r = 0.075) => tubes.push([a, b, r])
  for (const [a, b] of [
    [28, 28.6],
    [28.6, 30.85],
    [30.85, 33.3],
  ])
    link(rim(a), rim(b), 0.13)
  const [A, B, C] = [hung(-71.2, 29.1, 1.75), hung(-71.5, 31.7, 1.35), hung(-68.4, 29.2, 1.8)]
  const deckAt = (u: number, v: number) => hung(u, v, 0.1)
  link(rim(28.05), A)
  link(rim(30.6), A)
  link(rim(30.6), B)
  link(rim(33.1), B)
  link(A, B)
  link(A, C)
  link(A, hung(-67.9, 28.05, 1.8))
  link(A, deckAt(-69.6, 28.1))
  link(A, deckAt(-70.3, 30.7))
  link(B, deckAt(-69.9, 30.7))
  link(B, deckAt(-70.4, 32.75))
  link(B, hung(-69.2, 30.7, 1.2))
  link(rim(30.6), deckAt(-68.4, 28.4), 0.09)
  link(rim(30.6), deckAt(-67.5, 32.7), 0.06)
  for (const [a, b, r] of tubes) k.rod(...a, ...b, r, white, 8)
  for (const [u, y, v] of [A, B]) k.ball(u, y, v, 0.13, 0.13, 0.13, white)
  // One slim column with a pointed head and a bare steel foot.
  const [u, v] = lawColumn,
    head = under(v) - 0.12
  k.cyl(u, 1.3, v, 0.2, 0.2, 3.1, 'metal:#a5a7a6', 20)
  k.cyl(u, (2.85 + head - 0.9) / 2, v, 0.195, 0.195, head - 0.9 - 2.85, white, 20)
  k.cyl(u, head - 0.6, v, 0.09, 0.195, 0.6, white, 20)
  k.cyl(u, head - 0.15, v, 0.07, 0.07, 0.36, 'metal:#5a6062', 10)
  k.cyl(u, 0.02, v, 0.26, 0.26, 0.06, 'metal:#8c9091', 20)
}

// No photograph shows the east end closely. It repeats the west wall with a
// stone core in the middle, an estimate. The 2006 view has its white verge.
function eastWall(k: Kit, p: Plan) {
  const [south, north] = [p.ring[6], p.ring[7]],
    core: Vec2 = [11.7, 19]
  const stops = [...rows.filter(([v]) => v < south[1] - 1), [south[1], under(south[1])] as Vec2].reverse()
  const spot = (v: number): Vec2 => [north[0] + ((south[0] - north[0]) * v) / south[1], v]
  for (let i = 1; i < stops.length; i++) {
    const [[a], [b]] = [stops[i - 1], stops[i]]
    const head = (v: number) => (v < lip + 0.01 ? level(rows, v) : under(v))
    along(k, spot(a), spot(b), (w) => {
      const stone = b >= core[0] - 0.01 && a <= core[1] + 0.01
      if (stone)
        for (let n = -1; n < 19; n++) {
          const box: [number, number, number, number] = [0, n < 0 ? -0.3 : line(n), w, line(n + 1)]
          const ring = below(box, w, head(a), head(b))
          if (ring.length > 2) sheet(k, ring, 0.02, stones[(n * 5 + i * 7 + 14) % 3])
          if (n >= 0 && line(n) < Math.min(head(a), head(b)))
            pane(k, 0, line(n) - 0.012, 0.026, w, 0.024, joint)
        }
      else {
        panel(
          k,
          w,
          head(a),
          head(b),
          (_, y) =>
            floors.some(([l, r]) => y > l && y < r) ? inner : glass[(i * 5 + Math.floor(y / 2.1)) % 3],
          {
            y: floors.flat(),
          }
        )
        upright(k, 0, head(a))
      }
      if (stone && Math.abs(b - 14.1) < 0.1) {
        k.box(w / 2, 1.06, 0.03, 1.9, 2.2, 0.05, 'metal:#8a9291')
        k.box(w / 2, 1.05, 0.06, 0.012, 2.1, 0.01, dark)
        for (const s of [-1, 1]) k.box(w / 2 + s * 0.1, 1.05, 0.08, 0.03, 0.3, 0.05, steel)
      }
    })
  }
  along(k, south, north, (w) => {
    const [a, b] = [south[1] - core[1], south[1] - core[0]]
    for (const [l, r] of [
      [0, a],
      [b, w],
    ])
      k.at(l, 0, 0, 0, () => plinth(k, r - l))
  })
}

function mass(k: Kit, b: Feature) {
  const p = planOf(b),
    r = p.ring
  k.at(lawOrigin[0], 0, lawOrigin[1], lawTurn, () => {
    lattice(k, p)
    westWall(k, p)
    verges(k, p)
    metalRoof(k, p)
    entrance(k, p)
    along(k, r[1], r[2], (w) => southWall(k, w))
    along(k, r[2], r[3], (w) => milkyWall(k, w, under(r[2][1]), under(r[3][1]), 1, []))
    along(k, r[3], r[4], (w) => milkyWall(k, w, under(r[3][1]), under(r[4][1]), 12, [0, 5, 9, 13]))
    along(k, r[4], r[5], (w) => milkyWall(k, w, under(r[4][1]), under(r[5][1]), 1, []))
    along(k, r[5], r[6], (w) => milkyWall(k, w, under(r[5][1]), under(r[6][1]), 2, []))
    canopy(k, p)
    eastWall(k, p)
  })
  lawGrounds(k)
  return true
}

const model: BuildingDetail = {
  id: 'w26378138',
  name: 'Faculty of Law',
  aliases: ['David Williams Building', 'Squire Law Library', 'Law Faculty'],
  view: [-590.4, 267.9, -572, 254, 8],
  wall: stones[0],
  roof: roofing,
  mass,
}
export default model
