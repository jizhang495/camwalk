import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  block,
  dim,
  flat,
  lid,
  mullioned,
  on,
  onFacet,
  panel,
  rim,
  sheet,
  sides,
  skirt,
  slope,
  splay,
  spread,
  stoneLights,
  white,
  type Coat,
  type Point,
} from './defrevilleParts'
import { area, clip, heightAt, type Plane } from './homePlan'

// Shopfronts, timber oriels, stone bays, roofs and stacks of the buildings
// round Mitcham's Corner. They stand in the plan frame of defrevilleParts:
// u runs along the front from the left as seen from the street, v into the plot.
const both = [-1, 1]
export const lead = '#8d9294',
  dark = '#26282a'

/** Work in the plan frame of a front which starts at this corner of the map. */
export function onFront(k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) {
  k.at(x, 0, z, yaw, paint)
}

/** A plane which climbs into the plot from the wall a to b, seen from outside. */
export function climb(a: Vec2, b: Vec2, y: number, pitch: number): Plane {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const [p, q] = [(-(b[1] - a[1]) / l) * pitch, ((b[0] - a[0]) / l) * pitch]
  return [p, q, y - p * a[0] - q * a[1]]
}
const less = (p: Plane, q: Plane): Plane => [p[0] - q[0], p[1] - q[1], p[2] - q[2]]
const place = (plane: Plane, p: Vec2, lift = 0): Point => [p[0], heightAt(plane, p) + lift, -p[1]]

/** Slates over a convex outline. Wherever two planes meet, the lower one shows. */
export function pitched(k: Kit, region: Vec2[], planes: Plane[], cover: Coat) {
  const outline = area(region) > 0 ? region : region.slice().reverse()
  planes.forEach((plane, i) => {
    let part = outline
    planes.forEach((other, j) => {
      if (i !== j && part.length) part = clip(part, less(other, plane))
    })
    if (part.length > 2) slope(k, part.map((p) => place(plane, p)), cover)
  })
}
/** Height of such a roof over a point of the plan. */
export const roofAt = (planes: Plane[], p: Vec2) => Math.min(...planes.map((plane) => heightAt(plane, p)))

/** Boarded eaves and a gutter along the wall a to b. `over` is how far the slates reach out. */
export function eavesOn(k: Kit, a: Vec2, b: Vec2, y: number, over: number, tint = dark, board = '#d8d4c8') {
  on(k, a, b, (l) => {
    k.box(l / 2, y - 0.02, over / 2, l, 0.03, over, dim(board, 0.7))
    k.box(l / 2, y + 0.03, over + 0.045, l, 0.1, 0.1, tint)
  })
}

/** A square stack with oversailing courses. The pots stand in one row along its longer side. */
export function chimney(
  k: Kit,
  {
    u,
    v,
    foot,
    top,
    brick,
    red = brick,
    pots,
    tint = '#b9a27c',
    high = 0.5,
    bands = [],
  }: {
    u: Vec2
    v: Vec2
    foot: number
    top: number
    brick: Coat
    red?: Coat
    pots: number
    tint?: string | string[]
    high?: number
    bands?: number[]
  }
) {
  const grown = (by: number): [Vec2, Vec2] => [
    [u[0] - by, u[1] + by],
    [v[0] - by, v[1] + by],
  ]
  block(k, u, v, [foot, top - 0.42], brick)
  block(k, ...grown(0.05), [top - 0.425, top - 0.34], red)
  block(k, ...grown(0.1), [top - 0.345, top - 0.12], brick)
  block(k, ...grown(0.05), [top - 0.125, top], { ...brick, gain: brick.gain * 0.6 })
  for (const y of bands) block(k, ...grown(0.012), [y, y + 0.08], red)
  const long = u[1] - u[0] > v[1] - v[0]
  const tints = Array.isArray(tint) ? tint : [tint]
  for (let i = 0; i < pots; i++) {
    const t = (i + 0.5) / pots
    const x = long ? u[0] + (u[1] - u[0]) * t : (u[0] + u[1]) / 2,
      z = long ? (v[0] + v[1]) / 2 : v[0] + (v[1] - v[0]) * t
    // No two pots in these photographs have quite the same height.
    const h = high * [1, 0.86, 1, 0.94, 1.16][i % 5],
      paint = tints[i % tints.length]
    k.cyl(x, top + h / 2 - 0.02, -z, 0.1, 0.13, h, paint, 8)
    k.cyl(x, top + h - 0.04, -z, 0.125, 0.125, 0.08, paint, 8)
    k.cyl(x, top + h + 0.004, -z, 0.08, 0.08, 0.004, '#191716', 8)
  }
}

