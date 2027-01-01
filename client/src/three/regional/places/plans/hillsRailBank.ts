import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7171006
// South-east along the first segment of w4678116, then out to the railway.
// The EA 1 m ground falls away much faster than the 16 m playing surface.
// Keep the earth and thorn cover below the walk separate from the deck.
export const bankYaw = -Math.atan2(18.8, 8.6)
export const bank = frameAt([1208.2, 1499.4], bankYaw)
// Follow the inside of the bend in the pavement beyond the first chord.
export const shoulder = (u: number) => 6.41 + 0.048 * Math.max(0, u - 20.68)
export const slope: [along: number, toe: number, crest: number][] = [
  [11.7, 11.8, 15.27],
  [16.3, 16.9, 15.15],
  [22, 21.4, 14.98],
  [27, 22.1, 14.82],
  [31, 17.3, 14.65],
]

// Estimate the steelwork from the view between the near scrub and Indigo.
// The portal crosses all four tracks square to the nearest running line.
// The three masts stand beyond the fence along w311689660.
export const steelYaw = Math.atan2(46.8, -104.9)
export const portal = frameAt([1197.92, 1523.34], steelYaw)
export const span = 16.1
export const lineYaw = -Math.atan2(67.1, -32.1)
export const track = frameAt([1175.5, 1541.5], lineYaw)
export const masts = [-1.2, 22, 74]

const solids: NonNullable<PlacePlan['solids']> = [
  ['near', plot(portal(0, 0), steelYaw, 0.52, 0.61), 5.5],
  ['far', plot(portal(span, 0), steelYaw, 0.52, 0.61), 6.32],
]
for (const [i, u] of masts.entries()) solids.push(['mast-' + i, plot(track(u, 2.9), lineYaw, 0.25, 0.29), 8.8])
for (let i = 1; i < slope.length; i++) {
  const [a, r] = slope[i - 1]
  const [b, s] = slope[i]
  solids.push([
    'bank-' + i,
    [bank(a, shoulder(a)), bank(b, shoulder(b)), bank(b, s - 0.6), bank(a, r - 0.6)],
    4,
    'ground',
  ])
}
export default { bounds: [1139, 1511, 1216, 1610], solids } satisfies PlacePlan
