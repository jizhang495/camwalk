import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import type { Foliage } from '../plants'
import { walkHeight } from '../walkHeight'
import { onEdge, room, slope, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import type { Item } from './sturtonYardParts'
import { corner, court, floor, turn, type Box } from './stMartinPlan'

// Brickwork, stained timber and joinery of St Martin's Church and its former
// vicarage, Paterson and Macaulay, 1960 to 1961. Both models draw in the frame
// of stMartinPlan.ts, so that the copper-edged roof runs on from one to the other.
//
// Seen on: four photographs by St Martin Cambridge in the case study of REACH
// Ely and Cambridge Judge Business School of 2019 (turret, court, main doors,
// road front in snow and the garden side),
// https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2019-ccsi-reachely-casestudy-st-martin-cambridge.pdf
// the court on 9 October 2005 at https://camchurch.druidic.org/churches/cammart.htm
// and the west gable in 1986 at https://capturingcambridge.org/coleridge/st-martin/
// West front, roof, garage and paving in overcast light, Verbcatcher, 26 November 2021
// https://commons.wikimedia.org/wiki/File:St_Martin%27s_Church_Cambridge.jpg (CC BY-SA 4.0).
export const brick = coat('gault:#ab825d:#b49d81:0.76'),
  redBrick = coat('brick:#9d6e59'),
  slates = coat('slate:#28231f'),
  hungTile = coat('plain:#453e3b'),
  felt = coat('felt:#5d5e5c')
export const stain = '#452a28',
  rust = '#7a3322',
  copper = '#719d90',
  black = '#26282a',
  white = '#eceeec',
  steel = '#b9bfc1'

/** Leaves in one colour, for plants which are mostly seen from some way off. */
export const leaves = (color: string): Foliage => ({
  core: 'foliage:' + dim(color, 0.9),
  tints: [0.95, 0.78, 1.1, 0.86].map((by) => dim(color, by)),
  light: 1.35,
})

/** Paint in the frame of the court, above its common floor. */
export function inCourt(k: Kit, site: Feature, paint: (s: Site) => void) {
  const street = k.scope === 'district'
  const [c, n] = [Math.cos(turn), Math.sin(turn)]
  const map = (u: number, v: number) => court(u, v)
  const local = ([x, z]: Vec2): Vec2 => {
    const [a, b] = [x - corner[0], z - corner[1]]
    return [a * c - b * n, a * n + b * c]
  }
  const s: Site = {
    site,
    ring: site.points.map((p) => local(p)),
    width: 0,
    map,
    local,
    grade: (u, v) => (street ? walkHeight(...map(u, v)) - floor : 0),
    foot: (p, q) => (street ? wallFooting(map(...p), map(...q), floor, -0.16) : -0.02),
  }
  k.at(corner[0], street ? floor - foundationLevel(site) : 0, corner[1], turn, () => paint(s))
}

/** Plants and hedges which find the ground themselves stand outside the lift of the common floor. */
export const planted = (k: Kit, { site }: Site, paint: () => void) =>
  k.at(0, foundationLevel(site) - floor, 0, 0, paint)

/** The four sides of a pier or a block, with a level top. */
export function block(k: Kit, { u, v, top }: Box, base: number, paint: Coat, lid = '#8f8878') {
  const [w, d] = [u[1] - u[0], v[1] - v[0]]
  const sides: [Vec2, Vec2, number][] = [
    [[u[0], v[1]], [u[1], v[1]], w],
    [[u[1], v[1]], [u[1], v[0]], d],
    [[u[1], v[0]], [u[0], v[0]], w],
    [[u[0], v[0]], [u[0], v[1]], d],
  ]
  for (const [p, q, wide] of sides) onEdge(k, p, q, () => panel(k, 0, wide, base, top, 0, paint, p[0] + p[1]))
  k.box((u[0] + u[1]) / 2, top - 0.02, (v[0] + v[1]) / 2, w - 0.01, 0.05, d - 0.01, lid)
}

/** Level piece of roof between two values of U and of V. */
export function flatRoof(k: Kit, s: Site, u: Vec2, v: Vec2, y: number, paint = felt) {
  slope(
    k,
    s,
    [
      [u[0], y, v[1]],
      [u[1], y, v[1]],
      [u[1], y, v[0]],
      [u[0], y, v[0]],
    ],
    paint,
    y
  )
}
/** Stained boards round a flat roof, with the turned-up copper edge. P to Q runs left to right from outside. */
export function edging(
  k: Kit,
  p: Vec2,
  q: Vec2,
  top: number,
  {
    high = 0.3,
    metal = copper,
    tint = stain,
    soffit = 0,
  }: { high?: number; metal?: string; tint?: string; soffit?: number } = {}
) {
  onEdge(k, p, q, (w) => {
    k.box(w / 2, top - high / 2, -0.03, w, high, 0.06, tint)
    k.box(w / 2, top - high * 0.52, 0.004, w, 0.022, 0.012, dim(tint, 0.55))
    k.box(w / 2, top + 0.012, -0.055, w + 0.02, 0.05, 0.15, metal)
    if (soffit) k.box(w / 2, top - high + 0.03, -soffit / 2 - 0.03, w, 0.03, soffit, dim(tint, 0.7))
  })
}

export type Light = {
  /** Share of the width. */
  wide: number
  glass?: string
  /** Bars as shares of the height. */
  bars?: number[]
  /** Opening light with a frame of its own, in this colour. */
  hinged?: string
}
/** Row of fixed and hinged lights at the back of an opening. */
export function glazing(
  k: Kit,
  o: Opening,
  lights: Light[],
  { frame = white, f = 0.055, z = -o.deep }: { frame?: string; f?: number; z?: number } = {}
) {
  const { x, w, low, top } = o,
    h = top - low,
    y = low + h / 2,
    all = lights.reduce((n, l) => n + l.wide, 0)
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - f / 2), y, z + 0.04, f, h, 0.08, frame)
    k.box(x, y + t * (h / 2 - f / 2), z + 0.04, w - 2 * f, f, 0.08, frame)
  }
  let from = x - w / 2 + f
  lights.forEach((l, i) => {
    const wide = ((w - 2 * f) * l.wide) / all,
      c = from + wide / 2
    sheet(k, from, from + wide, low + f, top - f, z + 0.01, l.glass ?? room(x * 3 + low + i))
    if (i) k.box(from, y, z + 0.038, 0.05, h - 2 * f, 0.07, frame)
    for (const b of l.bars ?? []) k.box(c, low + b * h, z + 0.034, wide, 0.045, 0.06, frame)
    if (l.hinged) {
      const e = 0.04,
        [hw, hh] = [wide / 2 - 0.012, h / 2 - f + 0.006]
      for (const t of [-1, 1]) {
        k.box(c + t * (hw - e / 2), y, z + 0.055, e, 2 * hh, 0.05, l.hinged)
        k.box(c, y + t * (hh - e / 2), z + 0.055, 2 * hw - 2 * e, e, 0.05, l.hinged)
      }
    }
    from += wide
  })
}
export const windowed = (
  from: number,
  to: number,
  low: number,
  top: number,
  lights: Light[],
  look: { frame?: string; f?: number; deep?: number; sill?: string } = {}
): Item => ({
  from,
  to,
  low,
  top,
  deep: look.deep ?? 0.09,
  paint: (k, o) => {
    glazing(k, o, lights, look)
    if (look.sill) k.box(o.x, o.low - 0.03, 0.02 - o.deep / 2, o.w + 0.08, 0.06, o.deep + 0.08, look.sill)
  },
})