/** Plastic or metal casement in a square opening: lights side by side, some with a vent over them. */
export function casement(
  k: Kit,
  x: number,
  low: number,
  w: number,
  top: number,
  {
    lights = 2,
    frame = white,
    z = -0.08,
    vents = [] as number[],
    vent = 0.3,
  }: { lights?: number; frame?: string; z?: number; vents?: number[]; vent?: number } = {}
) {
  const h = top - low,
    y = (low + top) / 2,
    t = 0.065
  k.box(x, y, z + 0.005, w - 0.04, h - 0.04, 0.02, 'glass:#384350')
  for (const s of both) {
    k.box(x + s * (w / 2 - t / 2), y, z + 0.03, t, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.028, w - 2 * t, t, 0.066, frame)
  }
  for (let i = 1; i < lights; i++) k.box(x + (i / lights - 0.5) * w, y, z + 0.03, 0.085, h - 2 * t, 0.068, frame)
  for (const i of vents) {
    const mid = x + ((i + 0.5) / lights - 0.5) * w
    k.box(mid, top - h * vent, z + 0.034, w / lights - 0.05, 0.075, 0.07, frame)
  }
}

export type Shop = {
  /** From and to along the wall. */
  at: Vec2
  /** Level of the pavement at the door, underside and height of the fascia. */
  floor?: number
  head: number
  board?: number
  paint: string
  fascia?: string
  /** Height and finish of the wall under the glass. */
  stall?: number
  riser?: string
  lights?: number
  /** Height of the bar under the top lights, and the panes across each of them. */
  transom?: number
  small?: number
  door?: { at: number; w?: number; tint?: string; deep?: number; solid?: boolean }
  /** Steel shutter, rolled down over glass and door. */
  shutter?: string
  /** Sun blind over the front, and how far it reaches out. */
  blind?: [tint: string, out: number]
  pier?: number
  pierTint?: string
  room?: string
  cornice?: string
  /** Replace the standard goods in each window. The glass is at z = -0.09 m. */
  display?: (k: Kit, left: number, right: number) => void
  seed?: number
}
const goods = ['#b9a184', '#7f8f87', '#c7c0ae', '#8b6f58', '#5f6d78', '#b58a62', '#d6d1c4', '#6e5b4c']

