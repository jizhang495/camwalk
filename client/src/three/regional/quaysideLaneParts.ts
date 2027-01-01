import * as T from 'three'
import type { Vec2 } from '../../geo'
import { paintedSheet, terrain, type Kit } from '../kit'
import { pitch, plate, rect, type Point } from './magdaleneRiver'
import { along } from './wallFrame'

// Construction shared by the hotel on Park Street and its neighbours on Thompson's Lane:
// recessed windows in brick panels, standing-seam zinc, flat roofs and glazed ground floors.
// Every painter works in the frame of a wall: X from its left end as seen from outside,
// Y above the foundation and +Z facing outdoors.
export const steel = 'enamel:#3f474d',
  louvre = 'enamel:#4b5359',
  glass = 'glass:#4a5b68',
  veil = 'glass:#98a3a6',
  zinc = 'metal:#858d92',
  zincDark = 'metal:#62696f',
  /** Glazing of shops and lounges. The rooms behind it are dark by day. */
  dim = 'glass:#333f45'
export const sides = [-1, 1]

/** A window or panel by its middle, sill and size. */
export type Light = {
  x: number
  sill: number
  w: number
  h: number
  /** Recessed brick panel round it, with upright bricks below the window. */
  panel?: { l: number; r: number; foot: number }
  /** Keep views into modelled rooms. */
  clear?: boolean
  /** Glazed leaves side by side. */
  leaves?: number
}
const hole = ({ x, sill, w, h }: Light) => rect(x - w / 2, sill, x + w / 2, sill + h)

/** One rectangle of a wall with its own depth. Upright bricks turn the scan by a right angle. */
export function pane(
  k: Kit,
  l: number,
  b: number,
  r: number,
  t: number,
  z: number,
  tint: string,
  upright = false
) {
  if (r - l < 0.005 || t - b < 0.005) return
  const p: Point[] = [
    [l, b, z],
    [r, b, z],
    [r, t, z],
    [l, t, z],
  ]
  const uv = p.map(([x, y]): Vec2 => (upright ? [y, x] : [x, y]))
  k.tri(p[0], p[1], p[2], tint, [uv[0], uv[1], uv[2]])
  k.tri(p[0], p[2], p[3], tint, [uv[0], uv[2], uv[3]])
}
/** The four sides of an opening from one depth back to another. */
export function lining(
  k: Kit,
  l: number,
  b: number,
  r: number,
  t: number,
  z: number,
  back: number,
  tint: string
) {
  const ring: Vec2[] = [
    [l, b],
    [r, b],
    [r, t],
    [l, t],
  ]
  ring.forEach(([x, y], i) => {
    const [u, v] = ring[(i + 1) % 4]
    k.tri([x, y, z], [u, v, z], [u, v, back], tint)
    k.tri([x, y, z], [u, v, back], [x, y, back], tint)
  })
}
/** Metal frame with glass, its face at Z. A pale strip shows the curtain at one side. */
export function steelWindow(
  k: Kit,
  { x, sill, w, h, leaves = 1, clear = false }: Light,
  z: number,
  { frame = steel, curtain = 0, rail = 0, bar = 0.055 } = {}
) {
  const y = sill + h / 2
  if (clear) pane(k, x - w / 2, sill, x + w / 2, sill + h, z - 0.03, 'plateGlass:#7293a0')
  else k.box(x, y, z - 0.03, w, h, 0.02, glass)
  if (curtain && !clear) k.box(x + Math.sign(curtain) * w * 0.3, y, z - 0.026, w * 0.32, h - 0.1, 0.02, veil)
  for (const s of sides) {
    k.box(x + s * (w / 2 - bar / 2), y, z, bar, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - bar / 2), z, w - 2 * bar, bar, 0.068, frame)
  }
  for (let i = 1; i < leaves; i++)
    k.box(x + (i / leaves - 0.5) * w, y, z + 0.002, bar * 1.3, h - 2 * bar, 0.07, frame)
  if (rail) k.box(x, sill + rail, z - 0.002, w - 2 * bar, bar * 0.9, 0.06, frame)
}

