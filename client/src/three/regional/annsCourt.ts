import type { Vec2 } from '../../geo'
import { wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { both, hood, type Light, light, panel, pierced, pitch, type Point, quad, reveal } from './selwynStone'
import { frameOf } from './solidSpans'

// Masonry, joinery and roofs shared by the two ranges of Ann's Court, Selwyn
// College. Porphyrios Associates with CMC Architects, east range 2003 to 2005,
// south range 2007 to 2009. Levels and bays were scaled from these views:
// https://cambridge2000.com/cambridge2000/html/2005/P92617401.html (26 September 2005)
// https://cambridge2000.com/cambridge2000/html/2009/P72035128e.html (20 July 2009)
// https://commons.wikimedia.org/wiki/File:Ann%27s_Court,_Selwyn_College.jpg (9 April 2022)
// Roof lines and the garden side follow the 2022 surface and an aerial view in
// https://www.sel.cam.ac.uk/alumni/anns-court-north
export const orange = 'brick:#d2b6a5',
  russet = 'brick:#cfbcb2',
  dress = 'portland:#eee9df',
  tile = 'slate:#ffc6a8',
  zinc = 'metal:#7f8a92',
  seam = 'matte:#6a747b',
  gutter = 'matte:#5d6569',
  brown = 'matte:#6b4a3a',
  ripe = 'matte:#8b7a66',
  steel = 'enamel:#45463f',
  glass = 'glass:#3f4b52',
  pipe = 'metal:#252725',
  iron = 'enamel:#1f2322',
  oak = 'matte:#96714c',
  paving = 'flags:#b3a78f'
const curtains = ['matte:#a29d90', 'matte:#8e897c', 'matte:#777b7e']

/** Repeatable scatter, so a reloaded district looks the same. */
const chance = (a: number, b: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453
  return v - Math.floor(v)
}

/** Paint a wall from a to b with its foot below the ground. Local Z faces out. */
export function side(k: Kit, a: Vec2, b: Vec2, level: number, paint: (w: number, base: number) => void) {
  const base = k.scope === 'building' ? -0.12 : wallFooting(a, b, level, -0.16)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b), base))
}

/** Top of a doorstep at X metres from the middle of the wall, just above the path outside. */
export function stepAt(k: Kit, a: Vec2, b: Vec2, x: number, level: number) {
  if (k.scope === 'building') return 0.06
  const near = frameOf(a, b)(x, 0.4)
  return walkHeight(...near) - level + 0.05
}
/** Paving from a door to the path in front of it, by its distance along the wall. */
export function apron(k: Kit, a: Vec2, b: Vec2, along: number) {
  const at = frameOf(a, b),
    x = along - length(a, b) / 2
  k.convexGround([at(x - 0.95, -1.3), at(x - 0.95, 1.9), at(x + 0.95, 1.9), at(x + 0.95, -1.3)], 0.02, paving)
}

/** Stone frame round an opening, a little proud of the brick. */
export function frame(k: Kit, o: Light, band: number, foot = band, out = 0.035) {
  const z = out - 0.06,
    d = 0.12
  for (const s of both)
    k.box(o.x + s * (o.w / 2 + band / 2), (o.sill + o.spring) / 2, z, band, o.spring - o.sill, d, dress)
  k.box(o.x, o.spring + band / 2, z, o.w + 2 * band, band, d, dress)
  if (foot) k.box(o.x, o.sill - foot / 2, z + 0.02, o.w + 2 * band, foot, d + 0.04, dress)
}

