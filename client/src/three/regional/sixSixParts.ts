import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board, opening, slope, wall, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'

// Parts that the corner of East Road and Burleigh Street has in common: brick heads over
// sashes, flat roofs, painted boards and the ring that The Six Six uses as its badge.

/** Shallow brick arch over an opening. The curve starts below its upper corners. */
export function archHead(k: Kit, { x, w, top, deep }: Opening, tint: string, high = 0.24, rise = 0.13) {
  const n = 6,
    out = 0.018,
    half = w / 2
  const at = (i: number, up: number): Vec2 => {
    const t = (2 * i) / n - 1
    return [x + t * (half + up * 0.32), top - rise * t * t + up * (1 - 0.12 * t * t)]
  }
  const own = coat('brick:' + tint),
    under = dim(tint, 0.55)
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [at(i, 0), at(i + 1, 0), at(i + 1, high), at(i, high)]
    const p = (v: Vec2, z = out): Point => [v[0], v[1], z]
    for (const [q, r, s] of [
      [a, b, c],
      [a, c, d],
    ])
      k.tri(p(q), p(r), p(s), own.tint, undefined, [own.gain, own.gain, own.gain])
    k.tri(p(b), p(a), p(a, -deep), under)
    k.tri(p(b), p(a, -deep), p(b, -deep), under)
  }
}

/** Level roof over a convex ring. */
export const lid = (k: Kit, s: Site, ring: Vec2[], y: number, paint: Coat) =>
  slope(
    k,
    s,
    ring.map(([x, z]): Point => [x, y, z]),
    paint,
    y
  )

/** Straight free-standing or parapet wall seen from both sides, with a coping. */
export function yardWall(k: Kit, a: Vec2, b: Vec2, low: number, top: number, tint: string, cap: string, thick = 0.22) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    k.box(0, (low + top) / 2, -thick / 2, w, top - low, thick, tint)
    k.box(0, top + 0.035, -thick / 2, w + 0.04, 0.07, thick + 0.08, cap)
  })
}

const chalk = '#e9e8e3'
/** Dashed ring with the name across it, as painted on the walls and the hanging signs. */
export function drawBadge(c: CanvasRenderingContext2D, w: number, h: number, ink = chalk) {
  c.save()
  c.translate(w / 2, h / 2)
  const r = Math.min(w, h) * 0.45
  c.strokeStyle = ink
  c.lineWidth = r * 0.055
  // Brush strokes of uneven length.
  let from = 0.12
  for (const [run, gap] of [
    [0.55, 0.07],
    [0.32, 0.05],
    [0.7, 0.08],
    [0.4, 0.06],
    [0.62, 0.05],
    [0.28, 0.08],
    [0.66, 0.06],
    [0.45, 0.07],
    [0.52, 0.05],
    [0.6, 0.07],
  ]) {
    c.beginPath()
    c.arc(0, 0, r, from, from + run)
    c.stroke()
    from += run + gap
  }
  c.rotate(-0.36)
  c.fillStyle = ink
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = `700 ${Math.round(r * 0.44)}px "Arial Narrow",Impact,sans-serif`
  c.fillText('THE SIX SIX', 0, 0, r * 1.72)
  c.restore()
}
export const badge = (k: Kit, x: number, y: number, z: number, size: number) =>
  board(k, x, y, z, size, size, (c, w, h) => drawBadge(c, w, h), { clear: true, scale: 260 })

/** Square board with the badge on both sides, hung across the pavement. */
export function hangingBadge(k: Kit, x: number, y: number, size = 0.92, from = 0.28) {
  const iron = '#1d1e20',
    z = from + size / 2
  k.box(x, y, z, 0.05, size, size, '#141517')
  board(k, x, y, z, size - 0.02, size - 0.02, (c, w, h) => {
    c.fillStyle = '#141517'
    c.fillRect(0, 0, w, h)
    drawBadge(c, w, h)
  }, { yaw: Math.PI / 2, sides: 2, scale: 300 })
  k.box(x, y + size / 2 + 0.07, z / 2 + size / 4, 0.03, 0.03, z + size / 2, iron)
  k.rod(x, y + size / 2 + 0.36, 0.01, x, y + size / 2 + 0.08, z + size / 4, 0.01, iron, 4)
  for (const d of [-0.32, 0.32]) k.box(x, y + size / 2 + 0.03, z + d * size, 0.015, 0.09, 0.015, iron)
}

/** Casements of small panes in one frame. */
export function smallPanes(
  k: Kit,
  o: Opening,
  { frame, parts, across, rows, glass = 'glass:#3a434d' }: { frame: string; parts: number; across: number; rows: number; glass?: string }
) {
  const { x, w, low, top, deep } = o,
    z = -deep,
    f = 0.055,
    h = top - low
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, top - 0.02, z + 0.006, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), low + h / 2, z + 0.04, f, h, 0.08, frame)
    k.box(x, low + h / 2 + s * (h / 2 - f / 2), z + 0.04, w - 2 * f, f, 0.08, frame)
  }
  const each = (w - 2 * f) / parts
  for (let i = 0; i < parts; i++) {
    const l = x - w / 2 + f + i * each
    if (i) k.box(l, low + h / 2, z + 0.034, 0.075, h - 2 * f, 0.07, frame)
    for (let j = 1; j < across; j++)
      sheet(k, l + (j * each) / across - 0.012, l + (j * each) / across + 0.012, low + f, top - f, z + 0.022, frame)
  }
  for (let j = 1; j < rows; j++) {
    const y = low + f + (j * (h - 2 * f)) / rows
    sheet(k, x - w / 2 + f, x + w / 2 - f, y - 0.012, y + 0.012, z + 0.024, frame)
  }
}

export { opening, wall, type Bands }