/** A shopfront with a shallow room behind clear glass. Its fascia is left blank. */
export function shopfront(k: Kit, s: Shop) {
  const { at, head, paint, stall = 0.5, lights = 2, transom = 0, small = 1, door, seed = 0 } = s
  const floor = s.floor ?? 0,
    board = s.board ?? 0.6,
    pier = s.pier ?? 0.16,
    fascia = s.fascia ?? paint,
    room = s.room ?? '#7c7468'
  const [l, r] = at,
    mid = (l + r) / 2,
    w = r - l
  const back = -1.15,
    glass = -0.09,
    foot = floor + stall
  // Boards of the fascia, with its cornice and a strip of lead on top.
  k.box(mid, head + board / 2, 0.03, w, board, 0.16, fascia)
  k.box(mid, head + 0.03, 0.075, w, 0.05, 0.13, s.cornice ?? paint)
  k.box(mid, head + board + 0.05, 0.075, w + 0.04, 0.11, 0.26, s.cornice ?? paint)
  k.box(mid, head + board + 0.115, 0.07, w + 0.06, 0.02, 0.3, lead)
  for (const x of [l + pier / 2, r - pier / 2]) {
    const tint = s.pierTint ?? paint
    k.box(x, (floor - 0.2 + head) / 2, -0.03, pier, head - floor + 0.2, 0.2, tint)
    k.box(x, floor + 0.12, 0.005, pier + 0.03, 0.32, 0.22, tint)
  }
  if (s.shutter) {
    const wide = w - 2 * pier
    k.box(mid, (floor + head) / 2, -0.06, wide, head - floor, 0.04, s.shutter)
    const n = Math.floor((head - floor) / 0.12)
    for (let i = 0; i < n; i++) k.box(mid, floor + 0.07 + i * 0.12, -0.034, wide, 0.018, 0.02, dim(s.shutter, 0.8))
    for (let i = 1; i < lights; i++) k.box(l + pier + (wide * i) / lights, (floor + head) / 2, -0.03, 0.07, head - floor, 0.05, dim(s.shutter, 0.9))
    return
  }
  // The room: back, sides, ceiling, and the floor of the window.
  k.box(mid, (floor + head) / 2, back, w, head - floor + 0.3, 0.05, room)
  k.box(mid, head + 0.02, back / 2, w, 0.05, -back, '#d9d5c8')
  k.box(mid, floor + 0.02, back / 2, w, 0.06, -back, '#6d6257')
  for (const x of [l + 0.06, r - 0.06]) k.box(x, (floor + head) / 2, back / 2, 0.06, head - floor + 0.2, -back - 0.1, dim(room, 0.8))
  k.box(mid, head - 0.05, -0.55, w * 0.7, 0.03, 0.12, 'light:#fff0cf')
  const half = (door?.w ?? 0.92) / 2
  const spans: Vec2[] = []
  let from = l + pier
  if (door) {
    if (door.at - half - from > 0.25) spans.push([from, door.at - half])
    from = door.at + half
  }
  if (r - pier - from > 0.25) spans.push([from, r - pier])
  const total = spans.reduce((sum, [a, b]) => sum + b - a, 0)
  spans.forEach(([a, b], j) => {
    const x = (a + b) / 2,
      long = b - a,
      n = Math.max(1, Math.round((lights * long) / total))
    if (stall > 0.08) {
      k.box(x, (floor - 0.2 + foot) / 2, -0.03, long, stall + 0.2, 0.18, s.riser ?? dim(paint, 0.9))
      k.box(x, foot, 0, long, 0.06, 0.26, paint)
    } else k.box(x, floor + 0.04, -0.06, long, 0.12, 0.12, paint)
    k.box(x, (foot + head) / 2, glass, long, head - foot, 0.008, 'plateGlass:#8ea2a9')
    k.box(x, head - 0.03, glass, long, 0.07, 0.09, paint)
    if (transom) k.box(x, transom, glass, long, 0.06, 0.09, paint)
    for (let i = 0; i <= n; i++) {
      const u = i === 0 ? a + 0.03 : i === n ? b - 0.03 : a + (long * i) / n
      k.box(u, (foot + head) / 2, glass, 0.055, head - foot, 0.1, paint)
      if (i === n || !transom) continue
      for (let m = 1; m < small; m++)
        k.box(a + (long * (i + m / small)) / n, (transom + head) / 2, glass, 0.028, head - transom, 0.06, paint)
    }
    if (s.display) return s.display(k, a, b)
    // A few plain goods in each window, so that it has some depth.
    for (let i = 0; i < n; i++) {
      const u = a + (long * (i + 0.5)) / n,
        g = seed + i + 3 * j
      const h = 0.35 + 0.16 * (g % 3)
      k.box(u, foot + h / 2, -0.55, Math.min(0.9, (long / n) * 0.62), h, 0.34, goods[g % 8])
      k.box(u - 0.12, foot + h + 0.14, -0.55, 0.2, 0.28, 0.2, goods[(g + 3) % 8])
      k.cyl(u + 0.18, foot + h + 0.12, -0.52, 0.07, 0.1, 0.24, goods[(g + 5) % 8], 8)
      if (g % 2) k.box(u, foot + 1.25, back + 0.06, Math.min(1, (long / n) * 0.7), 0.7, 0.04, goods[(g + 1) % 8])
    }
  })
  if (door) {
    const { at: x, tint = paint, deep = 0.35, solid } = door,
      z = -deep
    const top = Math.min(head - 0.05, floor + 2.12)
    for (const d of both) {
      k.box(x + d * (half - 0.03), (floor + head) / 2, z / 2 - 0.03, 0.06, head - floor, deep, paint)
      k.box(x + d * (half - 0.1), (floor + top) / 2, z, 0.11, top - floor, 0.05, tint)
    }
    k.box(x, floor + 0.16, z, 2 * half - 0.2, 0.3, 0.05, tint)
    k.box(x, top - 0.05, z, 2 * half - 0.1, 0.12, 0.05, tint)
    k.box(x, floor + 0.98, z, 2 * half - 0.2, 0.09, 0.05, tint)
    if (solid) k.box(x, (floor + top) / 2, z - 0.012, 2 * half - 0.2, top - floor, 0.03, tint)
    else k.box(x, (floor + top) / 2, z, 2 * half - 0.2, top - floor, 0.008, 'plateGlass:#7f949c')
    k.box(x, (top + head) / 2, z, 2 * half - 0.1, head - top, 0.01, 'glass:#46535c')
    k.box(x + half - 0.17, floor + 1.05, z + 0.045, 0.03, 0.26, 0.05, 'metal:#b9b4a6')
    k.box(x, floor - 0.03, z / 2 + 0.03, 2 * half, 0.1, deep + 0.12, '#a8a297')
  }
  if (s.blind) {
    const [tint, out] = s.blind
    const [y0, y1] = [head + 0.02, head - out * 0.42]
    slope(k, [[l + 0.05, y0, 0.1], [r - 0.05, y0, 0.1], [r - 0.05, y1, out], [l + 0.05, y1, out]], flat(tint))
    k.box(mid, y1 - 0.09, out, w - 0.1, 0.19, 0.012, tint)
    for (const x of [l + 0.05, r - 0.05])
      for (const d of both) {
        const ring: Point[] = [
          [x, y0, 0.1],
          [x, y1, out],
          [x, y1, 0.1],
        ]
        if (d > 0) k.tri(ring[0], ring[2], ring[1], dim(tint, 0.85))
        else k.tri(ring[0], ring[1], ring[2], dim(tint, 0.85))
      }
  }
}