/** Glass with a joinery frame, uprights and cross bars at the given levels. */
export function casement(
  k: Kit,
  o: Light,
  lights: number,
  bars: number[] = [],
  tint = brown,
  sash = tint,
  curtain = 0
) {
  const { x, w, sill, spring, depth } = o,
    z = -depth,
    h = spring - sill,
    y = (sill + spring) / 2,
    rim = 0.065
  panel(k, x - w / 2, x + w / 2, sill, spring, z, sash)
  const each = w / lights
  const levels = [sill, ...bars, spring]
  for (let i = 0; i < lights; i++) {
    const l = x - w / 2 + i * each + rim + 0.03,
      r = x - w / 2 + (i + 1) * each - rim - 0.03
    for (let j = 1; j < levels.length; j++)
      panel(k, l, r, levels[j - 1] + rim + 0.02, levels[j] - rim - 0.02, z + 0.012, glass)
    const roll = chance(o.x + i, sill + curtain)
    if (curtain && roll < 0.42) {
      const part = (r - l) * (0.35 + roll)
      panel(
        k,
        i ? r - part : l,
        i ? r : l + part,
        sill + rim + 0.02,
        spring - rim - 0.02,
        z + 0.018,
        curtains[Math.floor(roll * 7)]
      )
    }
  }
  for (const s of both) {
    k.box(x + s * (w / 2 - rim / 2), y, z + 0.035, rim, h, 0.07, tint)
    k.box(x, y + (s * (h - rim)) / 2, z + 0.035, w, rim, 0.07, tint)
  }
  for (let i = 1; i < lights; i++) k.box(x - w / 2 + i * each, y, z + 0.04, 0.085, h, 0.08, tint)
  for (const bar of bars) k.box(x, bar, z + 0.045, w, 0.075, 0.08, tint)
}

/** A moulded run of stone: a flat band under a thinner drip. */
export function course(k: Kit, l: number, r: number, low: number, high: number, out: number) {
  const x = (l + r) / 2,
    w = r - l,
    lip = Math.min(0.09, (high - low) * 0.4)
  k.box(x, (low + high - lip) / 2, out * 0.3 - 0.05, w, high - low - lip, out * 0.6 + 0.1, dress)
  k.box(x, high - lip / 2, out / 2 - 0.05, w, lip, out + 0.1, dress)
}

export function downpipe(k: Kit, x: number, top: number, base: number, bands: number[] = []) {
  k.rod(x, base, 0.11, x, top, 0.11, 0.05, pipe, 6)
  k.box(x, top - 0.12, 0.12, 0.26, 0.3, 0.22, pipe)
  for (let y = base + 1.4; y < top - 0.6; y += 1.85) k.box(x, y, 0.08, 0.17, 0.08, 0.16, pipe)
  for (const y of bands) k.box(x, y, 0.13, 0.13, 0.32, 0.12, pipe)
}

/** Iron lantern on a bracket, with four lit panes. */
export function wallLantern(k: Kit, x: number, y: number, out = 0.42) {
  k.box(x, y + 0.02, 0.02, 0.1, 0.34, 0.05, iron)
  k.rod(x, y - 0.1, 0.03, x, y - 0.02, out, 0.018, iron, 5)
  k.rod(x, y + 0.12, 0.03, x, y - 0.02, out * 0.8, 0.014, iron, 5)
  lantern(k, x, y, out)
}
export function lantern(k: Kit, x: number, y: number, z: number, size = 1) {
  const s = size
  k.cyl(x, y + 0.15 * s, z, 0.1 * s, 0.07 * s, 0.26 * s, 'glass:#c8b98f', 6)
  k.cyl(x, y + 0.34 * s, z, 0.02 * s, 0.14 * s, 0.13 * s, iron, 6)
  k.cyl(x, y + 0.01 * s, z, 0.08 * s, 0.05 * s, 0.05 * s, iron, 6)
  for (let i = 0; i < 6; i++) {
    const t = (i * Math.PI) / 3 + Math.PI / 6
    k.rod(
      x + 0.075 * s * Math.sin(t),
      y + 0.03 * s,
      z + 0.075 * s * Math.cos(t),
      x + 0.104 * s * Math.sin(t),
      y + 0.28 * s,
      z + 0.104 * s * Math.cos(t),
      0.009 * s,
      iron,
      4
    )
  }
  k.ball(x, y + 0.43 * s, z, 0.03 * s, 0.03 * s, 0.03 * s, iron)
}

