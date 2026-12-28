import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { at, bearing, laid, type Spot } from './groveJudgeParts'
import { stationsOf } from './madingleyRoad'
import type { P3 } from './placeParts'
import { st } from './places/plans/fitzwilliamStreet'
import { clearance, localFootway, ramp, roadSection } from './roadSection'

// Christopher Hilton, 30 April 2017, https://www.geograph.org.uk/photo/5824437
// Estimated radius, pink stone at the drop and paving up to the splayed door.
// Distances run east from the join of w369785840 and w3993097. The latter is
// stored westbound, so use its actual fitted kerbs for both the walk and paint.
const street = roadSection(region.roads.find((f) => f.id === 'w3993097')!, 0)
const join = clearance + ramp
const bends = street.bends!.map((t) => street.d * (1 - t)).reverse()
type Edge = (inset: number, y: number) => P3
const ground = ([x, y, z]: P3): Spot => [x, z, y]

/** A strip between two sections, from the road towards the buildings. */
function band(k: Kit, north: boolean, a: P3, b: P3, c: P3, d: P3, finish: string, uv?: Vec2[]) {
  const [p, q, r, s] = north ? [a, d, c, b] : [a, b, c, d]
  const [u, v, w, x] = north && uv ? [uv[0], uv[3], uv[2], uv[1]] : (uv ?? [])
  k.tri(p, q, r, finish, uv && [u, v, w])
  k.tri(p, r, s, finish, uv && [u, w, x])
}

