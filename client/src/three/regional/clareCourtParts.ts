import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane, side, type Item } from './catharineParts'
import { room, verge, wall, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, flat, shaded, sheet, type Coat, type Point } from './homeFinish'

// Roofs, Tudor windows and patterned brick for the houses of Castle Court, the part of
// Clare College between Castle Mound and Chesterton Lane. Colours were read from the
// photographs that each model names.
export const redBrick = coat('brick:#9a6b57'),
  redTile = coat('plain:#73564a'),
  dressing = coat('render:#d8c8a4'),
  ashlar = '#d6c5a0',
  blue = '#4b505c',
  glassy = 'glass:#354153'

type Roof = {
  /** The ridge runs along Z, away from the front. */
  turn?: boolean
  /** Ends of the roof along its ridge. */
  from: number
  to: number
  /** Wall lines on both sides of the ridge. `near` is the front, or the right side when turned. */
  near: number
  far: number
  /** Height of the eaves, or one for each side. */
  eaves: number | Vec2
  ridge: number
  at?: number
  out?: number
  over?: Vec2
  /** Length of a hip at each end. Zero is a gable. */
  hips?: Vec2
  paint: Coat
  trim?: string
  gutter?: string
  /** Sides with a board and gutter. */
  boards?: 'both' | 'near' | 'far'
  cap?: string
}
/** Roof with one ridge. Where ranges meet, their roofs run into each other. */
export function ridged(k: Kit, s: Site, r: Roof) {
  const { turn, from, to, near, far, eaves, ridge, at = (near + far) / 2, out = 0.28, over = [0.1, 0.1] } = r
  const { hips = [0, 0], paint, trim, gutter = trim ?? '', boards = 'both', cap = '#74443a' } = r
  const p = (u: number, y: number, v: number): Point => (turn ? [v, y, u] : [u, y, v])
  const [a, b] = [from - over[0], to + over[1]],
    [c, d] = [a + hips[0], b - hips[1]]
  const levels = typeof eaves === 'number' ? [eaves, eaves] : eaves
  const box = (u: number, y: number, v: number, w: number, h: number, deep: number, tint: string) =>
    turn ? k.box(v, y, u, deep, h, w, tint) : k.box(u, y, v, w, h, deep, tint)
  const feet: [number, number][] = []
  for (const [i, line] of [near, far].entries()) {
    const sign = i ? -1 : 1,
      y = levels[i] - (out * (ridge - levels[i])) / Math.abs(line - at),
      v = line + sign * out
    feet.push([y, v])
    plane(k, s, paint, y, p(a, y, v), p(b, y, v), p(d, ridge, at), p(c, ridge, at))
    if (!trim || (boards !== 'both' && boards !== (i ? 'far' : 'near'))) continue
    box((a + b) / 2, y - 0.07, line + (sign * out) / 2, b - a, 0.12, out, trim)
    box((a + b) / 2, y - 0.02, v + sign * 0.05, b - a, 0.1, 0.11, gutter)
  }
  const [[yn, n], [yf, f]] = feet
  if (hips[0]) plane(k, s, paint, yn, p(a, yn, n), p(a, yf, f), p(c, ridge, at))
  if (hips[1]) plane(k, s, paint, yn, p(b, yf, f), p(b, yn, n), p(d, ridge, at))
  if (trim)
    for (const [i, end] of [a, b].entries())
      if (hips[i]) {
        const w = Math.abs(n - f),
          deep = over[i] || 0.1
        const [x, z, wide, long] = [end + (i ? -deep / 2 : deep / 2), (n + f) / 2, deep, w]
        turn ? k.box(z, yn - 0.07, x, long, 0.12, wide, trim) : k.box(x, yn - 0.07, z, wide, 0.12, long, trim)
        const g = end + (i ? 0.05 : -0.05)
        turn ? k.box(z, yn - 0.02, g, long, 0.1, 0.11, gutter) : k.box(g, yn - 0.02, z, 0.11, 0.1, long, gutter)
      }
  const rod = (u: Point, v: Point, thick = 0.09) =>
    k.rod(u[0], u[1] + 0.02, u[2], v[0], v[1] + 0.02, v[2], thick, cap, 6)
  rod(p(c, ridge, at), p(d, ridge, at))
  if (hips[0]) for (const [y, v] of feet) rod(p(a, y, v), p(c, ridge, at), 0.07)
  if (hips[1]) for (const [y, v] of feet) rod(p(b, y, v), p(d, ridge, at), 0.07)
}

