import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { gauged, lining } from './bridgeLaneParts'
import { coat } from './homeFinish'
import { pitch, plate, type Point } from './magdaleneRiver'
import type { Axes } from './quaysidePlan'
import { outline, type Hole } from './quaysideParts'
import { along } from './wallFrame'

// Walls, windows and roofs shared by the Tram Depot, the Tram Shed, 1 Dover
// Street, Anastasia House, Eastings, Adam & Eve Court, Garden Court and the
// east end of Brandon Court. Painters work in the frame of a wall: X from its
// left end as seen from outside, Y above the foundation and +Z outdoors.
//
// Brick, render, slates and tiles written as gault, clay, render, slates and
// tiles give the colour as it looks in a photograph. `tinted` divides out the
// colour of the scan. All other finishes go to the kit as they are.
export const gault = 'gault:#b9ab89',
  gaultDark = 'gault:#9f9274',
  red = 'clay:#97614c',
  black = 'enamel:#1f1f20',
  iron = 'metal:#242424',
  brown = 'matte:#54362a',
  white = '#efeee9',
  slate = 'slates:#7c7e82',
  tile = 'tiles:#7c5748',
  gold = '#d9b45a',
  darkGlass = 'glass:#2f3840',
  lead = 'metal:#8d9499',
  blue = 'clay:#4d4f58',
  sill = 'stone:#cfc6b4'
export const sides = [-1, 1]
export const box = (l: number, low: number, r: number, high: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]

const kinds: Record<string, string> = {
  gault: 'gault',
  clay: 'brick',
  render: 'render',
  slates: 'slate',
  tiles: 'plain',
}
/** The finish of the kit under a colour as seen. */
export function scanOf(finish: string) {
  const [kind, hex] = finish.split(':')
  return kinds[kind] ? coat(kinds[kind] + ':' + hex).tint : finish
}
/** Draw loose faces in a colour as seen, which can be brighter than the scan. */
export function tinted(k: Kit, finish: string, paint: (tint: string) => void) {
  const [kind, hex] = finish.split(':')
  if (!kinds[kind]) return paint(finish)
  const { tint, gain, scale, turn = 0 } = coat(kinds[kind] + ':' + hex)
  const plain = k.tri,
    own = Object.hasOwn(k, 'tri')
  const [c, s] = [scale * Math.cos(turn), scale * Math.sin(turn)]
  k.tri = (a, b, d, colour, uv) =>
    plain.call(
      k,
      a,
      b,
      d,
      colour,
      scale === 1
        ? uv
        : (uv ?? [a, b, d].map(([x, y]): Vec2 => [x, y])).map(([u, v]): Vec2 => [u * c - v * s, u * s + v * c]),
      [gain, gain, gain]
    )
  try {
    paint(tint)
  } finally {
    if (own) k.tri = plain
    else delete (k as { tri?: Kit['tri'] }).tri
  }
}

/** A block of brick or render that stands out from a wall. Its back and foot are left open. */
export function block(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  finish: string
) {
  const [l, r, low, high, back, front] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2]
  tinted(k, finish, (tint) => {
    const quad = (a: Point, b: Point, c: Point, e: Point, uv: Vec2[]) => {
      k.tri(a, b, c, tint, [uv[0], uv[1], uv[2]])
      k.tri(a, c, e, tint, [uv[0], uv[2], uv[3]])
    }
    quad([l, low, front], [r, low, front], [r, high, front], [l, high, front], box(l, low, r, high))
    quad([r, low, front], [r, low, back], [r, high, back], [r, high, front], box(r, low, r + d, high))
    quad([l, low, back], [l, low, front], [l, high, front], [l, high, back], box(l - d, low, l, high))
    quad([l, high, front], [r, high, front], [r, high, back], [l, high, back], box(l, high, r, high + d))
  })
}

export type Light = Hole & {
  /** Panes across and up. */
  cols?: number
  rows?: number
  /** Casements between thicker posts. */
  leaves?: number
  /** Thicker rails, as shares of the height. */
  rails?: number[]
  paint?: string
  glass?: string
  /** Bricks on end over the opening, or none. */
  head?: string
  high?: number
  ledge?: string | false
  /** How far the frame stands back. */
  deep?: number
  rim?: number
  /** Something else than a window. */
  fill?: (k: Kit, o: Light) => void
}

/** Height of a head that may be segmental, U metres along the wall. */
function headAt({ x, sill, w, h, arch = 0 }: Hole, u: number) {
  if (!arch) return sill + h
  const R = (w * w) / 8 / arch + arch / 2
  return sill + h - R + Math.sqrt(Math.max(0, R * R - (u - x) ** 2))
}