export function streetCorner(k: Kit, north: boolean) {
  const side = north ? 1 : -1
  const section =
    (s: number): Edge =>
    (inset, y) =>
      street.point(1 - s / street.d, side * (street.half + inset), y)
  // Exact cut across the Trumpington kerb, runnel and flags in coreRoads.
  const start: Vec2 = north ? [182.0803, 416.5052] : [184.5461, 419.2286]
  const cut: Edge = (n, y) =>
    north ? [start[0] + 0.056 * n, y, start[1] - 1.464 * n] : [start[0] + 1.401 * n, y, start[1] + 0.0185 * n]
  // A cubic return between the two oblique end cuts. Both paint strokes
  // start on the same mitre and follow wider radii than the stone lip.
  const [ax, az] = north ? [0.6, 0.69] : [-0.22, -0.23]
  const [bx, bz] = north ? [-0.81, 0.82] : [-1.24, 0.75]
  // The tight end turns furthest in the first half metre.
  const last = 10
  const fraction = (i: number) => (i / last) * (0.5 + (0.5 * i) / last)
  const end = section(0)
  const edge: Edge[] = Array.from({ length: last + 1 }, (_, i) => (n, y) => {
    const t = fraction(i),
      r = 1 - t
    const [x, , z] = cut(n, y),
      [X, , Z] = end(n, y)
    const outward = Math.max(0, -n) * (north ? 0.7 : 2)
    const curve = (p: number, q: number, a: number, b: number) =>
      p * r * r * (1 + 2 * t) + q * t * t * (1 + 2 * r) + 3 * t * r * (a * (1 + outward) * r + b * t)
    return [curve(x, X, ax, bx), y, curve(z, Z, az, bz)]
  })
  const approach = [0, bends[0], clearance, join]
  edge.push(...approach.slice(1).map(section))
  const length = stationsOf(
    edge.map((e): Vec2 => {
      const [x, , z] = e(0, 0)
      return [x, z]
    })
  )
  const u = length.map((d) => street.d - join + length.at(-1)! - d)
  // Meet the full-width end of the existing ramp. A cut through the
  // middle would leave a gap where the crossfall changes on its diagonal.
  const tie = edge.length - 1
  const lip = edge.map((e, i) => {
    if (!i) return cut(0, 0.029)
    if (i === tie) return e(0, 0.03)
    return e(0, north ? (i < last ? 0.006 : 0.02) : 0.027)
  })
  const cap = edge.map((e, i) =>
    i ? e(0.17, lip[i][1] + (i === tie ? (0.036 * 0.17) / localFootway : 0)) : cut(0.2, 0.046)
  )
  const course = north ? 0.2 : 0.8
  terrain(k, () => {
    for (let i = 0; i < edge.length - 1; i++) {
      const j = i + 1
      const lo = edge[i](0, -0.015),
        hi = j === tie ? lip[j] : edge[j](0, -0.015)
      const ends: [number, number, number] = [u[i], u[j], course]
      const stone = i ? 'stone:#867e75' : 'stone:#b7b2a9'
      if (north) k.groundWall(lip[i], lo, hi, lip[j], stone, ends)
      else k.groundWall(lo, lip[i], lip[j], hi, stone, ends)
      // Continue the 17 mm chamfer from Trumpington into the first stone.
      const top = i ? lip[i] : cut(0.017, 0.046)
      if (!i) {
        if (north) k.tri(lip[i], lip[j], top, stone)
        else k.tri(lip[i], top, lip[j], stone)
      }
      const v = course + top[1],
        w = course + lip[j][1]
      band(k, north, top, cap[i], cap[j], lip[j], north && i && i < last ? 'stone:#bc9b88' : 'stone:#b2ada3', [
        [u[i], v],
        [u[i], v + 0.17],
        [u[j], w + 0.17],
        [u[j], w],
      ])
      band(
        k,
        north,
        edge[i](-0.145, -0.003),
        edge[i](0, -0.003),
        edge[j](0, -0.003),
        edge[j](-0.145, -0.003),
        'asphalt:#91897e'
      )
    }
    // Two courses meeting the same joints and crossfall as raisedFootway.
    const back = approach.map((s) => section(s)(localFootway, s === join ? 0.066 : north ? 0.022 : 0.032))
    for (let i = 0; i < back.length - 1; i++) {
      const j = last + i,
        a = u[j] + (north ? 0 : 0.86),
        b = u[j + 1] + (north ? 0 : 0.86)
      band(k, north, cap[j], back[i], back[i + 1], cap[j + 1], 'pavement:#cbc5b9', [
        [a, -0.021],
        [a, 1.139],
        [b, 1.139],
        [b, -0.021],
      ])
    }
    // Continue the double yellows from the mitre, then follow every bend.
    const run = [...edge, ...bends.slice(1).map(section)]
    for (let s = bends.at(-1)!; s < 117; s += 19) run.push(section(Math.min(s + 19, 117)))
    for (const inset of [0.31, 0.445]) {
      const paint = (i: number, shift: number) =>
        run[i](-inset + shift + 0.065 * Math.max(0, 1 - fraction(i)), i ? -0.003 : 0.001)
      for (let i = 0; i < run.length - 1; i++) {
        const yellow = i < last ? 'marking:#d7b653' : 'marking:#bfa452'
        band(k, north, paint(i, -0.025), paint(i, 0.025), paint(i + 1, 0.025), paint(i + 1, -0.025), yellow)
      }
    }
  })
  const wall: Spot[] = north
    ? [
        [183.57, 413.68, 0.022],
        [182.222, 412.81, 0.035],
        [182.1202, 415.4655, 0.043],
      ]
    : [
        [187.88, 419.2725, 0.036],
        [185.541, 419.2417, 0.043],
      ]
  const door = section(0)(localFootway, north ? 0.022 : 0.032)
  // Close both ends of Hobson's Conduit under the paved return.
  const [X, Z, y] = wall.at(-1)!
  const [x, , z] = cap[0]
  terrain(k, () => {
    if (north) k.groundWall(cap[0], [x, -0.04, z], [X, -0.04, Z], [X, y, Z], 'stone:#ada798')
    else k.groundWall([x, -0.04, z], cap[0], [X, y, Z], [X, -0.04, Z], 'stone:#ada798')
  })
  if (!north) {
    // The 3.8 m link ends inside the turn. Bridge the triangular gap over
    // its dropped paving (−15 mm) and below both carriageways (−9/−8 mm).
    const kerb = lip.slice(0, last + 1).map(([x, , z]): Vec2 => [x, z])
    laid(k, at([...kerb, st(0, 0), st(-4.5, 1.25)], -0.011), 'asphalt:#c6c1b7', -Math.PI / 2)
  }
  laid(
    k,
    [...cap.slice(0, last + 1).map(ground), ground(door), ...wall],
    'flags:#d2c4ae',
    bearing(st(0, 0), st(0, 1))
  )
}
