import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import {
  door,
  lintel,
  opening,
  sash,
  sill,
  slope,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { dim, face, panel, shaded, sheet, type Coat, type Point } from './homeFinish'

// Walls with doors on the pavement, segmental arches, courses of coloured
// brick and hipped roofs for the corner buildings and the newer houses round
// Catharine Street, Sedgwick Street and Cavendish Place.

/** Paint a building on a front from A to B, left to right from the street, which no edge of its outline follows. */
export function onLine(k: Kit, site: Feature, a: Vec2, b: Vec2, paint: (s: Site) => void) {
  const yaw = yawOf(a, b),
    [c, n] = [Math.cos(yaw), Math.sin(yaw)],
    level = foundationLevel(site),
    street = k.scope === 'district'
  const map = (x: number, z: number): Vec2 => [a[0] + x * c + z * n, a[1] - x * n + z * c]
  const local = ([x, z]: Vec2): Vec2 => [(x - a[0]) * c - (z - a[1]) * n, (x - a[0]) * n + (z - a[1]) * c]
  k.at(a[0], 0, a[1], yaw, () =>
    paint({
      site,
      ring: site.points.map(local),
      width: length(a, b),
      map,
      local,
      grade: (x, z) => (street ? walkHeight(...map(x, z)) - level : 0),
      foot: (p, q) => (street ? wallFooting(map(...p), map(...q), level, -0.16) : -0.02),
    })
  )
}

export type Item = {
  from: number
  to: number
  /** Height of the sill. Doors without one stand on the ground outside. */
  low?: number
  top: number
  deep?: number
  /** Rise of a segmental head below `top`. */
  arch?: number
  /** Colour of painted reveals. */
  lining?: string
  /** `head` is the coat of the wall round the opening. */
  paint: (k: Kit, o: Opening, head: Coat) => void
}
type Face = {
  tops: number | Vec2[]
  bands: Bands
  items?: Item[]
  phase?: number
  base?: number
  /** Height of the door sills over the pavement. */
  rise?: number
}
/** Wall from P to Q, left to right as seen from outside, with its openings and their fittings. */
export function side(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  { tops, bands, items = [], phase = 0, base, rise = 0.03 }: Face,
  fittings?: (w: number) => void
) {
  const long = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [dx, dz] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const ops = items.map((o) => {
    const at = (o.from + o.to) / 2
    const low = o.low ?? s.grade(p[0] + dx * at - dz * 0.35, p[1] + dz * at + dx * 0.35) + rise
    return opening(at, o.to - o.from, low, o.top, o.deep ?? 0.1, o.lining)
  })
  wall(k, s, p, q, { tops, bands, ops, phase, base }, (w) => {
    ops.forEach((o, i) => {
      const { arch, paint } = items[i],
        head = bands.find((b) => o.top - 0.05 < b[0])![1]
      if (arch) segment(k, o, arch, head)
      paint(k, o, head)
    })
    fittings?.(w)
  })
}

const arcOf = ({ x, w, top }: Opening, rise: number, over = 0) => {
  const r = (w * w) / (8 * rise) + rise / 2,
    half = Math.asin(w / 2 / r)
  return (t: number): Vec2 => {
    const a = -half + 2 * half * t
    return [x + (r + over) * Math.sin(a), top - r + (r + over) * Math.cos(a)]
  }
}
/** Closes the corners over a segmental head which rises to the top of its opening. */
function segment(k: Kit, o: Opening, rise: number, coat: Coat) {
  const n = 8,
    at = arcOf(o, rise),
    under = shaded(coat, 0.5)
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i / n), at((i + 1) / n)]
    face(
      k,
      [
        [...a, 0],
        [...b, 0],
        [b[0], o.top, 0],
        [a[0], o.top, 0],
      ],
      coat,
      [a, b, [b[0], o.top], [a[0], o.top]]
    )
    face(
      k,
      [
        [...b, 0],
        [...a, 0],
        [...a, -o.deep],
        [...b, -o.deep],
      ],
      under,
      [
        [b[0], 0],
        [a[0], 0],
        [a[0], o.deep],
        [b[0], o.deep],
      ]
    )
  }
}
/** Bricks on end round a segmental head. */
export function archBricks(k: Kit, o: Opening, rise: number, coat: Coat, high = 0.215, joint = '#b8ab95') {
  const inner = arcOf(o, rise),
    outer = arcOf(o, rise, high),
    n = 10,
    out = 0.006
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [inner(i / n), inner((i + 1) / n), outer((i + 1) / n), outer(i / n)]
    face(
      k,
      [a, b, c, d].map(([x, y]): Point => [x, y, out]),
      coat,
      [
        [a[1], a[0]],
        [b[1], b[0]],
        [c[1], c[0]],
        [d[1], d[0]],
      ]
    )
  }
  const count = Math.round(o.w / 0.076)
  for (let i = 0; i <= count; i++) {
    const [a, b] = [inner(i / count), outer(i / count)],
      e = 0.0045
    k.tri([a[0] - e, a[1], out + 0.003], [a[0] + e, a[1], out + 0.003], [b[0] + e, b[1], out + 0.003], joint)
    k.tri([a[0] - e, a[1], out + 0.003], [b[0] + e, b[1], out + 0.003], [b[0] - e, b[1], out + 0.003], joint)
  }
}
/** Bricks on end in a level row. */
export function soldiers(
  k: Kit,
  from: number,
  to: number,
  y: number,
  coat: Coat,
  { high = 0.215, joint = '#b8ab95', out = 0.004 }: { high?: number; joint?: string; out?: number } = {}
) {
  panel(k, from, to, y, y + high, out, coat)
  const n = Math.max(1, Math.round((to - from) / 0.075))
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n
    sheet(k, x - 0.0045, x + 0.0045, y, y + high, out + 0.004, joint)
  }
}
/** Level course on the face of a wall, proud of it by `out`. */
export function course(k: Kit, from: number, to: number, low: number, top: number, coat: Coat, out = 0.004) {
  panel(k, from, to, low, top, out, coat)
  if (out < 0.02) return
  const ledge = (y: number, by: number) =>
    face(
      k,
      [
        [from, y, y === top ? out : 0],
        [to, y, y === top ? out : 0],
        [to, y, y === top ? 0 : out],
        [from, y, y === top ? 0 : out],
      ],
      shaded(coat, by),
      [
        [from, 0],
        [to, 0],
        [to, out],
        [from, out],
      ]
    )
  ledge(top, 1)
  ledge(low, 0.5)
  for (const [x, t] of [
    [from, -1],
    [to, 1],
  ] as const)
    k.at(x, 0, t < 0 ? 0 : out, (t * Math.PI) / 2, () => panel(k, 0, out, low, top, 0, shaded(coat, 0.85)))
}