/** Painted frame with glass and glazing bars in an opening. */
export function glaze(k: Kit, o: Light) {
  const { x, sill: foot, w, h, arch = 0, cols = 1, rows = 1, leaves = 1, rails = [] } = o,
    { paint = white, glass = darkGlass, deep = 0.12, rim = 0.06 } = o
  const z = -deep,
    ring = outline(o),
    iw = w - 2 * rim,
    ih = h - 2 * rim
  plate(k, ring, [], glass, z + 0.004)
  const inner = outline({ x, sill: foot + rim, w: iw, h: ih, arch: arch * 0.94 })
  plate(k, ring, [inner], paint, z + 0.045)
  lining(k, inner, z + 0.045, z + 0.004, paint)
  const upright = (u: number, wide: number, thick: number) => {
    const top = headAt(o, u) - rim * 0.6
    k.box(u, (foot + rim + top) / 2, z + thick / 2, wide, top - foot - rim, thick, paint)
  }
  const level = (y: number, high: number, thick: number) => k.box(x, y, z + thick / 2, iw, high, thick, paint)
  for (let i = 1; i < leaves; i++) upright(x + (i / leaves - 0.5) * iw, 0.075, 0.06)
  for (let i = 1; i < cols * leaves; i++)
    if (i % cols) upright(x + (i / cols / leaves - 0.5) * iw, 0.024, 0.032)
  for (let j = 1; j < rows; j++) level(foot + rim + (ih * j) / rows, 0.024, 0.03)
  for (const t of rails) level(foot + h * t, 0.065, 0.055)
}

/** A wall of any outline, cut round its openings, each lined and filled. */
export function walling(k: Kit, ring: Vec2[], tint: string, lights: Light[] = []) {
  const cuts = lights.map(outline)
  tinted(k, tint, (scan) => {
    plate(k, ring, cuts, scan)
    lights.forEach((o, i) => lining(k, cuts[i], 0, -(o.deep ?? 0.12), scan))
  })
  lights.forEach((o) => {
    const { head } = o
    if (head) tinted(k, head, (scan) => gauged(k, o, scan, o.high ?? 0.23))
    // Its top lies a little over the brick of the opening.
    if (o.ledge) k.box(o.x, o.sill - 0.032, 0.03, o.w + 0.16, 0.08, 0.16, o.ledge)
    ;(o.fill ?? glaze)(k, o)
  })
}

export type DoorStyle = {
  leaves?: number
  paint?: string
  /** Where the glass begins, as a share of the height below the arch. */
  glass?: number
  /** Cut through the timber backing where a room sits behind the glazing. */
  pane?: string
  cols?: number
  rows?: number
  /** Long pull handles, or small knobs. */
  pull?: boolean
}
/** Boarded or glazed doors that fill an opening. */
export function doors(
  k: Kit,
  o: Hole & { deep?: number },
  { leaves = 1, paint = black, glass = 0.45, pane, cols = 2, rows = 3, pull = false }: DoorStyle = {}
) {
  const { x, sill: foot, w, h, arch = 0 } = o,
    z = -(o.deep ?? 0.12),
    top = foot + h - arch,
    each = (w - 0.12) / leaves,
    high = top - foot
  const apertures: Vec2[][] = []
  if (arch) k.box(x, top - 0.03, z + 0.04, w - 0.02, 0.09, 0.08, paint)
  for (const s of sides) k.box(x + s * (w / 2 - 0.03), foot + high / 2, z + 0.045, 0.06, high, 0.09, paint)
  for (let i = 0; i < leaves; i++) {
    const c = x + (i - (leaves - 1) / 2) * each,
      cut = foot + high * glass
    for (const s of sides)
      k.box(c + s * (each / 2 - 0.045), foot + high / 2, z + 0.03, 0.08, high - 0.02, 0.05, paint)
    for (const [y, t] of [
      [foot + 0.1, 0.18],
      [cut, 0.12],
      [top - 0.1, 0.1],
    ])
      k.box(c, y, z + 0.03, each - 0.16, t, 0.05, paint)
    if (cut - foot > 0.5)
      k.box(c, (foot + cut) / 2 + 0.02, z + 0.015, each - 0.3, cut - foot - 0.42, 0.024, paint)
    const [low, tall] = [cut + 0.06, top - 0.21 - cut]
    const half = (each - 0.17) / 2
    if (pane) apertures.push(box(c - half, low, c + half, low + tall))
    k.box(c, low + tall / 2, z + 0.012, each - 0.17, tall, 0.016, pane ?? darkGlass)
    for (let j = 1; j < cols; j++)
      k.box(c + (j / cols - 0.5) * (each - 0.17), low + tall / 2, z + 0.026, 0.022, tall, 0.018, paint)
    for (let j = 1; j < rows; j++)
      k.box(c, low + (tall * j) / rows, z + 0.026, each - 0.17, 0.022, 0.018, paint)
    const hand = leaves > 1 && i % 2 === 0 ? 1 : -1
    if (pull)
      k.rod(
        c + hand * (each / 2 - 0.08),
        foot + 0.95,
        z + 0.1,
        c + hand * (each / 2 - 0.08),
        foot + 1.75,
        z + 0.1,
        0.016,
        'metal:#c9a24a',
        6
      )
    else k.box(c + hand * (each / 2 - 0.05), foot + 1.02, z + 0.075, 0.035, 0.12, 0.05, 'metal:#b3935a')
  }
  plate(k, outline(o), apertures, paint, z)
}