/** Timber bay on the first floor, with a flat lead top. */
export function oriel(
  k: Kit,
  {
    x,
    half,
    front = half - 0.4,
    out = 0.5,
    low,
    top,
    lights = [1, 3, 1],
    frame = white,
    transom = 0.7,
    small = 1,
  }: {
    x: number
    half: number
    front?: number
    out?: number
    low: number
    top: number
    lights?: [number, number, number]
    frame?: string
    transom?: number
    small?: number
  }
) {
  const line = splay(x, half, front, out)
  sides(k, line, (l, i) => {
    mullioned(k, l, low, top, lights[i], { transom, frame, small, post: 0.07 })
    rim(k, l, low - 0.16, low, 0.05, frame)
    rim(k, l, top - 0.01, top + 0.17, 0.09, frame)
  })
  lid(k, line, low - 0.15, dim(frame, 0.7), true)
  const edge = spread(line, 0.13)
  sides(k, edge, (l) => k.box(l / 2, top + 0.185, -0.03, l + 0.03, 0.04, 0.07, lead))
  lid(k, edge, top + 0.2, lead)
}

export type Storey = { sill: number; head: number; panes?: [number, number] }
/**
 * Canted masonry bay through one or two floors. Each storey has stone piers and a stone band
 * over the glass, with brick between and a moulded top. Returns its line for a roof.
 */
export function stoneBay(
  k: Kit,
  {
    x,
    half = 1.35,
    front = 0.85,
    out = 0.75,
    base = -0.3,
    storeys,
    top,
    brick,
    stone,
    frame = white,
    teeth,
    wide = 1,
    pier = 0.16,
  }: {
    x: number
    half?: number
    front?: number
    out?: number
    base?: number
    storeys: Storey[]
    /** Top of the cornice. */
    top: number
    brick: Coat
    stone: string
    frame?: string
    /** Colour of the row of brick or stone blocks between the floors. */
    teeth?: string
    /** Windows side by side in the front. */
    wide?: number
    pier?: number
  }
): Vec2[] {
  const line = splay(x, half, front, out)
  sides(k, line, (l, i) => {
    let from = base
    storeys.forEach(({ sill, head, panes = [1, 1] }, j) => {
      panel(k, 0, l, from, sill - 0.13, 0, brick, i)
      rim(k, l, sill - 0.13, sill, 0.07, stone)
      stoneLights(k, l, sill, head, i === 1 ? wide : 1, { stone, pier: i === 1 ? pier : pier * 0.8, middle: 0.16, panes, frame })
      const up = head + (j === storeys.length - 1 ? top - head - 0.24 : 0.32)
      panel(k, 0, l, head, up, 0, flat(stone))
      if (j < storeys.length - 1) {
        rim(k, l, up - 0.02, up + 0.1, 0.08, stone)
        if (teeth) {
          const n = Math.max(2, Math.round(l / 0.17))
          for (let m = 0; m < n; m++) k.box(((m + 0.5) * l) / n, up + 0.42, 0.02, 0.08, 0.14, 0.07, teeth)
          k.box(l / 2, up + 0.53, 0.025, l + 0.04, 0.08, 0.09, teeth)
        }
      }
      from = up + 0.08
    })
    rim(k, l, top - 0.26, top - 0.13, 0.06, stone)
    rim(k, l, top - 0.14, top, 0.13, stone)
  })
  return line
}
/** Flat top of a bay. */
export function flatTop(k: Kit, line: Vec2[], y: number, tint = lead) {
  lid(k, spread(line, 0.1), y + 0.012, tint)
}
/** Slates against the wall over a bay of one storey. */
export function leanTop(k: Kit, line: Vec2[], y: number, rise: number, cover: Coat) {
  const low = spread(line, 0.2)
  const [a, b] = [line[0][0], line.at(-1)![0]]
  const high: Vec2[] = [
    [a + 0.35, 0.01],
    [(a + b) / 2 - 0.35, 0.01],
    [(a + b) / 2 + 0.35, 0.01],
    [b - 0.35, 0.01],
  ]
  skirt(k, low, y, high, y + rise, cover)
  sides(k, low, (l) => k.box(l / 2, y - 0.03, 0, l + 0.03, 0.08, 0.08, dark))
}