/** Square stone doorcase under a flat hood, with the door deep in the lobby. */
export function stoneDoor(k: Kit, o: Light, band: number, hoodAt: number, foot: number, walls: string) {
  const w = o.w + 2 * band
  for (const s of both) {
    // The stone ends at the face of the brick reveal.
    k.box(o.x + s * (o.w / 2 + band / 2), (o.spring + foot) / 2, 0.06, band, o.spring - foot, 0.12, dress)
    // A raised outer fillet, as on the photographs.
    k.box(
      o.x + s * (w / 2 - 0.04),
      (o.spring + band + foot) / 2,
      0.05,
      0.08,
      o.spring + band - foot,
      0.2,
      dress
    )
  }
  k.box(o.x, o.spring + band / 2, 0.06, w, band, 0.12, dress)
  k.box(o.x, (o.spring + band + hoodAt - 0.16) / 2, 0, w - 0.06, hoodAt - 0.16 - o.spring - band, 0.18, dress)
  k.box(o.x, hoodAt - 0.12, 0.08, w + 0.16, 0.08, 0.36, dress)
  k.box(o.x, hoodAt - 0.04, 0.12, w + 0.3, 0.08, 0.46, dress)
  const z = -o.depth
  k.box(o.x, foot - 0.05, z / 2 + 0.05, o.w, 0.12, o.depth + 0.3, dress)
  panel(k, o.x - o.w / 2, o.x + o.w / 2, foot, o.spring, z, walls)
  // Oak door with a tall light, and a fixed light beside it.
  const l = o.x - o.w / 2 + 0.06,
    r = o.x + o.w / 2 - 0.06,
    split = l + (r - l) * 0.7
  k.box((l + r) / 2, (foot + o.spring) / 2, z + 0.02, r - l, o.spring - foot, 0.05, iron)
  k.box(
    (l + split) / 2,
    (foot + o.spring) / 2 - 0.02,
    z + 0.06,
    split - l - 0.04,
    o.spring - foot - 0.12,
    0.05,
    oak
  )
  panel(k, l + 0.2, split - 0.2, foot + 0.95, o.spring - 0.35, z + 0.09, glass)
  panel(k, split + 0.03, r - 0.05, foot + 0.12, o.spring - 0.12, z + 0.05, glass)
  k.rod(split - 0.1, foot + 0.9, z + 0.13, split - 0.1, foot + 1.3, z + 0.13, 0.014, 'metal:#a5a49b', 5)
}

/** Offset of every edge of a ring, inwards by its own distance. */
export function inset(ring: Vec2[], by: number[]): Vec2[] {
  const n = ring.length
  const lines = ring.map(([x, z], i) => {
    const [u, v] = ring[(i + 1) % n],
      l = Math.hypot(u - x, v - z),
      dx = (u - x) / l,
      dz = (v - z) / l
    return { x: x + dz * by[i], z: z - dx * by[i], dx, dz }
  })
  return lines.map((b, i) => {
    const a = lines[(i + n - 1) % n],
      cross = a.dx * b.dz - a.dz * b.dx,
      t = ((b.x - a.x) * b.dz - (b.z - a.z) * b.dx) / cross
    return [a.x + a.dx * t, a.z + a.dz * t]
  })
}
const raise = ([x, z]: Vec2, y: number): Point => [x, y, z]

/** Standing seams from the eave AB up to the ridge or the hips. */
function seams(k: Kit, a: Point, b: Point, c: Point, d: Point, step = 0.62) {
  const w = Math.hypot(b[0] - a[0], b[2] - a[2]),
    [ex, ez] = [(b[0] - a[0]) / w, (b[2] - a[2]) / w]
  const along = (p: Point) => (p[0] - a[0]) * ex + (p[2] - a[2]) * ez
  const l = along(d),
    r = w - along(c)
  // Direction straight up the slope.
  const up: Point = [d[0] - a[0] - l * ex, d[1] - a[1], d[2] - a[2] - l * ez]
  const n = Math.floor(w / step)
  for (let i = 1; i < n; i++) {
    const s = (i * w) / n,
      t = Math.min(1, l > 0.05 ? s / l : 1, r > 0.05 ? (w - s) / r : 1)
    if (t < 0.08) continue
    const x = a[0] + s * ex,
      z = a[2] + s * ez
    k.rod(x, a[1] + 0.015, z, x + t * up[0], a[1] + t * up[1] + 0.015, z + t * up[2], 0.022, seam, 4)
  }
}

export type Slope = { foot: number; low: number; top: number; high: number }
/** How far behind the wall a slope stands at a given height. */
export const depthAt = (s: Slope, y: number) => s.foot + ((y - s.low) * (s.top - s.foot)) / (s.high - s.low)

