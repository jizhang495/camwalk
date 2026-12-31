import type { Vec2 } from '../../geo'
import type { CarBody } from '../life/vehiclePanels'

// Streets laid out by hand between their real fronts. A place is a distance
// along the mapped line and metres to its right. Figures only: the plans in
// places/plans/ and the route planner read this file, laidPavement.ts draws it.
export type Ruler = {
  long: number
  at: (s: number, right: number) => Vec2
  /** Direction along the street, for a kit frame whose X follows it. */
  yaw: (s: number) => number
}
export function ruler(points: Vec2[]): Ruler {
  const legs = points.slice(1).map((b, i) => {
    const [x, z] = points[i],
      d = Math.hypot(b[0] - x, b[1] - z)
    return { x, z, d, u: (b[0] - x) / d, v: (b[1] - z) / d }
  })
  const find = (s: number) => {
    let i = 0,
      from = 0
    while (i < legs.length - 1 && s > from + legs[i].d) from += legs[i++].d
    return { i, from }
  }
  function at(s: number, right: number): Vec2 {
    const { i, from } = find(s),
      { x, z, d, u, v } = legs[i]
    // Turn slowly through each bend, so that the kerbs keep their distance.
    const turn = (next: (typeof legs)[number] | undefined, t: number) =>
      next ? [u + (next.u - u) * t, v + (next.v - v) * t] : [u, v]
    const back = Math.max(0, 4 - (s - from)) / 8,
      on = Math.max(0, 4 - (from + d - s)) / 8
    const [p, q] = back ? turn(legs[i - 1], Math.min(0.5, back)) : turn(legs[i + 1], Math.min(0.5, on))
    const l = Math.hypot(p, q)
    return [x + u * (s - from) - (q / l) * right, z + v * (s - from) + (p / l) * right]
  }
  return {
    long: legs.reduce((sum, { d }) => sum + d, 0),
    at,
    yaw: (s) => {
      const { u, v } = legs[find(s).i]
      return Math.atan2(-v, u)
    },
  }
}

/** Metres to the right of the line by distance, straight between the entries. */
export type Offsets = [s: number, right: number][]
export function offsetAt(line: Offsets, s: number) {
  const i = Math.max(
    1,
    line.findIndex(([t]) => t >= s)
  )
  if (s > line[line.length - 1][0]) return line[line.length - 1][1]
  const [a, p] = line[i - 1],
    [b, q] = line[i]
  return p + ((q - p) * (Math.min(b, Math.max(a, s)) - a)) / (b - a)
}
/** One edge of a street, with a corner at every entry and every few metres between them. */
export function edge(street: Ruler, line: Offsets, from: number, to: number, out = 0): Vec2[] {
  const [low, high] = [Math.min(from, to), Math.max(from, to)]
  const stops = [low, ...line.map(([s]) => s).filter((s) => s > low + 0.6 && s < high - 0.6), high]
  const all = stops.flatMap((s, i) => {
    if (!i) return [s]
    const n = Math.max(1, Math.ceil((s - stops[i - 1]) / 6))
    return Array.from({ length: n }, (_, j) => stops[i - 1] + ((s - stops[i - 1]) * (j + 1)) / n)
  })
  const points = all.map((s) => {
    const right = offsetAt(line, s)
    return street.at(s, right + Math.sign(right) * out)
  })
  return from <= to ? points : points.reverse()
}