/** Board along a steep edge, inside the line from A to B in the plane of the wall. */
export function barge(k: Kit, [x, y]: Vec2, [u, v]: Vec2, z: number, high: number, deep: number, tint: string) {
  const d = Math.hypot(u - x, v - y),
    // Down from the edge, towards the wall below.
    [nx, ny] = u > x ? [(v - y) / d, -(u - x) / d] : [(y - v) / d, (u - x) / d]
  k.box(
    (x + u) / 2 + (nx * high) / 2,
    (y + v) / 2 + (ny * high) / 2,
    z,
    d,
    high,
    deep,
    tint,
    0,
    0,
    Math.atan2(v - y, u - x)
  )
}

/**
 * Triangle of coloured glass in a grid of bars, with its base from -half to half
 * at Y = low. `rows` counts from the top. `colours` names the panes of each row
 * from the left, upright and hanging ones in turn.
 */
export function glassGable(
  k: Kit,
  { half, low, high, z, bar }: { half: number; low: number; high: number; z: number; bar: string },
  colours: string[][]
) {
  const n = colours.length
  const node = (j: number, i: number): Vec2 => [((2 * i - j) * half) / n, low + high * (1 - j / n)]
  const pane = (a: Vec2, b: Vec2, c: Vec2, tint: string) => k.tri([...a, z], [...b, z], [...c, z], tint)
  for (let j = 1; j <= n; j++)
    for (let i = 0; i < 2 * j - 1; i++) {
      const m = i >> 1,
        tint = colours[j - 1][i]
      if (i % 2) pane(node(j - 1, m), node(j, m + 1), node(j - 1, m + 1), tint)
      else pane(node(j, m), node(j, m + 1), node(j - 1, m), tint)
    }
  const rod = (a: Vec2, b: Vec2, wide: number) =>
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      z + 0.045,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + wide * 0.6,
      wide,
      0.09,
      bar,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  for (let i = 0; i <= n; i++) {
    const wide = i ? 0.065 : 0.1
    if (i < n) {
      rod(node(i, i), node(n, i), wide)
      rod(node(i, 0), node(n, n - i), wide)
    }
    if (i) rod(node(i, 0), node(i, i), i < n ? 0.065 : 0.1)
  }
}

/** Triangle or other flat face in an upright plane, with the scan in metres. */
export const upright = (k: Kit, ring: Vec2[], z: number, paint: Coat, shade = 1) =>
  face(
    k,
    ring.map(([x, y]): Point => [x, y, z]),
    shade === 1 ? paint : shaded(paint, shade),
    ring
  )
