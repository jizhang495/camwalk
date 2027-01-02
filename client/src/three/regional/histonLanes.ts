import type { Vec2 } from '../../geo'
import { roadStencil } from '../roadStencil'
import { paintPosts } from './kerbPosts'
import type { Place } from './placePainters'
import { strip } from './ruralParts'

// South from Blackhall Road. The 2016 and 2017 views predate the 2021
// improvements. Use the 2022 markings and surveyed cycle bypasses.
// https://www.geograph.org.uk/photo/7188249
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/histon-road
// Cross sections at bends and the three boarding islands. Metres east
// and west of the axis to the inner edges of the cycle strips. Widths
// are estimates. The bypasses follow w993329358, w993329350 and
// w993329349 around each stop, merging at road level at either end.
// Keep the game traffic on the original axis, clear of the bus line.
const profiles = [
  // z, east cycle strip, west cycle strip, east edge of traffic
  [-2908.2, 3.36, 3.5, 3.36],
  [-2886.7, 3.53, 3.5, 3.53],
  [-2851.2, 3.55, 3.5, 3.55],
  [-2828.6, 5.91, 3.5, 5.91],
  [-2660.4, 5.91, 3.5, 5.91],
  [-2646.2, 7.6, 3.5, 5.91],
  [-2639.2, 8.3, 3.5, 5.91],
  [-2631.4, 8.3, 3.5, 5.91],
  [-2625.1, 6.89, 3.5, 5.91],
  [-2612, 5.91, 3.5, 5.91],
  [-2561.3, 5.35, 3.5, 5.35],
  [-2530.7, 5.76, 3.5, 5.76],
  // Narrowest point past Roseford. Bring the cycle strip into the
  // outer part of the inbound lane, clear of footway w969274106.
  [-2484.9, 3.73, 3.5, 5.19],
  [-2438.4, 3.73, 3.5, 5.19],
  [-2398, 5.91, 3.5, 5.91],
  [-2362.5, 5.91, 3.5, 5.91],
  [-2341.6, 3.5, 3.5, 3.5],
  [-2298.8, 3.5, 3.5, 3.5],
  [-2292.5, 3.5, 3.88, 3.5],
  [-2283.1, 3.5, 5.29, 3.5],
  [-2277.1, 3.5, 5.28, 3.5],
  [-2273.1, 3.79, 5.29, 3.5],
  [-2265.8, 4.83, 3.57, 3.5],
  [-2257.3, 5.34, 3.5, 3.5],
  [-2246.6, 5.73, 3.5, 3.5],
  [-2239.2, 3.95, 3.5, 3.5],
  [-2230.8, 3.5, 3.5, 3.5],
  [-2029.1, 3.5, 3.5, 3.5],
]
const west = [
  [-2832.5, -2824.3],
  [-2629.1, -2621.6],
  [-2560.5, -2554.1],
  [-2368.8, -2359.3],
  [-2345.9, -2337.2],
]
const east = [
  [-2796, -2791.2],
  [-2720.5, -2713.1],
  [-2544.5, -2535.8],
  [-2122.8, -2115.3],
  [-2083, -2078.4],
]
const crossings = [
  [-2681.8, -2677.7],
  [-2223.6, -2219.4],
]
const white = 'marking:#d9d7ce'
const stone = 'stone:#b8b4aa'
const within = (z: number, limits: number[][]) => limits.some(([a, b]) => z >= a && z < b)
const paint = 'marking:#c1a15f'

