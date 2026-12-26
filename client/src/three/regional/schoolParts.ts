import type { Vec2 } from '../../geo'
import { panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { paint } from './jesusLaneHouses'
import { both, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// Parts of the red brick schools of about 1900 to 1914: gables with tall windows,
// swept roofs, roof turrets and the ribbed stack.
export const joinery = '#ecebe4'
export type Line = [x: number, y: number][]

const heightOn = (line: Line, x: number) => {
  for (let i = 1; i < line.length; i++)
    if (x <= line[i][0] + 1e-6) {
      const [a, h] = line[i - 1],
        [b, H] = line[i]
      return h + ((H - h) * (x - a)) / (b - a || 1)
    }
  return line[line.length - 1][1]
}

/** Brick wall whose top follows a line of [x, height], with openings that may rise into its gables. */
export function gabled(k: Kit, base: number, line: Line, tint: string, holes: Opening[] = [], lining = paint) {
  const xs = [...line.map((p) => p[0]), ...holes.flatMap((o) => [o.x - o.w / 2, o.x + o.w / 2])].sort(
    (a, b) => a - b
  )
  const splash = base + 0.67,
    light = (y: number) => 0.64 + 0.36 * Math.min(1, (y - base) / 0.67)
  const quad = (l: number, r: number, low: number, h: number, H: number) => {
    if (Math.max(h, H) - low < 0.002) return
    sheet(k, [l, low, 0], [r, low, 0], [r, H, 0], [l, h, 0], tint, light(low), light(Math.min(h, H)))
  }
  const piece = (l: number, r: number, low: number, h: number, H: number) => {
    if (low < splash && Math.min(h, H) > splash) {
      quad(l, r, low, splash, splash)
      quad(l, r, splash, h, H)
    } else quad(l, r, low, h, H)
  }
  for (let i = 1; i < xs.length; i++) {
    const [l, r] = [xs[i - 1], xs[i]]
    if (r - l < 0.001) continue
    const m = (l + r) / 2
    let y = base
    for (const o of holes.filter((o) => Math.abs(o.x - m) < o.w / 2).sort((a, b) => a.sill - b.sill)) {
      piece(l, r, y, o.sill, o.sill)
      y = o.head
    }
    piece(l, r, y, heightOn(line, l), heightOn(line, r))
  }
  for (const { x, w, sill: a, head: b, depth } of holes) {
    const l = x - w / 2,
      r = x + w / 2,
      z = -depth
    sheet(k, [l, b, 0], [l, a, 0], [l, a, z], [l, b, z], lining, 1, 0.54)
    sheet(k, [r, a, 0], [r, b, 0], [r, b, z], [r, a, z], lining, 1, 0.54)
    sheet(k, [l, a, 0], [r, a, 0], [r, a, z], [l, a, z], lining, 1, 0.65)
    sheet(k, [r, b, 0], [l, b, 0], [l, b, z], [r, b, z], lining, 0.78, 0.4)
  }
}

/** Large white window: lights between stout mullions, panes across each light and rows between rails. */
export function schoolLight(
  k: Kit,
  o: Opening,
  { lights = 1, across = 2, rows = 4, rails = [], sill = 'stone:#c4b69f' }: Partial<LightStyle> = {}
) {
  const { x, w, sill: a, head: b, depth } = o,
    z = -depth,
    y = (a + b) / 2,
    h = b - a
  panel(k, x, y, z + 0.012, w, h, 'glass:#3b4a55', 1, 0.7)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.04), y, z + 0.05, 0.08, h, 0.1, joinery)
    k.box(x, y + s * (h / 2 - 0.045), z + 0.05, w - 0.1, 0.09, 0.1, joinery)
  }
  const pitch = w / lights
  for (let i = 0; i < lights; i++) {
    const c = x + (i + 0.5 - lights / 2) * pitch
    if (i) k.box(c - pitch / 2, y, z + 0.055, 0.1, h - 0.1, 0.11, joinery)
    for (let j = 1; j < across; j++)
      panel(k, c + (j / across - 0.5) * (pitch - 0.08), y, z + 0.034, 0.028, h - 0.1, joinery)
  }
  for (let j = 1; j < rows; j++) panel(k, x, a + (h * j) / rows, z + 0.033, w - 0.1, 0.028, joinery)
  for (const f of rails) k.box(x, a + h * f, z + 0.055, w - 0.1, 0.085, 0.1, joinery)
  k.box(x, a - 0.06, 0.05 - depth / 2, w + 0.16, 0.12, 0.16 + depth, sill)
}
type LightStyle = { lights: number; across: number; rows: number; rails: number[]; sill: string }