type Tudor = {
  /** Height of the stone transom. */
  transom?: number
  stone?: string
  frame?: string
  deep?: number
  blind?: number
}
/** Window with stone mullions in a quoined stone surround and dark casements behind. */
export const tudor = (
  at: number,
  w: number,
  low: number,
  top: number,
  parts: number,
  look: Tudor = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: look.deep ?? 0.17,
  lining: ashlar,
  paint: (k, o) => mullions(k, o, parts, look),
})
export function mullions(
  k: Kit,
  o: Opening,
  parts: number,
  { transom, stone = ashlar, frame = '#33272a', blind }: Tudor = {}
) {
  const { x, w, low, top, deep } = o,
    z = -deep,
    m = 0.11,
    each = (w - (parts - 1) * m) / parts
  const rows = transom ? [low, transom - 0.05, transom + 0.05, top] : [low, top]
  for (let i = 0; i < parts; i++) {
    const c = x - w / 2 + each / 2 + i * (each + m)
    for (let j = 0; j < rows.length; j += 2) {
      const [a, b] = [rows[j], rows[j + 1]]
      sheet(k, c - each / 2 + 0.03, c + each / 2 - 0.03, a + 0.03, b - 0.03, z + 0.012, room(c * 3 + a))
      if (blind)
        sheet(
          k,
          c - each / 2 + 0.05,
          c - each / 2 + 0.05 + each * blind,
          a + 0.05,
          b - 0.05,
          z + 0.02,
          '#c9c6bd'
        )
      for (const t of [-1, 1]) {
        k.box(c + t * (each / 2 - 0.025), (a + b) / 2, z + 0.03, 0.05, b - a, 0.06, frame)
        k.box(c, (a + b) / 2 + t * ((b - a) / 2 - 0.025), z + 0.03, each - 0.1, 0.05, 0.06, frame)
      }
    }
    if (i) k.box(c - each / 2 - m / 2, (low + top) / 2, z / 2 + 0.01, m, top - low, deep - 0.02, stone)
  }
  if (transom) k.box(x, transom, z / 2 + 0.006, w, 0.1, deep - 0.012, stone)
  k.box(x, top + 0.09, 0, w + 0.24, 0.18, 0.04, stone)
  k.box(x, low - 0.07, -0.01, w + 0.24, 0.14, 0.14, stone)
  const n = Math.max(3, Math.round((top - low) / 0.3)),
    h = (top - low) / n
  for (let i = 0; i < n; i++) {
    const wide = i % 2 ? 0.12 : 0.24
    for (const t of [-1, 1]) k.box(x + t * (w / 2 + wide / 2), low + (i + 0.5) * h, 0, wide, h, 0.036, stone)
  }
}

/** Long and short stones up a corner. SX and SZ point along the two walls, away from the corner. */
export function cornerStones(
  k: Kit,
  x: number,
  z: number,
  sx: number,
  sz: number,
  low: number,
  high: number,
  stone = ashlar
) {
  const n = Math.max(2, Math.round((high - low) / 0.32)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const [w, d] = i % 2 ? [0.44, 0.24] : [0.24, 0.44]
    k.box(x + sx * (w / 2 - 0.02), low + (i + 0.5) * h, z + sz * (d / 2 - 0.02), w, h, d, stone)
  }
}