export const histonLanes: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  // The three separately mapped paths are drawn with their islands.
  if (f.tags.highway === 'cycleway') return
  const [a, b] = [f.points[i], f.points[i + 1]]
  const dz = b[1] - a[1]
  // A common east-west cross-section at each station keeps the
  // ten differently aligned ways joined even at the island noses.
  const road = {
    ...section,
    point(t: number, r: number, h: number): [number, number, number] {
      return [a[0] + t * (b[0] - a[0]) - r, h, a[1] + t * dz]
    },
  }
  const cuts = [a[1], b[1]]
  for (const z of [...profiles.map((p) => p[0]), ...west.flat(), ...east.flat(), ...crossings.flat()])
    if (z > a[1] && z < b[1]) cuts.push(z)
  cuts.sort((x, y) => x - y)
  for (let j = 1; j < cuts.length; j++) {
    const lo = cuts[j - 1],
      hi = cuts[j],
      z = (lo + hi) / 2
    const n = profiles.findIndex((row) => row[0] > z),
      p = profiles[n - 1],
      q = profiles[n]
    const edge = (index: number, t: number) => p[index] + ((q[index] - p[index]) * (t - p[0])) / (q[0] - p[0])
    const at = (t: number) => (t - a[1]) / dz
    function band(l: number | Vec2, r: number | Vec2, tint: string, y: number) {
      strip(k, road, l, r, tint, y, at(lo), at(hi))
    }
    function dash(l: number, r: number, tint: string, y: number, period: number, on: number) {
      for (let s = Math.floor(lo / period) * period; s < hi; s += period) {
        const start = Math.max(lo, s),
          end = Math.min(hi, s + on)
        if (end > start) strip(k, road, l, r, tint, y, at(start), at(end))
      }
    }
    const carriage: Vec2 = [-edge(3, lo), -edge(3, hi)]
    const motor: Vec2 = [Math.max(-edge(1, lo), carriage[0]), Math.max(-edge(1, hi), carriage[1])]
    band(motor, 3.5, 'asphalt:#969699', -0.006)
    const crossing = within(z, crossings)
    if (!crossing) dash(-0.048, 0.048, white, 0.003, 6, 2.22)
    if (z >= -2851.2 && z < -2362.5) {
      if (z < -2828.6 || within(z, east)) dash(-3.03, -2.86, white, 0.003, 2.4, 1.2)
      else if (!crossing) band(-3.03, -2.86, white, 0.003)
    }
    for (const side of [-1, 1]) {
      const index = side < 0 ? 1 : 2
      const pair = (back: number): Vec2 => [side * (edge(index, lo) + back), side * (edge(index, hi) + back)]
      const width = side < 0 ? 1.5 : 1.65
      band(pair(0), pair(width), side > 0 ? 'asphalt:#cca397' : 'asphalt:#b9786f', -0.004)
      const island =
        side > 0 ? z >= -2298.8 && z < -2257.3 : (z >= -2660.4 && z < -2612) || (z >= -2277.1 && z < -2230.8)
      const turn = within(z, side > 0 ? west : east)
      const aingers = side > 0 && z >= -2368.8 && z < -2359.3
      if (!turn && !crossing) {
        band(pair(width), pair(width + 0.15), stone, 0.004)
        band(pair(width - 0.056), pair(width), 'asphalt:#655f5d', 0)
        if (z >= -2612 && z < -2298.8) band(pair(width + 0.15), pair(width + 1.18), 'asphalt:#b4aca5', -0.03)
      } else if (turn) {
        const r = side * (edge(index, z) + width)
        dash(r - 0.05, r + 0.05, 'marking:#cecac1', 0.006, 1.04, 0.65)
      }
      if (island) {
        // Level boarding apron between the running lane and the
        // mapped cycleway. Foot access crosses its dropped rear kerb.
        const face: Vec2 = side < 0 ? carriage : [3.5, 3.5]
        const inset = (d: number): Vec2 => [face[0] - side * d, face[1] - side * d]
        band(face, pair(0), 'asphalt:#b8afa5', 0)
        band(face, inset(0.13), stone, 0.005)
        band(inset(0.22), inset(0.29), paint, 0.005)
        band(pair(0), pair(-0.12), stone, 0.005)
        continue
      }
      if (crossing || (turn && !aingers)) continue
      if (side > 0 || z <= -2530.7 || z >= -2398) band(pair(-0.052), pair(0.052), white, 0.004)
      for (const delta of [0.15, 0.27]) band(pair(-delta), pair(-delta - 0.048), paint, 0.002)
      if (aingers) {
        band(pair(width), 9.2, 'asphalt:#b1aca5', -0.002)
        band(9.2, 10.58, 'herringbone:#b98976', 0.002)
      }
    }
    for (const [back, pos] of [
      [6.56, -2435.7],
      [7.15, -2422.1],
      [8.08, -2411.9],
      [9.53, -2400.2],
      [9.73, -2391.1],
      [9.68, -2378.3],
      [9.85, -2370],
    ]) {
      const l = Math.max(lo, pos - 1.45),
        r = Math.min(hi, pos + 1.45)
      if (l < r) strip(k, road, -5.29, -back, 'asphalt:#b3a9a1', -0.027, at(l), at(r))
    }
    // Keep the stencils in the coloured strips and clear of the crossings.
    for (const side of [-1, 1]) {
      const positions =
        side > 0
          ? [-2872, -2803, -2737, -2646, -2571, -2446, -2388, -2329, -2244, -2181, -2097]
          : [-2868, -2781, -2706, -2643, -2522, -2400, -2326, -2256, -2173, -2092]
      for (const s of positions) {
        if (s < lo || s >= hi) continue
        const [x, , v] = road.point(at(s), side * (edge(side < 0 ? 1 : 2, s) + 0.78), 0)
        const yaw = Math.atan2(-dz, b[0] - a[0])
        k.at(x, 0, v, yaw + (side > 0 ? Math.PI : 0), () => roadStencil(k, true, 0.003))
      }
    }
  }
  paintPosts(k, f.id, i)
}