/** Hipped roof over a ring of four walls, each with its own insets, up to a flat or a ridge. */
export function hipped(
  k: Kit,
  ring: Vec2[],
  foot: number[],
  top: number[],
  low: number,
  high: number,
  tint: string,
  ribs = false
) {
  const f = inset(ring, foot),
    t = inset(ring, top)
  ring.forEach((_, i) => {
    const j = (i + 1) % ring.length
    const q: [Point, Point, Point, Point] = [
      raise(f[i], low),
      raise(f[j], low),
      raise(t[j], high),
      raise(t[i], high),
    ]
    pitch(k, ...q, tint)
    if (ribs) seams(k, ...q)
  })
  return t
}
/** The flat of standing-seam metal on top of a mansard, falling both ways from its middle. */
export function crown(k: Kit, t: Vec2[], y: number, rise = 0.16) {
  const mix = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const [a, b, c, d] = t.map((p) => raise(p, y))
  const e = raise(mix(t[1], t[2]), y + rise),
    g = raise(mix(t[3], t[0]), y + rise)
  pitch(k, a, b, e, g, zinc)
  seams(k, a, b, e, g)
  pitch(k, c, d, g, e, zinc)
  seams(k, c, d, g, e)
  k.tri(b, c, e, zinc)
  k.tri(d, a, g, zinc)
  k.rod(...g, ...e, 0.04, seam, 5)
  // Rolled lead over the edge of the tiles.
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, d],
    [d, a],
  ])
    k.rod(p[0], p[1] + 0.02, p[2], q[0], q[1] + 0.02, q[2], 0.075, gutter, 6)
}
/** Flat fill over a convex ring, seen from above, or from below. */
export function deck(k: Kit, ring: Vec2[], y: number, tint: string, down = false) {
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]].map((p) => raise(p, y))
    if (down) k.tri(a, c, b, tint)
    else k.tri(a, b, c, tint)
  }
}

/** Openings in the parapet for the balusters below each dormer. */
export type Balcony = { x: number; w: number }
/** Back and top of a parapet. Its front belongs to the wall below. */
export function parapet(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  tint: string,
  gaps: Balcony[] = [],
  thick = 0.34
) {
  const holes = gaps.map((g) => light(-g.x, g.w, low + 0.02, high - 0.1, 0, 0))
  k.at(0, 0, -thick, Math.PI, () => pierced(k, -r, -l, low, high, tint, holes))
  k.box((l + r) / 2, high + 0.035, -thick / 2, r - l, 0.09, thick + 0.12, dress)
}
/** Flat balusters with narrow slots, as on the east range. */
export function slotted(k: Kit, x: number, w: number, low: number, high: number) {
  k.box(x, low + 0.08, -0.08, w, 0.16, 0.24, dress)
  k.box(x, high - 0.06, -0.08, w, 0.12, 0.24, dress)
  const n = 8,
    slot = 0.115,
    post = (w - (n - 1) * slot) / n
  for (let i = 0; i < n; i++)
    k.box(
      x - w / 2 + post / 2 + i * (post + slot),
      (low + high) / 2,
      -0.08,
      post,
      high - low - 0.2,
      0.18,
      dress
    )
}
/** Turned balusters, as on the south range. */
export function turned(k: Kit, x: number, w: number, low: number, high: number) {
  k.box(x, low + 0.06, -0.1, w, 0.12, 0.28, dress)
  k.box(x, high - 0.05, -0.1, w, 0.1, 0.28, dress)
  const n = 6,
    h = high - low - 0.22,
    y = low + 0.12
  for (let i = 0; i < n; i++) {
    const u = x - w / 2 + ((i + 0.5) * w) / n
    k.box(u, y + 0.03, -0.1, 0.15, 0.06, 0.15, dress)
    k.cyl(u, y + 0.06 + h * 0.2, -0.1, 0.078, 0.05, h * 0.4, dress, 7)
    k.cyl(u, y + 0.06 + h * 0.62, -0.1, 0.045, 0.078, h * 0.46, dress, 7)
  }
}

