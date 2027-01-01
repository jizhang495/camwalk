import type { PlacePlan } from '../../places'
import { at } from '../../fenGalleryPlan'
import { bushes, guards, type Yard } from '../../yardPlan'

// The rose beds stop on either side of the approach to No. 23. The
// opening in the railings at the side belongs to the house.
export const yard: Yard = {
  paving: [
    {
      ring: [at(-1.45, 0.018), at(5.35, 0.018), at(5.27, 4.616), at(-1.38, 4.424)],
      finish: 'aggregate:#b5a17d',
      y: -0.013,
    },
    {
      ring: [at(5.35, 0.018), at(7.364, 0.018), at(7.489, 4.696), at(5.27, 4.616)],
      finish: 'aggregate:#c9b898',
      y: -0.012,
    },
    {
      ring: [at(7.364, 0.018), at(14.63, 0.018), at(14.706, 4.848), at(7.489, 4.696)],
      finish: 'aggregate:#b8a281',
      y: -0.013,
    },
    {
      ring: [at(7.071, -7.469), at(12.844, -7.469), at(12.754, -9.279), at(7.056, -9.258)],
      finish: 'flags:#b7a58f',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'rails',
      line: [at(12.843, -0.448), at(15.159, -0.438)],
      height: 1.581,
      depth: 0.178,
      tint: 'stock:#b8a782',
    },
    {
      kind: 'leaves',
      line: [at(1.798, 2.487), at(2.781, 2.568), at(4.915, 2.521)],
      height: 0.46,
      depth: 0.832,
      tint: '#4f662a',
      sprays: 5.321,
    },
    {
      kind: 'leaves',
      line: [at(7.674, 2.494), at(9.427, 2.593), at(11.876, 2.516)],
      height: 0.474,
      depth: 0.872,
      tint: '#536936',
      sprays: 5.482,
    },
    {
      kind: 'leaves',
      line: [at(12.877, 1.109), at(12.952, 3.052)],
      height: 2.58,
      depth: 0.871,
      tint: '#374a28',
      sprays: 4.429,
    },
    {
      kind: 'leaves',
      line: [at(13.627, -10.768), at(13.601, -15.852), at(8.341, -16.039)],
      height: 2.112,
      depth: 1.303,
      tint: '#425a33',
      sprays: 3.894,
    },
  ],
  shrubs: [
    [...at(11.137, 3.567), 0.751, '#748459'],
    [...at(12.444, 3.696), 0.533, '#627445'],
    [...at(8.556, 3.553), 0.641, '#70805a'],
    [...at(4.611, 3.443), 0.492, '#657445'],
    [...at(7.984, -10.461), 1.743, '#536430'],
    [...at(11.003, -14.106), 1.218, '#798b49'],
  ],
}
const fence = guards(yard)
export default {
  bounds: [3643, -1878, 3669, -1852],
  walls: fence.walls,
  solids: bushes(yard),
} satisfies PlacePlan