/** Row of blue brick patterns, crosses and hourglasses by turns. */
export function blueBand(k: Kit, from: number, to: number, y: number, pitch = 0.47) {
  const n = Math.max(1, Math.round((to - from) / pitch))
  for (let i = 0; i < n; i++) {
    const x = from + ((i + 0.5) * (to - from)) / n
    const rows: [number, number][] = i % 2 ? [[0.34, 0.44], [0.42, 0.15]] : [[0.2, 0.44]] // prettier-ignore
    if (i % 2) {
      k.box(x, y, 0.004, 0.17, 0.44, 0.03, blue)
      k.box(x, y, 0.005, 0.28, 0.29, 0.03, blue)
      k.box(x, y, 0.006, 0.38, 0.14, 0.03, blue)
    } else {
      for (const [w, h] of rows) k.box(x, y, 0.004, w, h, 0.03, blue)
      for (const t of [-1, 1]) k.box(x, y + t * 0.18, 0.006, 0.36, 0.08, 0.03, blue)
    }
  }
}
/** Stone band with a row of dark brick rosettes. */
export function rosettes(k: Kit, w: number, low: number, high: number, n: number) {
  k.box(w / 2, (low + high) / 2, 0.005, w, high - low, 0.05, ashlar)
  const y = (low + high) / 2,
    a = (high - low) * 0.72,
    step = (w - 0.5) / n
  for (let i = 0; i < n; i++) {
    const x = 0.25 + (i + 0.5) * step
    k.box(x, y, 0.02, a * 0.42, a, 0.05, blue)
    k.box(x, y, 0.021, a * 0.72, a * 0.74, 0.05, blue)
    k.box(x, y, 0.022, a * 0.98, a * 0.4, 0.05, blue)
    if (i === n - 1) continue
    for (const t of [-1, 1]) {
      k.box(x + step / 2, y + t * a * 0.48, 0.02, step * 0.34, 0.07, 0.05, redBrick.tint)
      k.box(x + step / 2, y + t * a * 0.34, 0.02, step * 0.18, 0.07, 0.05, redBrick.tint)
    }
  }
}

type Gable = {
  /** Height of the wall below, of the step in the coping (its foot and head) and of the point. */
  low: number
  step: Vec2
  apex: number
  /** Distance of the step from each corner. */
  kink: number
  brick?: Coat
  items?: Item[]
}
/** Gable with a stepped stone coping, on top of a wall from P to Q. */
export function shapedGable(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  { low, step, apex, kink, brick = redBrick, items }: Gable
) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [dx, dz] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const at = (u: number, back = 0): Vec2 => [p[0] + dx * u + dz * back, p[1] + dz * u - dx * back]
  const bands: Bands = [[99, brick]],
    top = apex - 0.12
  const strips: [number, number, Vec2[]][] = [
    [0, kink, [[0, low], [kink, step[0]]]],
    [kink, w - kink, [[0, step[1]], [w / 2 - kink, top], [w - 2 * kink, step[1]]]],
    [w - kink, w, [[0, step[0]], [kink, low]]],
  ] // prettier-ignore
  for (const [a, b, tops] of strips) {
    const inner = a > 0 && b < w ? items?.map((o) => ({ ...o, from: o.from - a, to: o.to - a })) : undefined
    side(k, s, at(a), at(b), { tops, bands, items: inner, base: low, phase: a })
    // The back of the parapet, seen from the roofs behind.
    const back = tops.map(([u, y]): Vec2 => [b - a - u, y]).reverse()
    wall(k, s, at(b, 0.3), at(a, 0.3), { tops: back, bands, base: low - 0.6, phase: a })
  }
  const paint = (line: Vec2[], high = 0.13) => verge(k, line, -0.15, ashlar, high, 0.42)
  k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
    for (const t of [0, 1]) {
      const u = (v: number) => (t ? w - v : v)
      const slope = (a: Vec2, b: Vec2) => paint(t ? [b, a] : [a, b])
      slope([u(-0.06), low + 0.08], [u(kink), step[0] + 0.12])
      slope([u(kink), step[1] + 0.1], [w / 2, apex])
      k.box(u(kink + 0.06), (step[0] + step[1]) / 2 + 0.1, -0.15, 0.2, step[1] - step[0] + 0.24, 0.42, ashlar)
      k.box(u(0.1), low + 0.02, -0.15, 0.4, 0.22, 0.44, ashlar)
    }
    k.box(w / 2, apex + 0.05, -0.15, 0.24, 0.3, 0.42, ashlar)
  })
}

