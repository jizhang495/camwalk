import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import type { Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// w262265299. Follow the rim, cut-through and low western banks in
// the September 2026 council views and the 1 m EA returns on TL4060.
// The coarse terrain cannot be excavated. Keep the bowl drain just
// above it, raising the surrounding deck to recover the measured depth.
export const yaw = Math.atan2(-7.4, 22)
export const skate = frameAt([-178.63, -3403.59], yaw)
type Point = Floor['corners'][number]
const ground = (u: number, v: number) => terrainHeight(...skate(u, v)) + 0.042
export function at(u: number, v: number, y = ground(u, v)): Point {
  const [x, z] = skate(u, v)
  return [x, y, z]
}
export const rim = 8.935,
  basin = 7.784
export const skateFloors: Floor[] = []
function floor(a: Point, b: Point, c: Point, d: Point) {
  skateFloors.push({ way: 'orchard-skate', corners: [a, b, c, d], rails: 0 })
}

// The lip opens west towards the shared runout. The outer boundary
// follows the mapped perimeter, with an apron for the stepped approach.
const back = -6.7
export const side: Vec2[] = [
  [back, -7.3],
  [1.63, -7.49],
  [4.96, -2.94],
  [5.66, 0.72],
  [5, 3.79],
  [2.73, 5.82],
  [0.08, 7.35],
]
export const outline: Vec2[] = [
  [-16.26, 13.05],
  [0.08, 13.73],
  ...side.slice(1).reverse(),
  [-21.94, -7.3],
  [-24.28, -6.4],
  [-25.57, -4.91],
  [-26.01, 6.63],
]
const octagon: Vec2[] = [...side, [back, 7.35]]
// Sample the open side more closely on either side of the runout, so
// both shoulders still ease down into the shallow centre of the bank.
const runout = [7.35, 5.1, 3.15, 1.48, 0.025, -1.43, -3.04, -5.02]
const rays = octagon.flatMap(([x, z], j) => {
  const [u, v] = octagon[(j + 1) % octagon.length]
  const n = [4, 3, 3, 3, 2, 2, 3, runout.length][j]
  return Array.from({ length: n }, (_, i) => {
    const a = x + ((u - x) * i) / n,
      b = x === back && u === back ? runout[i] : z + ((v - z) * i) / n
    const dx = a + 0.305,
      dz = b - 0.472
    const r = Math.hypot(dx / 3.86, dz / 4.013)
    const shoulder = dx < 0 ? Math.min(1, Math.max(0, (Math.abs(dz / r) - 0.55) / 1.826)) : 1
    const y = basin + (rim - basin) * shoulder
    const ring = (radius: number, fraction: number) =>
      at(-0.305 + (dx * radius) / r, 0.472 + (dz * radius) / r, basin + (y - basin) * fraction)
    return {
      a,
      b,
      edge: at(a, b, y),
      strip: [
        // Near-equal areas keep short facets out of the walking mesh
        // while resolving the tighter curve near the coping.
        ring(0.35, 0),
        ring(0.59, 0.151),
        ring(0.757, 0.421),
        ring(0.888, 0.706),
        ring(1, 1),
        at(a, b, y),
      ],
    }
  })
})

export const coping = rays.map((r) => r.strip[4])
export const paintedBank = rays.slice(14, 18).map(({ strip }) => strip.slice(1, 5))
export const drain = at(-0.305, 0.472, basin)
for (const [i, { strip }] of rays.entries()) {
  const next = rays[(i + 1) % rays.length].strip
  if (i % 2 === 0) floor(drain, rays[(i + 2) % rays.length].strip[0], next[0], strip[0])
  for (let j = 1; j < strip.length; j++) floor(strip[j - 1], next[j - 1], next[j], strip[j])
}

// Two flights beside a smooth bank. Their visible treads straddle the
// straight support planes that the walker and camera use.
export const approach = [
  [7.35, rim],
  [9.07, 8.288],
  [9.92, 8.288],
  [11.64, 7.641],
  [13.051, 7.641],
]
export const stairLeft = -4.69,
  stairRight = -2.211
const sill = [back, stairLeft, stairRight, 0.08]
export const treads = new Set<Floor>()
for (let i = 1; i < approach.length; i++) {
  const [z, y] = approach[i - 1],
    [v, h] = approach[i]
  for (let j = 1; j < sill.length; j++) {
    const x = sill[j - 1],
      u = sill[j]
    floor(at(x, z, y), at(x, v, h), at(u, v, h), at(u, z, y))
    if (j === 2 && h !== y) treads.add(skateFloors[skateFloors.length - 1])
  }
}
const bank = rays
  .filter((r) => r.a === back)
  .map((r) => [r.b, r.edge[1]])
  .sort(([a], [b]) => a - b)
bank.push(...approach.slice(1))
for (let j = 1; j < bank.length; j++) {
  const [z, y] = bank[j - 1],
    [v, h] = bank[j]
  floor(at(-9.39, z), at(-9.39, v), at(back, v, h), at(back, z, y))
}

// Rounded banks on each side of the western run and the shorter
// rollers by the open entrance. Each strip fans down to the apron.
export const banks = [
  [-20.47, -1.56, 2.113, 3.473, 0.942],
  [-15.35, -1.6, 2.028, 3.302, 0.872],
  [-13.62, 3.387, 1.494, 1.519, 0.434],
  [-16.464, 8.279, 2.687, 2.522, 1.026],
]
for (const [q, [x, z, w, d, h]] of banks.entries()) {
  const n = q === 2 ? 10 : 12
  const row = (i: number) => {
    const t = (i * Math.PI * 2) / n,
      du = Math.cos(t),
      dv = Math.sin(t)
    const k = q === 2 ? 1 : Math.pow(du ** 6 + dv ** 6, -1 / 6)
    const ramp = (r: number, lift: number) => {
      const u = x + r * du * w * k,
        v = z + r * dv * d * k
      return at(u, v, ground(u, v) + lift * h)
    }
    if (q === 2) return [ramp(0.46, 1), ramp(0.779, 0.299), ramp(1, 0)]
    return [ramp(0.278, 1), ramp(0.463, 0.767), ramp(0.799, 0.171), ramp(1, 0)]
  }
  for (let i = 0; i < n; i++) {
    const a = row(i),
      b = row(i + 1)
    if (i % 2 === 0) floor(at(x, z, ground(x, z) + h), row(i + 2)[0], b[0], a[0])
    for (let j = 1; j < a.length; j++) floor(a[j - 1], b[j - 1], b[j], a[j])
  }
}

export const lamps = [skate(-21.44, -7.79), skate(2.527, 6.529)]
export const ledge = [skate(0.08, 7.35), skate(0.08, 13.051)]
export const timber = [
  skate(-25.99, 6.61),
  skate(-25.71, -4.92),
  skate(-24.28, -6.4),
  skate(-21.94, -7.3),
  skate(...side[0]),
]
export const thicket = [
  skate(-22.44, 8.66),
  skate(-27.31, 6.83),
  skate(-26.95, -5.04),
  skate(-22.06, -8.49),
  skate(1.471, -8.634),
]
export const rail = [skate(stairLeft, 7.35), skate(stairLeft, 11.64)]
export const wall = [skate(stairRight, 7.111), skate(stairRight, 11.947)]
export default {
  bounds: [-209, -3422, -172, -3390],
  walls: [
    ['boundary', [...timber, ...side.slice(1).map(([u, v]) => skate(u, v))], 0.139, 1.346],
    ['thicket', thicket, 1.934, 2.566],
    ['ledge', ledge, 0.207, 0.671],
    ['handrail', rail, 0.071, 0.763],
    ['graffiti', wall, 0.169, 0.94],
  ],
  solids: lamps.map((p, i) => ['light-' + i, post(p, 0.148), 8.16]),
  // Canopy groups in the EA first returns and the council overhead
  // view. Estimate the newer heights against the lighting columns.
  trees: [
    [-175, -3413, 8.94, 4.21],
    [-182, -3417, 6.51, 4.61],
    [-188, -3419, 6.9, 4.46],
    [-193, -3418, 8.8, 3.54],
    [-199, -3420, 7.74, 4.84],
    [-203, -3423, 9.65, 4.51],
    [-209, -3410, 6.44, 4.85],
    [-204, -3409, 6.91, 4.01],
    [-211, -3408, 8.48, 3.44],
  ],
} satisfies PlacePlan