/** Each wall of a ring from left to right, with the foot of its brickwork and the ground before it. */
export function eachWall(
  k: Kit,
  site: Feature,
  ring: Vec2[],
  paint: (w: number, i: number, base: number, ground: (x: number, out?: number) => number) => void
) {
  const level = foundationLevel(site)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      w = length(a, b)
    if (w < 0.05) return
    const [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
    const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
    const ground = (x: number, out = 0.35) =>
      k.scope === 'building' ? 0 : walkHeight(a[0] + u * x - v * out, a[1] + v * x + u * out) - level
    along(k, a, b, () => paint(w, i, base, ground))
  })
}

/** Roof planes from rings of points in a frame, as [along, into, height]. */
export function slopes(k: Kit, f: Axes, rings: Point[][], tint: string) {
  tinted(k, tint, (scan) => {
    for (const ring of rings)
      pitch(
        k,
        ring.map(([s, d, y]): Point => {
          const [x, z] = f.map([s, d])
          return [x, y, z]
        }),
        scan
      )
  })
}

/** Half-round tiles along a hip or ridge. */
export function crest(k: Kit, f: Axes, a: Point, b: Point, tint = 'matte:#55524f', r = 0.085) {
  const [[x, z], [u, v]] = [f.map([a[0], a[1]]), f.map([b[0], b[1]])]
  k.rod(x, a[2], z, u, b[2], v, r, tint, 6)
}

/** Gutter on a painted board, just below the edge of a roof. */
export function gutter(k: Kit, w: number, y: number, out = 0.22, paint = iron, ends = out) {
  k.box(w / 2, y - 0.02, out, w + 2 * ends, 0.1, 0.11, paint)
  k.box(w / 2, y - 0.06, out / 2, w + 2 * ends - 0.1, 0.07, out, paint)
}

/**
 * A plain gabled roof over a rectangle in a frame, with deep verges, and the
 * triangles of brick below them. The ridge runs along S or along D.
 */
export function gabled(
  k: Kit,
  f: Axes,
  [l, near, r, far]: [number, number, number, number],
  run: 's' | 'd',
  eaves: number,
  ridge: number,
  { roof, brick, verge = brown, over = 0.35 }: { roof: string; brick: string; verge?: string; over?: number }
) {
  const turn = ([a, b, y]: Point): Point => (run === 's' ? [a, b, y] : [b, a, y])
  const [a0, a1, b0, b1] = run === 's' ? [l, r, near, far] : [near, far, l, r]
  const mid = (b0 + b1) / 2,
    fall = (ridge - eaves) / (mid - b0),
    low = eaves - over * fall
  slopes(
    k,
    f,
    [
      [
        [a0 - over, b0 - over, low],
        [a1 + over, b0 - over, low],
        [a1 + over, mid, ridge],
        [a0 - over, mid, ridge],
      ],
      [
        [a1 + over, b1 + over, low],
        [a0 - over, b1 + over, low],
        [a0 - over, mid, ridge],
        [a1 + over, mid, ridge],
      ],
    ].map((ring) => ring.map((p) => turn(p as Point))),
    roof
  )
  const at = (a: number, b: number, y: number): Point => {
    const [s, d] = turn([a, b, y]),
      [x, z] = f.map([s, d])
    return [x, y, z]
  }
  for (const [a, s] of [
    [a0, -1],
    [a1, 1],
  ]) {
    // Brick of the gable, just inside the end wall.
    const p = f.map(turn([a, b0, 0]).slice(0, 2) as Vec2),
      q = f.map(turn([a, b1, 0]).slice(0, 2) as Vec2)
    along(k, p, q, (w) =>
      walling(
        k,
        [
          [0, eaves - 0.02],
          [w, eaves - 0.02],
          [w / 2, ridge - 0.03],
        ],
        brick
      )
    )
    const e = a + s * over
    for (const [b, out] of [
      [b0, -1],
      [b1, 1],
    ]) {
      const [x, y, z] = at(e, b + out * over, low - 0.06),
        [X, Y, Z] = at(e, mid, ridge - 0.06),
        flat = Math.hypot(X - x, Z - z)
      k.at((x + X) / 2, (y + Y) / 2, (z + Z) / 2, Math.atan2(z - Z, X - x), () =>
        k.box(0, 0, 0, Math.hypot(flat, Y - y), 0.2, 0.05, verge, 0, 0, Math.atan2(Y - y, flat))
      )
    }
  }
}
