import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, thicketEnds, type Yard } from '../../yardPlan'

// Keep the narrow strips down both sides of No. 19. The left drive
// runs inside the mapped outline and beside the garden of No. 21.
// https://www.rightmove.co.uk/house-prices/details/163200c1-e997-4cf2-bed0-d38a902cf1d0
export const yaw = Math.atan2(10.6, 13.4)
export const at = frameAt([674.3, -2099.2], yaw)
export const angle = Math.atan2(5, 6.1)
export const next = frameAt([667.2, -2094], angle)
export const lamp = at(6.15, 7.453)
export const yard: Yard = {
  paving: [
    {
      ring: [
        next(-1.613, -7.558),
        next(-0.105, -7.558),
        next(-0.196, -13.872),
        next(-0.684, -16.931),
        next(-1.478, -16.947),
      ],
      finish: 'aggregate:#82644e',
    },
    {
      ring: [
        at(0.033, -10.749),
        at(2.475, -10.761),
        at(2.43, -0.756),
        at(5.213, -0.731),
        at(5.297, 1.139),
        at(3.536, 5.466),
        at(0.036, 5.527),
      ],
      finish: 'pavement:#a59c8a',
    },
    {
      ring: [at(0.899, 5.493), at(1.612, 5.483), at(1.521, -8.112), at(0.925, -8.116)],
      finish: 'aggregate:#997859',
      y: -0.022,
    },
    {
      ring: [at(14.168, -0.763), at(17.243, -0.733), at(17.227, 5.013), at(13.923, 5.091)],
      finish: 'aggregate:#ae9172',
    },
    {
      ring: [
        at(2.051, -12.341),
        at(9.435, -12.356),
        at(9.449, -15.223),
        at(1.921, -15.3),
        at(0.077, -10.789),
        at(2.469, -10.747),
      ],
      finish: 'flags:#b69174',
    },
    {
      ring: [
        next(-3.281, 0.257),
        next(2.266, 0.255),
        next(2.732, 2.538),
        next(1.397, 5.954),
        next(-3.301, 6.007),
      ],
      finish: 'aggregate:#8f816a',
    },
    {
      ring: [next(0.765, 0.101), next(2.196, 0.101), next(2.142, 1.288), next(0.809, 1.247)],
      finish: 'flags:#a39982',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [at(3.656, 5.454), at(5.053, 5.388), at(5.876, 5.366)],
      height: 0.219,
      tint: 'brick:#a9977e',
      coping: 'brick:#a99986',
    },
    {
      kind: 'wall',
      line: [at(5.88, 5.366), at(9.834, 5.24)],
      height: 0.369,
      tint: 'gault:#b59772',
      coping: 'brick:#60564a',
    },
    { kind: 'wall', line: [at(9.873, 5.241), at(13.839, 5.097)], height: 0.31, tint: 'dash:#d0c6b3' },
    {
      kind: 'leaves',
      line: [at(-0.694, 1.347), at(-0.754, 4.746)],
      depth: 1.042,
      height: 1.31,
      tint: '#526333',
    },
    { kind: 'board', line: [next(-3.562, 0.06), next(-2.93, 0.061)], height: 1.929, tint: '#76543b' },
    { kind: 'board', line: [at(9.795, -12.372), at(9.788, -18.824)], height: 1.592, tint: '#88664a' },
    { kind: 'palings', line: [at(17.295, -0.872), at(17.307, 5.069)], height: 0.612, tint: '#8b6f4d' },
  ],
  shrubs: [
    [...next(-2.56, -12.784), 1.561, '#5a6c31'],
    [...next(-2.639, -14.159), 1.579, '#3c5520'],
    [...next(-2.658, -15.324), 1.601, '#47592d'],
    [...next(7.106, -12.558), 1.811, '#566726'],
    [...next(7.358, -14.288), 1.466, '#788d41'],
    [...at(7.647, 2.251), 1.22, '#657438'],
    [...at(6.363, 3.811), 1.098, '#819233'],
    [...at(5.061, 4.868), 0.694, '#8b9b35'],
    [...at(7.649, 3.571), 1.92, '#517132'],
    [...at(9.322, 3.566), 2.63, '#56682e'],
    [...at(10.894, 3.834), 1.494, '#547634'],
    [...at(12.378, 2.389), 1.769, '#7c8236'],
    [...at(12.686, 4.188), 1.391, '#586b33'],
    [...at(3.827, -0.057), 0.687, '#6b7729'],
    [...at(2.356, -16.739), 2.018, '#647733'],
    [...at(8.394, -17.132), 2.592, '#505d23'],
    [...next(4.74, 1.991), 1.288, '#728535'],
    [...next(6.341, 2.381), 1.593, '#77432b'],
    [...next(4.106, 3.407), 1.452, '#788241'],
    [...next(3.616, 4.829), 1.802, '#7a9140'],
    [...next(6.887, 4.503), 1.699, '#7e432d'],
    [...next(-2.794, 3.227), 0.563, '#66803c'],
    [...next(-3.059, 1.77), 0.74, '#5e7635'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [653, -2122, 693, -2086],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard), ['lamp', plot(lamp, yaw, 0.184, 0.184), 6.991]],
  trees: [
    // City schedule 2571. Hybrid thorn 424632 and cockspur thorn 424636.
    [...next(5.38, 8.136), 3.884, 3.172, 'Crataegus'],
    [...at(9.48, 7.36), 4.189, 3.605, 'Crataegus'],
  ],
} satisfies PlacePlan
