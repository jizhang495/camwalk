import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Orchard Park West. A 12 m shelter by the 24 m westbound platform.
// The positions use the 2.6 to 2.8 m roof returns in the Environment
// Agency TL4060 survey and the aerial view. Keep the platform walk
// w918467793 between the seats and the tactile strip. The w956394251
// cycleway remains separate from the northern edge of the guideway.
// NaPTAN 0500SORCH012 lists Chariot Way at the westbound stop.
// https://www.geopunk.co.uk/bus-stop/0500SORCH012
// https://scambs.moderngov.co.uk/documents/s26963/C691A-Guided%20Busway.pdf#page=2
// https://www.rightmove.co.uk/house-prices/details/4ae314bb-76e1-411d-970a-272144b488fe
export const heading = Math.atan2(-4.7, -57.1)
export const stop = frameAt([27.847, -3092.766], heading)
export const seats = [2.419, 5.993, 9.567]
export const lamps: [Vec2, number][] = [
  [stop(-16.287, 0.106), 5.388],
  [stop(-6.724, 0.104), 5.368],
  [stop(6.147, -0.42), 5.342],
  [stop(14.573, 0.02), 5.376],
]
export const rails = [
  [stop(-27.391, -0.125), stop(-0.073, -0.106)],
  [stop(-27.467, 3.241), stop(-11.149, 3.241)],
]
export const camera: Vec2 = [54.704, -3106.948]
export const bin = stop(-9.138, 0.255)
export const ticket = stop(-0.657, 0.352)
export const garden: Yard = {
  paving: [
    {
      ring: [stop(-10.924, 0.349), stop(13.076, 0.349), stop(13.076, 3.849), stop(-10.924, 3.849)],
      finish: 'pavement:#b49d87',
      y: -0.014,
    },
    {
      ring: [stop(-27.203, -0.088), stop(-10.915, 0.339), stop(-10.924, 3.838), stop(-27.481, 3.687)],
      finish: 'flags:#b9b2a5',
      y: -0.017,
    },
    {
      ring: [stop(-10.852, 3.253), stop(12.734, 3.245), stop(12.716, 3.65), stop(-10.884, 3.663)],
      finish: 'marking:#d2a354',
      y: -0.001,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [stop(20.694, -0.98), stop(13.499, -0.91), stop(0.905, -0.936)],
      height: 1.681,
      depth: 1.459,
      tint: '#495a28',
      sprays: 2.14,
    },
  ],
}
const { walls, solids } = guards(garden)
walls.push([
  'shelter',
  [stop(0.105, 0.512), stop(0.105, 0), stop(11.901, 0), stop(11.901, 0.512)],
  0.093,
  2.515,
])
for (const [i, line] of rails.entries()) walls.push(['rail-' + i, line, 0.081, 1.103])
for (const [i, x] of seats.entries())
  solids.push(['seat-' + i, plot(stop(x, 0.346), heading, 2.418, 0.502), 0.819])
for (const [i, [p, h]] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.136), h])
solids.push(
  ['camera', post(camera, 0.328), 7.771],
  ['bin', post(bin, 0.541), 0.941],
  ['machine', plot(ticket, heading, 0.831, 0.479), 2.107]
)
export default {
  ways: ['w207037327'],
  bounds: [4, -3109, 59, -3087],
  walls,
  solids,
} satisfies PlacePlan