/** Brick wall of any outline with recessed windows. */
export function windowWall(
  k: Kit,
  ring: Vec2[],
  lights: Light[],
  tint: string,
  opts: {
    cuts?: Vec2[][]
    frame?: string
    reveal?: number
    sill?: string
    rail?: number
    soldier?: string
  } = {}
) {
  const { cuts = [], frame = steel, reveal = 0.1, sill = steel, rail = 0, soldier = tint } = opts
  plate(
    k,
    ring,
    [
      ...lights.map((o) => (o.panel ? rect(o.panel.l, o.panel.foot, o.panel.r, o.sill + o.h) : hole(o))),
      ...cuts,
    ],
    tint
  )
  lights.forEach((o, i) => {
    const { x, sill: b, w, h, panel } = o,
      [l, r, t] = [x - w / 2, x + w / 2, b + h]
    let z = 0
    if (panel) {
      z = -0.075
      lining(k, panel.l, panel.foot, panel.r, t, 0, z, tint)
      pane(k, panel.l, b, l, t, z, tint)
      pane(k, r, b, panel.r, t, z, tint)
      pane(k, panel.l, panel.foot, panel.r, b, z, soldier, true)
      k.box((panel.l + panel.r) / 2, panel.foot + 0.02, 0.0, panel.r - panel.l, 0.05, 0.17, sill)
    }
    lining(k, l, b, r, t, z, z - reveal, tint)
    steelWindow(k, o, z - reveal + 0.035, { frame, curtain: i % 3 === 0 ? 1 : i % 5 === 1 ? -1 : 0, rail })
    k.box(x, b + 0.012, z - reveal / 2 + 0.03, w + 0.02, 0.04, reveal + 0.06, sill)
  })
}

/** Standing seams on an upright zinc face, leaving out the windows. */
export function zincFace(
  k: Kit,
  l: number,
  b: number,
  r: number,
  t: number,
  z: number,
  lights: Light[] = [],
  tint = zinc
) {
  plate(k, rect(l, b, r, t), lights.map(hole), tint, z)
  const n = Math.max(1, Math.round((r - l) / 0.5))
  for (let i = 0; i <= n; i++) {
    const x = l + ((r - l) * i) / n
    let low = b
    // A seam stops below a window and goes on above it.
    for (const o of lights.filter((o) => Math.abs(o.x - x) < o.w / 2 + 0.03).sort((p, q) => p.sill - q.sill)) {
      if (o.sill - low > 0.1) k.box(x, (low + o.sill) / 2, z + 0.012, 0.022, o.sill - low, 0.03, tint)
      low = o.sill + o.h
    }
    if (t - low > 0.1) k.box(x, (low + t) / 2, z + 0.012, 0.022, t - low, 0.03, tint)
  }
  lights.forEach((o, i) => {
    const { x, sill, w, h } = o
    lining(k, x - w / 2, sill, x + w / 2, sill + h, z, z - 0.09, zincDark)
    steelWindow(k, o, z - 0.055, { curtain: i % 2 ? 1 : 0 })
  })
}
/** Zinc on a slope. A and B are its foot from left to right, C and D its head above B and A. */
export function zincSlope(k: Kit, a: Point, b: Point, c: Point, d: Point, tint = zinc) {
  pitch(k, [a, b, c, d], tint)
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.5))
  const mix = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  for (let i = 0; i <= n; i++) {
    const p = mix(a, b, i / n),
      q = mix(d, c, i / n)
    if (Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > 0.2)
      k.rod(p[0], p[1] + 0.01, p[2], q[0], q[1] + 0.01, q[2], 0.02, tint, 4)
  }
}
/** A slope seen from outside, drawn in the frame of the map. */
export const mapPoint = ([x, z]: Vec2, y: number): Point => [x, y, z]

/** Flat roof of any outline on the map. */
export function deck(k: Kit, ring: Vec2[], y: number, tint: string) {
  const faces = T.ShapeUtils.triangulateShape(
    ring.map((p) => new T.Vector2(...p)),
    []
  )
  for (const f of faces) {
    const [a, b, c] = f.map((i) => mapPoint(ring[i], y))
    // Seen from above every face runs anticlockwise.
    if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0) k.tri(a, b, c, tint)
    else k.tri(a, c, b, tint)
  }
}
/** The same outline from below, for the ceiling of an open floor. */
export function soffit(k: Kit, ring: Vec2[], y: number, tint: string) {
  const faces = T.ShapeUtils.triangulateShape(
    ring.map((p) => new T.Vector2(...p)),
    []
  )
  for (const f of faces) {
    const [a, b, c] = f.map((i) => mapPoint(ring[i], y))
    if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0) k.tri(a, c, b, tint)
    else k.tri(a, b, c, tint)
  }
}
/**
 * Paving over the hull of some points on the map, just above the lawns that the map assumes
 * between buildings and streets. Mapped carriageways and footways lie over it.
 */