/**
 * Piece of roof over any corners in one plane, with the courses level. `eaves` is
 * the height at which the courses start.
 */
export const plane = (k: Kit, s: Site, paint: Coat, eaves: number, ...corners: Point[]) =>
  slope(k, s, corners, paint, eaves)

/** Ground beside the house in its own frame, finished `up` above the terrain. */
export function ground(k: Kit, up: number, finish: string, ...ring: Vec2[]) {
  if (k.scope === 'building') return
  const area = ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
  terrain(k, () => k.convexGround(area > 0 ? ring.slice().reverse() : ring, up, finish))
}

/** Outlet pipe with its shoe and brackets. */
export function downpipe(k: Kit, x: number, low: number, top: number, z = 0.07, tint = '#26282a', r = 0.04) {
  k.cyl(x, (low + top) / 2, z, r, r, top - low, tint, 8)
  for (const y of [low + 0.3, (low + top) / 2, top - 0.25]) k.box(x, y, z - 0.03, 2.7 * r, 0.045, 0.07, tint)
  k.box(x, low + 0.05, z + 0.05, 2 * r, 0.08, 0.1, dim(tint, 0.9))
}

// Windows and doors of the older corner houses, in the manner of the terraces beside them.
const headWhite = '#eceae2'
/** Sash between a painted head and sill. */
export const oldSash = (
  at: number,
  w: number,
  low: number,
  top: number,
  { lights = 1, plain = false }: { lights?: number; plain?: boolean } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    sash(k, o, { frame: '#efece2', lights })
    if (!plain) lintel(k, o, headWhite, 0.22, 0.1, 0)
    sill(k, o, plain ? '#b8ae9c' : '#e4e1d6')
  },
})
/** Three sashes side by side under one head. */
export const wideSash = (at: number, w: number, low: number, top: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    const side = w * 0.24,
      mid = w - 2 * side
    sash(k, { ...o, w: mid }, { frame: '#efece2' })
    for (const t of [-1, 1]) {
      sash(k, { ...o, x: o.x + (t * (mid + side)) / 2, w: side }, { frame: '#efece2' })
      k.box(o.x + (t * mid) / 2, (low + top) / 2, -0.045, 0.09, top - low, 0.09, '#efece2')
    }
    lintel(k, o, headWhite, 0.24, 0.1, 0)
    sill(k, o, '#e4e1d6')
  },
})
/** Panelled door under a light and a painted head. */
export const oldDoor = (at: number, w: number, top: number, tint: string): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.12,
  paint: (k, o) => {
    door(k, o, { paint: tint, frame: '#efece2', over: 0.34, kind: 'panels', step: '#a9a397' })
    lintel(k, o, headWhite, 0.22, 0.1, 0)
  },
})