/** A dormer with a pitched roof, built from the main slope outward. X is across it. */
export function gabledDormer(
  k: Kit,
  {
    u,
    v,
    w,
    sill,
    eaves,
    ridge,
    pitch,
    cheek,
    cover,
    frame = white,
    lights = 1,
    board = frame,
  }: {
    u: number
    /** Its front, and the pitch of the slope behind it as height per metre. */
    v: number
    w: number
    sill: number
    eaves: number
    ridge: number
    pitch: number
    cheek: string
    cover: Coat
    frame?: string
    lights?: number
    board?: string
  }
) {
  const back = (y: number) => v + (y - sill) / pitch
  const h = w / 2
  for (const s of both) {
    // The cheeks run back until they meet the main roof.
    const p: Point[] = [
      [u + s * h, sill, -v],
      [u + s * h, sill, -v - 0.01],
      [u + s * h, eaves, -back(eaves)],
      [u + s * h, eaves, -v],
    ]
    const order = s > 0 ? p : p.slice().reverse()
    for (let i = 2; i < 4; i++) k.tri(order[0], order[i - 1], order[i], cheek)
    const over = 0.14,
      low = eaves - (over * (ridge - eaves)) / h
    slope(
      k,
      [
        [u, ridge, -v + 0.16],
        [u + s * (h + over), low, -v + 0.16],
        [u + s * (h + over), low, -back(low) - 0.05],
        [u, ridge, -back(ridge) - 0.05],
      ],
      cover
    )
  }
  k.at(u, 0, -v, 0, () => {
    k.tri([-h, eaves, 0], [h, eaves, 0], [0, ridge, 0], board)
    k.box(0, (sill + eaves) / 2, -0.06, w, eaves - sill, 0.06, cheek)
    casement(k, 0, sill + 0.06, w - 0.2, eaves - 0.02, { lights, frame, z: -0.03 })
    const turn = Math.atan2(ridge - eaves, h),
      l = Math.hypot(ridge - eaves, h) + 0.2
    for (const s of both) k.box((s * (h + 0.07)) / 2, (eaves + ridge) / 2 - 0.05, 0.15, l, 0.14, 0.04, board, 0, 0, -s * turn)
  })
}

/** Iron railing between two plan points, with a rail, spikes and stouter posts. */
export function spikes(k: Kit, a: Vec2, b: Vec2, foot: number, high: number, tint = '#202224') {
  on(k, a, b, (l) => {
    for (const y of [foot + 0.1, foot + high - 0.12]) k.box(l / 2, y, 0, l, 0.03, 0.03, tint)
    const n = Math.max(2, Math.round(l / 0.14))
    for (let i = 0; i <= n; i++) {
      const stout = i % 12 === 0 || i === n
      k.box((i * l) / n, foot + high / 2, 0, stout ? 0.045 : 0.018, high, stout ? 0.045 : 0.018, tint)
    }
  })
}

/** Paving between a wall and the public pavement, in plan points. */
export function apron(k: Kit, points: Vec2[], finish = 'flags:#b9b2a5') {
  if (k.scope === 'building') return
  const order = area(points) > 0 ? points : points.slice().reverse()
  terrain(k, () =>
    k.convexGround(
      order.map(([u, v]): Vec2 => [u, -v]),
      -0.014,
      finish
    )
  )
}

/** A wall in the plan whose foot follows a slope: brick below ground, in one flat piece. */
export function skirting(k: Kit, a: Vec2, b: Vec2, y: number, tint: string, z = 0.02) {
  on(k, a, b, (l) => sheet(k, 0, l, -0.5, y, z, tint))
}
export { onFacet }