export function pave(k: Kit, points: Vec2[], tint: string, y = -0.034) {
  if (k.scope === 'building') return
  const cross = (o: Vec2, a: Vec2, b: Vec2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const half = (list: Vec2[]) => {
    const line: Vec2[] = []
    for (const p of list) {
      while (line.length > 1 && cross(line[line.length - 2], line[line.length - 1], p) >= 0) line.pop()
      line.push(p)
    }
    return line.slice(0, -1)
  }
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  terrain(k, () => k.convexGround([...half(sorted), ...half([...sorted].reverse())], y, tint))
}
/** Coping along a line of the map. */
export function coping(k: Kit, line: Vec2[], y: number, tint: string, deep = 0.36, high = 0.1, out = 0.03) {
  for (let i = 0; i + 1 < line.length; i++)
    along(k, line[i], line[i + 1], (w) =>
      k.box(w / 2, y + high / 2, out - deep / 2 + 0.02, w + 0.04, high, deep, tint)
    )
}

export type Front = {
  l: number
  r: number
  foot: number
  top: number
  panes?: number
  /** Clear panes where the caller supplies an interior. */
  clear?: boolean
  /** Which pane is a pair of doors. */
  door?: number
  /** Height of the louvred band at the head. */
  band?: number
  deep?: number
}
/** Glazed ground floor in dark metal under a louvred band. The opening is cut by the caller. */
export function glazedFront(k: Kit, f: Front, lined: string) {
  const { l, r, foot, top, band = 0.72, deep = 0.22 } = f,
    n = f.panes ?? Math.max(1, Math.round((r - l) / 1.5)),
    z = -deep,
    x = (l + r) / 2,
    w = r - l,
    head = top - band
  lining(k, l, foot, r, top, 0, z - 0.06, lined)
  if (f.clear) pane(k, l, foot, r, head, z - 0.05, 'plateGlass:#7996a1')
  else k.box(x, (foot + head) / 2, z - 0.05, w, head - foot, 0.02, dim)
  if (band) {
    k.box(x, top - band / 2 + 0.005, z + 0.03, w, band - 0.01, 0.12, louvre)
    for (let i = 1; i < w / 0.16; i++)
      k.box(l + i * 0.16, top - band / 2, z + 0.1, 0.045, band - 0.2, 0.03, steel)
    k.box(x, top - 0.05, z + 0.1, w, 0.1, 0.06, steel)
    k.box(x, head + 0.05, z + 0.1, w, 0.1, 0.06, steel)
  }
  for (let i = 0; i <= n; i++) k.box(l + (w * i) / n, (foot + head) / 2, z, 0.07, head - foot, 0.12, steel)
  k.box(x, foot + 0.06, z, w, 0.12, 0.12, steel)
  if (f.door === undefined) return
  const each = w / n,
    c = l + each * (f.door + 0.5),
    high = Math.min(2.35, head - foot - 0.05)
  k.box(c, foot + high, z + 0.02, each, 0.09, 0.12, steel)
  k.box(c, foot + high / 2, z + 0.03, 0.08, high, 0.08, steel)
  for (const s of sides)
    k.rod(c + s * 0.12, foot + 0.8, z + 0.12, c + s * 0.12, foot + 1.5, z + 0.12, 0.016, 'metal:#c2c4c2', 6)
}

const prints = new WeakMap<Kit, Map<string, T.MeshStandardMaterial>>()
/**
 * Upright word in cut metal letters, read from below when `up` is set. X and Y are its
 * middle, `long` the length of the word and `high` that of its ascenders.
 */
export function uprightWord(
  k: Kit,
  x: number,
  y: number,
  z: number,
  long: number,
  high: number,
  word: string,
  up = true
) {
  const own = prints.get(k) ?? new Map<string, T.MeshStandardMaterial>()
  prints.set(k, own)
  const layer = (tint: string, dx: number, dz: number) => {
    let material = own.get(word + tint)
    if (!material) {
      const { map, onBeforeRender } = paintedSheet(1024, Math.round((1024 * high) / long), (ctx) => {
        const h = (1024 * high) / long
        ctx.clearRect(0, 0, 1024, h)
        ctx.fillStyle = tint
        ctx.textAlign = 'center'
        ctx.textBaseline = 'alphabetic'
        ctx.font = `700 ${h * 1.28}px "Playfair Display",Georgia,serif`
        ctx.fillText(word, 512, h * 0.96, 1010)
      })
      material = new T.MeshStandardMaterial({ map, roughness: 0.5, metalness: 0.2, alphaTest: 0.42 })
      material.onBeforeRender = onBeforeRender
      own.set(word + tint, material)
    }
    const mesh = new T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>(new T.PlaneGeometry(long, high), material)
    mesh.rotation.z = up ? Math.PI / 2 : -Math.PI / 2
    mesh.position.set(x + dx, y - dx * 0.8, z + dz)
    k.mountSign(mesh)
  }
  // Pale returns behind the black faces give the letters their depth.
  layer('#a9adaf', 0.035, 0.05)
  layer('#17191b', 0, 0.09)
}