export type Dormer = {
  w: number
  glazed: number
  lights: number
  low: number
  sill: number
  head: number
  eave: number
  apex: number
  round?: boolean
  timber: string
}
/** Timber dormer with a full pediment, standing in a tiled slope behind the parapet. */
export function dormer(k: Kit, x: number, d: Dormer, slope: Slope) {
  const front = -depthAt(slope, d.low) + 0.02,
    back = -depthAt(slope, d.apex) - 0.12,
    half = d.w / 2,
    side = (d.w - d.glazed) / 2
  k.at(x, 0, front, 0, () => {
    const end = back - front
    for (const s of both) {
      k.box(s * (half - side / 2), (d.low + d.eave) / 2, -0.08, side, d.eave - d.low, 0.16, d.timber)
      // Lead cheeks run back into the tiles.
      const u = s * (half - 0.01)
      const c: [Point, Point, Point, Point] =
        s > 0
          ? [
              [u, d.low, -0.1],
              [u, d.low, end],
              [u, d.eave, end],
              [u, d.eave, -0.1],
            ]
          : [
              [u, d.low, end],
              [u, d.low, -0.1],
              [u, d.eave, -0.1],
              [u, d.eave, end],
            ]
      quad(k, ...c, gutter)
    }
    k.box(0, (d.low + d.sill) / 2, -0.08, d.glazed, d.sill - d.low, 0.16, d.timber)
    k.box(0, (d.head + d.eave) / 2, -0.07, d.glazed, d.eave - d.head, 0.18, d.timber)
    k.box(0, d.head + 0.05, 0.03, d.glazed + 0.18, 0.07, 0.07, d.timber)
    casement(k, light(0, d.glazed, d.sill, d.head, 0, 0.12), d.lights, [], d.timber, steel, 3)
    // Cornice, pediment and the metal roof behind it.
    const out = 0.17,
      reach = half + 0.17,
      rise = d.apex - d.eave - 0.1,
      y = d.eave + 0.1
    k.box(0, d.eave + 0.05, out / 2 - 0.05, 2 * reach, 0.1, out + 0.16, d.timber)
    const n = d.round ? 6 : 2
    const line: Vec2[] = Array.from({ length: n + 1 }, (_, i) => {
      const t = (2 * i) / n - 1
      return [t * reach, y + rise * (d.round ? 1 - t * t : 1 - Math.abs(t))]
    })
    for (let i = 1; i < line.length; i++) {
      const [a, p] = line[i - 1],
        [b, q] = line[i],
        run = Math.hypot(b - a, q - p),
        turn = Math.atan2(q - p, b - a)
      if (i > 1 && i < n) k.tri([0, y, 0], [b, q, 0], [a, p, 0], d.timber)
      else if (d.round) k.tri([0, y, 0], [b, q, 0], [a, p, 0], d.timber)
      else if (i === 1) k.tri([line[0][0], y, 0], [line[2][0], y, 0], [0, y + rise, 0], d.timber)
      k.box((a + b) / 2, (p + q) / 2 - 0.01, out / 2, run + 0.05, 0.1, out + 0.06, d.timber, 0, 0, turn)
      const lift = 0.05
      quad(
        k,
        [a, p + lift, out + 0.03],
        [b, q + lift, out + 0.03],
        [b, q + lift, end],
        [a, p + lift, end],
        zinc
      )
    }
  })
}

/** Four brick faces and a top. Loose faces keep the tint of the walls. */
export function shaft(k: Kit, w: number, d: number, low: number, high: number, tint: string) {
  for (let i = 0; i < 4; i++) {
    const across = i % 2 ? d : w,
      out = (i % 2 ? w : d) / 2
    k.at(out * Math.sin((i * Math.PI) / 2), 0, out * Math.cos((i * Math.PI) / 2), (i * Math.PI) / 2, () =>
      panel(k, -across / 2, across / 2, low, high, 0, tint)
    )
  }
}
/** Moulded cap in two steps. */
export function cap(k: Kit, w: number, d: number, top: number) {
  k.box(0, top - 0.24, 0, w + 0.14, 0.16, d + 0.14, dress)
  k.box(0, top - 0.09, 0, w + 0.34, 0.14, d + 0.34, dress)
}

/** Rows of brick and stone over an arcade: the wall and its reveals, both faces, and the archivolts. */
export function arcade(
  k: Kit,
  l: number,
  r: number,
  foot: number,
  top: number,
  arches: Light[],
  band: number,
  tint: string,
  inner?: { from?: number; to?: number; top: number }
) {
  pierced(k, l, r, foot, top, tint, arches)
  if (inner)
    k.at(0, 0, -arches[0].depth, Math.PI, () =>
      pierced(
        k,
        -(inner.to ?? r),
        -(inner.from ?? l),
        foot,
        inner.top,
        tint,
        arches
          .filter((o) => o.x > (inner.from ?? l) && o.x < (inner.to ?? r))
          .map((o) => ({ ...o, x: -o.x, depth: 0 }))
      )
    )
  for (const o of arches) hood(k, o, -0.02, band, 0.14, dress, 5)
}
export { light, panel, pierced, quad, reveal, both, type Light, type Point }
