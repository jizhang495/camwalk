import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Yard } from '../../yardPlan'

// The garage, archway and dividing rail appear beside No. 87. The
// other end is the private garden in the 2025 letting view at No. 83.
// https://www.rightmove.co.uk/house-prices/details/1ef630c3-9fb3-4126-9fa7-0951385fdcb9
export const yaw = Math.atan2(12.5, -10)
export const at = frameAt([591, -1959.1], yaw)
export const gardenYaw = Math.atan2(-2.9, 2.4)
export const rear = frameAt([578.6, -1953.9], gardenYaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(12.296, 0.037), at(15.984, 0.049), at(15.941, 7.613), at(12.284, 7.602)],
      finish: 'aggregate:#ae987e',
    },
    {
      ring: [at(0.012, 0.081), at(3.755, 0.081), at(3.671, 7.61), at(-0.062, 7.643)],
      finish: 'aggregate:#b5987b',
    },
    {
      ring: [rear(-3.876, -1.023), rear(3.417, -0.081), rear(3.408, 0.978), rear(-3.896, 0.97)],
      finish: 'pavement:#98836c',
    },
  ],
  edges: [
    {
      kind: 'rails',
      line: [at(16.017, 0.485), at(16.068, 7.397)],
      height: 0.989,
      depth: 0.132,
      tint: '#584a3c',
    },
    {
      kind: 'board',
      line: [at(8.111, 0.094), at(8.117, 3.83), at(8.125, 6.994)],
      height: 1.031,
      tint: '#836543',
    },
    {
      kind: 'leaves',
      line: [rear(-3.922, -0.317), rear(-3.981, 4.76), rear(-3.912, 10.946), rear(-3.968, 19.942)],
      height: 1.939,
      depth: 0.977,
      sprays: 2.75,
      tint: '#556927',
    },
    {
      kind: 'leaves',
      line: [rear(4.126, 0.385), rear(4.318, 6.019), rear(4.537, 12.074), rear(4.597, 20.389)],
      height: 1.886,
      depth: 0.693,
      sprays: 2.86,
      tint: '#3f642f',
    },
  ],
  shrubs: [
    [...rear(-3.019, 2.006), 1.846, '#587438'],
    [...rear(-2.695, 3.611), 2.442, '#60852f'],
    [...rear(-2.706, 5.974), 2.053, '#779137'],
    [...rear(-3.117, 8.177), 1.183, '#8b953a'],
    [...rear(-2.763, 10.174), 1.736, '#687b3b'],
    [...rear(-3.021, 13.672), 1.219, '#87952f'],
    [...rear(-2.641, 17.89), 0.877, '#778f36'],
    [...rear(3.779, 1.522), 1.149, '#527038'],
    [...rear(3.918, 4.726), 1.98, '#4e672e'],
    [...rear(4.105, 6.831), 2.318, '#536a37'],
    [...rear(4.117, 9.748), 1.542, '#567127'],
    [...rear(4.037, 12.587), 1.49, '#436127'],
    [...rear(4.216, 15.786), 1.94, '#3e542d'],
    [...rear(3.511, 15.441), 2.421, '#5d732c'],
    [...rear(3.688, 18.007), 2.017, '#627732'],
    [...rear(4.138, 18.192), 2.107, '#607536'],
  ],
  cars: [parked(at(14.439, 3.736), at(14.297, 7.426), 4, 0.902)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [559, -1978, 598, -1936],
  walls,
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ['tree-seat', plot(rear(-1.142, 18.294), gardenYaw, 1.176, 1.176), 0.481],
    ['garden-seat', plot(rear(1.788, 5.173), gardenYaw, 1.548, 0.689), 0.814],
  ],
  trees: [
    // Midland hawthorn 425496 outside No. 83, city schedule 2571.
    [596.2391, -1968.3867, 4.896, 3.162, 'Crataegus'],
    [...rear(-1.142, 18.294), 6.32, 4.666],
    [...rear(4.742, 15.034), 6.202, 5.219],
  ],
} satisfies PlacePlan
