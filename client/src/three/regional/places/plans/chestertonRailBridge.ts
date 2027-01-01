import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Segments replaced when the raised railway is available.
export const bridgeRails: Record<string, number> = {
  w4276086: 0,
  w208455524: 0,
  w34563343: 0,
  w311690087: 4,
  w3693992: 18,
  w208455499: 0,
}

// Local +X follows the Fen Line north. The measured chords are 1.15 m
// east of the centre of w4276086 and w208455524. Allow for the skew of
// the river and both paths beneath. EA 1 m surfaces TL4560, OSM Dec 2026.
export const origin: Vec2 = [2653.55, -1781.9]
export const yaw = Math.atan2(42.65, 14.05)
const map = frameAt(origin, yaw)
export const skew = 0.5
export const centre = 1.15
export const half = 4.6
export const bed = 5.39

// Station, track centre, half the track spacing, half the earthwork
// width, top of ballast. Bury the rail head just under the existing rail
// at the join. End the north slope before the level crossing on Fen Road.
export type Bank = [s: number, n: number, offset: number, toe: number, y: number]
export const south: Bank[] = [
  [-61.27, -2.3, 2.01, 4.14, 1.54],
  [-43, -1.48, 2.02, 5.45, 2.95],
  [-16, 0.3, 2.03, 6.4, 4.72],
  [-5, centre, 2.03, 5.25, bed],
]
export const north: Bank[] = [
  [49, centre, 2.03, 5.25, bed],
  [67, 0.54, 2, 6.6, 4.07],
  [80, -0.23, 1.94, 5.53, 3.13],
  [91, -0.508, 1.881, 4.02, 2.26],
]

const solids: NonNullable<PlacePlan['solids']> = []
for (const [name, bays] of [
  ['south', south],
  ['north', north],
] as const) {
  for (let i = 1; i < bays.length; i++) {
    const [s, n, , r, y] = bays[i - 1],
      [t, m, , w, h] = bays[i]
    solids.push([
      name + i,
      [map(s, n - r), map(t, m - w), map(t, m + w), map(s, n + r)],
      Math.max(h, y) - 1.8,
      'ground',
    ])
  }
}

// Keep the front faces over two metres from the centre of the towpath
// w586715859 and the Chisholm Trail Jetty w38503098. No walking floor or
// new entrance to the railway. The river and bank paths pass underneath.
export const seats = [
  [0.77, -5],
  [38.72, 49],
] as const
for (const [i, [s, t]] of seats.entries()) {
  const a = centre - 5.25,
    b = centre + 5.25
  solids.push([
    'abutment' + i,
    [map(s + a * skew, a), map(t, a), map(t, b), map(s + b * skew, b)],
    4.16,
    'ground',
  ])
}
export default { bounds: [2627, -1888, 2692, -1722], solids } satisfies PlacePlan
