import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

export const shop: Vec2 = [3709.2, -1850.95]
export const seventeen: Vec2 = [3691.76, -1856.55]
export const eleven: Vec2 = [3717.06, -1847]
export const shopAngle = Math.atan2(4.85, -11.37)
export const seventeenAngle = Math.atan2(2.75, -6.97)
export const elevenAngle = Math.atan2(2.25, -5.78)
const front = frameAt(shop, shopAngle)
const lane = frameAt(seventeen, seventeenAngle)

// n8920619731. Fit the front corner to the views along the pavement.
// Keep a clear approach from the west and room between kiosk and wall.
export const booth = front(0.537, 2.083)
export const doorYaw = shopAngle + Math.PI / 2 + 0.111
// n383712916. Mapped position on the other side of the timber gate.
export const pillar: Vec2 = [3713.205, -1849.918]
export const yard: Yard = {
  paving: [
    {
      ring: [front(-2.58, -0.747), front(0, -0.362), front(0, 3.258), front(-2.531, 3.322)],
      finish: 'asphalt:#88796c',
      y: -0.013,
    },
    {
      ring: [front(0, 0.004), front(4.34, 0.004), front(4.34, 3.252), front(0, 3.258)],
      finish: 'asphalt:#847975',
      y: -0.013,
    },
    {
      ring: [front(4.34, 0.004), front(12.361, 0.004), front(12.361, 3.102), front(4.34, 3.252)],
      finish: 'asphalt:#968778',
      y: -0.013,
    },
    {
      ring: [front(12.455, 0.191), front(17.628, 0.168), front(17.823, 2.915), front(12.484, 3.018)],
      finish: 'aggregate:#92836e',
      y: -0.013,
    },
    {
      ring: [front(-9.769, -0.516), front(-2.58, -0.747), front(-2.531, 3.322), front(-9.697, 3.421)],
      finish: 'asphalt:#8a7e73',
      y: -0.013,
    },
    {
      ring: [lane(4.144, 0.033), lane(5.522, 0.051), lane(5.558, 4.297), lane(4.244, 4.289)],
      finish: 'flags:#aba48f',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'palings',
      line: [front(-2.397, -0.343), front(-0.136, -0.325)],
      height: 1.927,
      depth: 0.137,
      tint: '#887b61',
    },
    {
      kind: 'wall',
      line: [front(-16.591, 1.965), front(-10.232, 1.903)],
      height: 0.692,
      depth: 0.228,
      tint: 'stock:#ca9f7b',
      coping: 'stone:#a9987b',
    },
    {
      kind: 'leaves',
      line: [front(-16.161, 0.859), front(-11.755, 0.934)],
      height: 1.729,
      depth: 1.237,
      tint: '#50652c',
      sprays: 4.12,
    },
    {
      kind: 'leaves',
      line: [front(13.412, -0.622), front(13.547, -3.654)],
      height: 1.561,
      depth: 1.172,
      tint: '#4f5e34',
      sprays: 3.83,
    },
  ],
  shrubs: [
    [...lane(1.12, 0.922), 0.811, '#56672c'],
    [...lane(6.739, 0.915), 1.055, '#5a672b'],
  ],
}
const fence = guards(yard)
export default {
  bounds: [3676, -1864, 3727, -1823],
  homes: ['w211713411', 'w211713413', 'w211713398'],
  walls: fence.walls,
  solids: [
    ...fence.solids,
    ...bushes(yard),
    ['kiosk', plot(booth, doorYaw, 0.951, 0.951), 2.674],
    ['pillar', post(pillar, 0.532), 1.419],
  ],
} satisfies PlacePlan
