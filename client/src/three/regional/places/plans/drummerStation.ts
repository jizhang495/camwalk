import type { Vec2 } from '../../../../geo'
import { drummerBusGuards } from '../../drummerBerths'
import { drummerTrees } from '../../drummerTrees'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Drummer Street, N Chadwick, 3 October 2020. https://www.geograph.org.uk/photo/6922945
// From vertex 2 of w3986786, in metres parallel to w465404852. Positive
// r goes towards Christ's Pieces. Keep the public path at r20.2 clear.
export const yaw = Math.atan2(31.6, -49.5)
export const at = frameAt([470.2, -119.2], yaw)
export const kerbR = (s: number) => 13.3 + 0.01 * (s - 13.2)
export const kerbAt = (s: number) => at(s, kerbR(s))

// The five pairs of masts span the surveyed 49.2 m length. Estimate
// the breaks in the rear screens and the individual boarding gates.
export const start = 13.2,
  pitch = 12.3,
  end = start + 4 * pitch
export const masts = Array.from({ length: 5 }, (_, i) => start + i * pitch)
export const bays = Array.from({ length: 8 }, (_, i) => start + ((i + 0.5) * pitch) / 2)
export const postR = (s: number) => kerbR(s) + 4.5
export const rearOffset = 10.7
export const backR = (s: number) => kerbR(s) + rearOffset
export const railR = (s: number) => kerbR(s) + 1.18
export const seatR = (s: number) => backR(s) - 0.33
// Short silver-framed return to the right of the first mast. Keep the
// gate into the covered walk open between the two, clear of w196737894.
export const southScreen = start - 2.52
const solids: NonNullable<PlacePlan['solids']> = []
solids.push(['return', boxAt(at(southScreen, postR(southScreen)), yaw, 1.72, 0.14), 2.22])
for (const [i, s] of masts.entries()) solids.push([`mast-${i}`, boxAt(at(s, postR(s)), yaw, 0.42, 0.32), 8.9])

const walls: NonNullable<PlacePlan['walls']> = []
export const screens: Vec2[] = []
for (const [i, s] of bays.entries()) {
  const a = i === 0 ? start : s - pitch / 4 + 0.73,
    b = i === bays.length - 1 ? end : s + pitch / 4 - 0.73
  screens.push([a, b])
  walls.push([`screen-${i}`, [at(a, backR(a)), at(b, backR(b))], 0.08, 2.85])
  solids.push([`gate-${i}`, boxAt(at(s - 1.15, postR(s - 1.15)), yaw, 2.66, 0.12), 2.18])
  solids.push([`seat-${i}`, boxAt(at(s, seatR(s)), yaw, 2.02, 0.54), 0.85])
  solids.push([`rail-${i}`, boxAt(at(s - 1.38, railR(s - 1.38)), yaw, 2.1, 0.09), 0.99])
}

export default {
  bounds: [397, -204, 485, -113],
  ways: ['w3986786'],
  trees: drummerTrees,
  solids: [...solids, ...drummerBusGuards],
  walls,
} satisfies PlacePlan