export type End = { street: Ruler; line: Offsets; s: number; towards: 1 | -1 }
/** Rounded kerb from one street into the next. `towards` points to the corner along each. */
export function corner(a: End, b: End, radius: number): Vec2[] {
  const ray = ({ street, line, s, towards }: End) => {
    const p = street.at(s, offsetAt(line, s)),
      q = street.at(s + towards * 0.8, offsetAt(line, s + towards * 0.8)),
      d = Math.hypot(q[0] - p[0], q[1] - p[1])
    return { p, u: (q[0] - p[0]) / d, v: (q[1] - p[1]) / d }
  }
  const [m, n] = [ray(a), ray(b)]
  const t = ((n.p[0] - m.p[0]) * n.v - (n.p[1] - m.p[1]) * n.u) / (m.u * n.v - m.v * n.u)
  const tip: Vec2 = [m.p[0] + m.u * t, m.p[1] + m.v * t]
  const reach = ([x, z]: Vec2) => Math.hypot(x - tip[0], z - tip[1])
  // Angle between both kerbs at the corner, then the run of the curve along each.
  const half = Math.acos(Math.max(-1, Math.min(1, m.u * n.u + m.v * n.v))) / 2,
    run = Math.min(radius / Math.tan(half), reach(m.p) * 0.98, reach(n.p) * 0.98),
    sweep = Math.PI - 2 * half,
    steps = Math.max(3, Math.ceil(sweep / 0.2))
  const away = run / Math.cos(half) / Math.hypot(m.u + n.u, m.v + n.v),
    [cx, cz] = [-(m.u + n.u) * away, -(m.v + n.v) * away]
  const curve = Array.from({ length: steps + 1 }, (_, i): Vec2 => {
    const [g, h] = [1 - i / steps, i / steps].map((w) => Math.sin(w * sweep) / Math.sin(sweep))
    return [
      tip[0] + cx + (-m.u * run - cx) * g + (-n.u * run - cx) * h,
      tip[1] + cz + (-m.v * run - cz) * g + (-n.v * run - cz) * h,
    ]
  })
  return [m.p, ...curve, n.p]
}

/**
 * Pavement from a kerb to the walls behind it. Seen from the street the kerb
 * runs from left to right, so that the ground behind it lies to its left.
 */
export type Pavement = {
  kerb: Vec2[]
  back: Vec2[]
  /** Direction of the slabs. */
  yaw: number
  finish?: 'flags' | 'tar'
  /** Where the kerb is dropped for a drive or a crossing. */
  drops?: Vec2[]
}

/** Beside a kerb, so many metres behind it. Less than zero stands on the road. */
export const behind = (street: Ruler, line: Offsets, s: number, back: number): Vec2 => {
  const right = offsetAt(line, s)
  return street.at(s, right + Math.sign(right) * back)
}

/** Direction for a thing at a kerb or wall, so that its local +Z faces the street. */
export const facing = (street: Ruler, line: Offsets, s: number) =>
  street.yaw(s) + (offsetAt(line, s) > 0 ? Math.PI : 0)

export type Corners = [Vec2, Vec2, Vec2, Vec2]
/** Outline of a box that faces along `yaw`, with its length along local X. */
export function boxAt([x, z]: Vec2, yaw: number, long: number, deep: number): Corners {
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  const at = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  return [at(-long / 2, -deep / 2), at(long / 2, -deep / 2), at(long / 2, deep / 2), at(-long / 2, deep / 2)]
}

export type ParkedCar = { at: Vec2; yaw: number; paint: number; body?: CarBody }
/** Cars at one kerb. They face along the line, or back if turned. */
export const parkedRow = (
  street: Ruler,
  line: Offsets,
  list: [s: number, paint: number, turned?: boolean, body?: CarBody][]
): ParkedCar[] =>
  list.map(([s, paint, turned, body]) => ({
    at: behind(street, line, s, -1.03),
    yaw: street.yaw(s) + (turned ? Math.PI : 0),
    paint,
    body,
  }))

/** Wheeled bin or bicycle: a place, then the direction of its local X. */
export type Thing = { at: Vec2; yaw: number; kind: number }
/** What a walker has to go round, for the plan of a place. */
export const solids = {
  cars: (list: ParkedCar[]) =>
    list.map(({ at, yaw }, i): [string, Corners, number] => ['car-' + i, boxAt(at, yaw, 4.4, 1.8), 1.45]),
  bins: (list: Thing[]) =>
    list.map(({ at, yaw }, i): [string, Corners, number] => ['bin-' + i, boxAt(at, yaw, 0.6, 0.74), 1.07]),
  bikes: (list: Thing[]) =>
    list.map(({ at, yaw }, i): [string, Corners, number] => ['bike-' + i, boxAt(at, yaw, 1.74, 0.42), 1.05]),
  posts: (name: string, list: Vec2[], size: number, height: number) =>
    list.map((p, i): [string, Corners, number] => [name + '-' + i, boxAt(p, 0, size, size), height]),
}