type Arch = {
  from: number
  to: number
  /** Heights of the ground, of the springing and of the crown. */
  low: number
  spring: number
  crown: number
  deep: number
  tops: number
  bands: Bands
  ring?: string
}
/** Wall from P to Q with one open Tudor arch in it. */
export function archedWall(k: Kit, s: Site, p: Vec2, q: Vec2, a: Arch, items: Item[] = []) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [dx, dz] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const at = (u: number): Vec2 => [p[0] + dx * u, p[1] + dz * u]
  const { bands } = a
  wall(k, s, p, at(a.from), { tops: a.crown, bands })
  wall(k, s, at(a.to), q, { tops: a.crown, bands, phase: a.to })
  if (a.tops > a.crown) side(k, s, p, q, { tops: a.tops, bands, base: a.crown, items })
  const n = 12,
    mid = (a.from + a.to) / 2,
    r = (a.to - a.from) / 2
  const curve = (i: number, over = 0): Vec2 => {
    const t = (2 * i) / n - 1,
      rise = a.crown - a.spring - 0.06
    return [mid + t * (r + over), a.spring + (rise + over) * (0.84 * Math.sqrt(Math.max(0, 1 - t * t)) + 0.16 * (1 - Math.abs(t)))] // prettier-ignore
  }
  k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
    const brick = bands.find((b) => a.crown - 0.05 < b[0])![1],
      under = flat(a.ring ?? ashlar, 0.72)
    const quad = (points: Point[], c: Coat, uv: Vec2[]) => face(k, points, c, uv)
    for (let i = 0; i < n; i++) {
      const [b, c] = [curve(i), curve(i + 1)]
      quad([[...b, 0], [...c, 0], [c[0], a.crown, 0], [b[0], a.crown, 0]], brick, [b, c, [c[0], a.crown], [b[0], a.crown]]) // prettier-ignore
      quad([[...c, 0], [...b, 0], [...b, -a.deep], [...c, -a.deep]], under, [[c[0], 0], [b[0], 0], [b[0], a.deep], [c[0], a.deep]]) // prettier-ignore
      if (!a.ring) continue
      const [d, e] = [curve(i, 0.24), curve(i + 1, 0.24)],
        o = 0.03
      quad([[...b, o], [...c, o], [...e, o], [...d, o]], flat(a.ring), [b, c, e, d]) // prettier-ignore
      quad([[...d, o], [...e, o], [...e, 0], [...d, 0]], flat(a.ring, 0.9), [[d[0], 0], [e[0], 0], [e[0], o], [d[0], o]]) // prettier-ignore
    }
    const jamb = flat(a.ring ?? ashlar, 0.8)
    for (const [x, t] of [
      [a.from, 1],
      [a.to, -1],
    ] as const) {
      const [f, b] = t > 0 ? [0, -a.deep] : [-a.deep, 0]
      quad([[x, a.low - 0.2, f], [x, a.low - 0.2, b], [x, a.spring, b], [x, a.spring, f]], jamb, [[0, a.low], [a.deep, a.low], [a.deep, a.spring], [0, a.spring]]) // prettier-ignore
      if (a.ring)
        k.box(x - t * 0.12, (a.low - 0.2 + a.spring) / 2, 0.005, 0.24, a.spring - a.low + 0.2, 0.05, a.ring)
    }
  })
}

/** A row of the same fitting at several places on the wall. */
export const row = (places: number[], item: (x: number) => Item) => places.map(item)
export { coat, dim, face, flat, shaded, sheet }
