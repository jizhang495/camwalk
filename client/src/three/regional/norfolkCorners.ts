import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, dim, face, flat, sheet, type Coat, type Point } from './homeFinish'
import { sash, sill, type Opening, type Sash, type Site } from './gwydirParts'

// Parts shared by the corner buildings of Norfolk Street, the Old School, the
// workshop in Upper Gwydir Street and Saxon House.

export const iron = '#232527',
  white = '#eceae4',
  buff = '#b99a6f',
  slates = coat('slate:#63666b')

/** Ground from the true front to the edge that the map gives the footway, as before the terraces. */
export function forecourt(k: Kit, ring: Vec2[], tint = 'pavement:#cbc5b9') {
  if (k.scope === 'building') return
  terrain(k, () => k.convexGround(ring, 0.03, tint))
}

/** Paving where the footway leaves a gap at a wall. It lies just below the footway, so only the gap shows. */
export function gap(k: Kit, ring: Vec2[], tint = 'pavement:#cbc5b9') {
  if (k.scope === 'building') return
  terrain(k, () => k.convexGround(ring, -0.042, tint))
}

/** Flat block over an opening, as broad as the wall on each side of it allows. */
export const block = (k: Kit, o: Opening, tint: string, high = 0.26, over = 0.2, out = 0.03) =>
  k.box(o.x, o.top + high / 2, out / 2, o.w + 2 * over, high, out, tint)

/** Painted band on the brick beside an opening. */
export function jambs(k: Kit, o: Opening, tint: string, wide = 0.09, out = 0.022) {
  for (const s of [-1, 1])
    k.box(o.x + s * (o.w / 2 + wide / 2), (o.low + o.top) / 2, out / 2, wide, o.top - o.low, out, tint)
}
/** Sash with its painted band, its sill and a splayed head. */
export function dressed(k: Kit, o: Opening, tint: string, look: Sash = {}, wide = 0.09) {
  sash(k, o, { frame: tint, lights: 2, ...look })
  if (wide) jambs(k, o, tint, wide)
  splayed(k, o, tint, 0.25, wide)
  sill(k, o, tint, 0.06, 0.09, wide + 0.05)
}
/** Lintel cut to a wedge that stands on the painted bands. */
export function splayed(k: Kit, { x, w, top }: Opening, tint: string, high = 0.25, over = 0.09, out = 0.03) {
  const [a, b, Y] = [w / 2 + over, w / 2 + over + 0.13, top + high]
  sheetQuad(
    k,
    [
      [x - a, top, out],
      [x + a, top, out],
      [x + b, Y, out],
      [x - b, Y, out],
    ],
    tint
  )
  sheetQuad(
    k,
    [
      [x - b, Y, out],
      [x + b, Y, out],
      [x + b, Y, 0],
      [x - b, Y, 0],
    ],
    tint
  )
  sheetQuad(
    k,
    [
      [x - a, top, 0],
      [x + a, top, 0],
      [x + a, top, out],
      [x - a, top, out],
    ],
    dim(tint, 0.6)
  )
  for (const s of [-1, 1]) {
    const side: Point[] = [
      [x + s * a, top, out],
      [x + s * a, top, 0],
      [x + s * b, Y, 0],
      [x + s * b, Y, out],
    ]
    sheetQuad(k, s > 0 ? side : side.reverse(), dim(tint, 0.9))
  }
}
/** Four corners, anticlockwise as seen from the side that shows. */
export function sheetQuad(k: Kit, [a, b, c, d]: Point[], tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

/** Window of small panes in one frame, as in workshops and schoolrooms. */
export function panes(k: Kit, o: Opening, cols: number, rows: number, frame = white, glass = 'glass:#46525a') {
  const { x, w, low, top, deep } = o
  const [z, h, f] = [-deep, top - low, 0.06]
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, top - 0.02, z + 0.006, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), low + h / 2, z + 0.035, f, h, 0.07, frame)
    k.box(x, low + h / 2 + s * (h / 2 - f / 2), z + 0.035, w - 2 * f, f, 0.068, frame)
  }
  for (let i = 1; i < cols; i++) {
    const at = x - w / 2 + (i * w) / cols
    k.box(at, low + h / 2, z + 0.022, 0.026, h - 2 * f, 0.03, frame)
  }
  for (let i = 1; i < rows; i++) k.box(x, low + (i * h) / rows, z + 0.02, w - 2 * f, 0.026, 0.028, frame)
}