/** Hipped roof over any four corners, flatter near its boarded eaves. */
export function sweptHip(
  k: Kit,
  ring: [Vec2, Vec2, Vec2, Vec2],
  eaves: number,
  ridge: number,
  finish: string,
  { out = 0.72, bend = 0.62, top = 0.09, board = '#d9d5c9', gutter = 'enamel:#2b4a86' } = {}
) {
  const c: Vec2 = [0, 1].map((i) => ring.reduce((n, p) => n + p[i], 0) / 4) as Vec2
  const reach = Math.hypot(ring[0][0] - c[0], ring[0][1] - c[1])
  const at = (f: number, y: number) =>
    ring.map(([x, z]): Point => [c[0] + (x - c[0]) * f, y, c[1] + (z - c[1]) * f])
  const low = at(1 + (out * Math.SQRT2) / reach, eaves),
    mid = at(1 - 0.5 / reach, eaves + bend),
    high = at(top, ridge),
    under = at(1, eaves - 0.02)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    slope(k, finish, low[i], low[j], mid[j], mid[i])
    slope(k, finish, mid[i], mid[j], high[j], high[i])
    // Boarded soffit, seen from below, then the gutter.
    k.tri(low[i], under[j], low[j], board)
    k.tri(low[i], under[i], under[j], board)
    const [p, q] = [low[i], low[j]]
    k.rod(p[0], p[1] - 0.02, p[2], q[0], q[1] - 0.02, q[2], 0.06, gutter, 6)
    for (const [a, b] of [
      [low[i], mid[i]],
      [mid[i], high[i]],
    ])
      k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], 0.09, finish, 6)
  }
  k.tri(high[0], high[1], high[2], finish)
  k.tri(high[0], high[2], high[3], finish)
}

/** Ventilation turret: a lead skirt, open posts with a dark louvred core, a dome and a finial. */
export function turret(
  k: Kit,
  [x, z]: Vec2,
  w: number,
  [foot, skirt, post, dome, tip]: number[],
  blue = false
) {
  const lead = 'metal:#8d9398',
    white = '#dfe1df',
    r = w / 2
  k.box(x, (foot + skirt) / 2, z, w * 0.86, skirt - foot, w * 0.86, lead)
  k.box(x, foot + 0.05, z, w, 0.12, w, lead)
  k.box(x, skirt, z, w, 0.1, w, white)
  k.box(x, (skirt + post) / 2, z, w * 0.5, post - skirt, w * 0.5, blue ? '#5f7f9c' : '#6f7779')
  for (const s of both)
    for (const t of both) {
      k.box(x + s * r * 0.8, (skirt + post) / 2, z + t * r * 0.8, 0.12, post - skirt, 0.12, white)
      k.box(x + s * r * 0.8, (skirt + post) / 2, z + t * r * 0.02, 0.08, post - skirt, 0.08, white)
      k.box(x + s * r * 0.02, (skirt + post) / 2, z + t * r * 0.8, 0.08, post - skirt, 0.08, white)
    }
  k.box(x, post + 0.04, z, w * 1.02, 0.14, w * 1.02, white)
  k.box(x, post + 0.14, z, w * 1.12, 0.07, w * 1.12, lead)
  // A dome of three rings.
  const h = dome - post - 0.17
  let [a, y] = [w * 0.5, post + 0.17]
  for (const [f, t] of [
    [0.44, 0.35],
    [0.32, 0.7],
    [0.13, 0.94],
    [0.03, 1],
  ]) {
    const Y = post + 0.17 + h * t
    k.cyl(x, (y + Y) / 2, z, w * f, a, Y - y, lead, 12)
    ;[a, y] = [w * f, Y]
  }
  k.rod(x, dome - 0.05, z, x, tip, z, 0.022, 'metal:#5c6163', 6)
  k.ball(x, dome + 0.1, z, 0.06, 0.06, 0.06, lead)
}

/** Verge of a gable: a pale board under the tiles from one point to another. */
export function verge(k: Kit, a: Point, b: Point, tint = '#d5cbb9') {
  k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.055, tint, 4)
}

/** Stone band or dark plinth along a wall from a to b. */
export function band(k: Kit, a: Vec2, b: Vec2, y: number, high: number, proud: number, tint: string) {
  wall(k, a, b, (w) => k.box(0, y, proud / 2, w + 2 * proud, high, proud, tint))
}