/** Double doors or a shutter of upright boards at the back of an opening. */
export function boarded(k: Kit, o: Opening, tint: string, leaves = 2, rails = 3) {
  const { x, w, low, top, deep } = o
  const z = -deep,
    h = top - low
  k.box(x, low + h / 2, z + 0.02, w - 0.02, h - 0.02, 0.04, tint)
  const n = Math.round(w / 0.15)
  for (let i = 1; i < n; i++) {
    const at = x - w / 2 + (i * w) / n
    sheet(k, at - 0.007, at + 0.007, low + 0.03, top - 0.03, z + 0.042, dim(tint, 0.6))
  }
  for (let i = 0; i < rails; i++)
    k.box(x, low + 0.25 + (i * (h - 0.5)) / Math.max(1, rails - 1), z + 0.055, w - 0.1, 0.12, 0.03, tint)
  for (let i = 1; i < leaves; i++)
    k.box(x - w / 2 + (i * w) / leaves, low + h / 2, z + 0.06, 0.03, h - 0.04, 0.05, dim(tint, 0.7))
}

/** Fills the corners over a pointed arch at the head of an opening and closes its soffit. */
export function pointedArch(k: Kit, o: Opening, spring: number, wall: Coat, ring?: string, n = 7) {
  const { x, w, top, deep } = o
  const rise = top - spring,
    radius = (rise * rise) / w + w / 4
  // Each side is struck from a centre on the springing line.
  const half = Math.acos((radius - w / 2) / radius)
  const at = (s: number, i: number, r = radius): Vec2 => {
    const t = (i / n) * half
    return [x + s * (r * Math.cos(t) - (radius - w / 2)), spring + r * Math.sin(t)]
  }
  for (const s of [-1, 1])
    for (let i = 0; i < n; i++) {
      const [a, b] = [at(s, i), at(s, i + 1)]
      const corner: Vec2 = [x + (s * w) / 2, top]
      const p = (v: Vec2, z = 0): Point => [v[0], v[1], z]
      const [f, g] = s > 0 ? [a, b] : [b, a]
      face(k, [p(corner), p(g), p(f)], wall, [corner, g, f])
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      face(k, [p(f), p(g), p(g, -deep), p(f, -deep)], { ...wall, gain: wall.gain * 0.6 }, [
        [0, 0],
        [d, 0],
        [d, deep],
        [0, deep],
      ])
      if (!ring) continue
      // Bricks on end round the arch, just proud of the wall.
      const [c, e] = [at(s, i, radius + 0.24), at(s, i + 1, radius + 0.24)]
      const [h, j] = s > 0 ? [c, e] : [e, c]
      sheetQuad(k, [p(f, 0.015), p(h, 0.015), p(j, 0.015), p(g, 0.015)], dim(ring, i % 2 ? 0.93 : 1.05))
    }
  // Cut brick at the point.
  if (ring) {
    const [a, b] = [at(1, n, radius + 0.24), at(-1, n, radius + 0.24)]
    k.tri([x, top, 0.015], [a[0], a[1], 0.015], [b[0], b[1], 0.015], dim(ring, 0.98))
  }
  /** Height of the arch at a distance across it, for glazing bars. */
  return (u: number) => {
    const c = radius - w / 2 + Math.abs(u - x)
    return spring + Math.sqrt(Math.max(0, radius * radius - c * c))
  }
}

/** Roof light lying on a slope that faces +Z and rises by `pitch` metres in each metre. */
export function rooflight(k: Kit, x: number, y: number, z: number, w: number, h: number, pitch: number) {
  const lean = Math.atan2(pitch, 1),
    turn = lean - Math.PI / 2
  const [up, out] = [Math.cos(lean), Math.sin(lean)]
  const box = (d: number, wide: number, high: number, thick: number, tint: string) =>
    k.box(x, y + up * d, z + out * d, wide, high, thick, tint, turn)
  box(0.03, w, h, 0.1, '#2c2e31')
  box(0.065, w - 0.16, h - 0.18, 0.05, 'glass:#8294a3')
}

/** Height of a pitched roof, for walls below it. */
export const gable = (w: number, eaves: number, ridge: number, at = w / 2): Vec2[] => [
  [0, eaves],
  [at, ridge],
  [w, eaves],
]
export const grey = flat('#6f7070')
export type { Site }
