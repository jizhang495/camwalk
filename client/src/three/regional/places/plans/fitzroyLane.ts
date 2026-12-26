import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, type Yard } from '../../yardPlan'

// The ground round the Grafton West car park: the court at the west end of Fitzroy Lane, Salmon Lane
// behind the gardens of Maids' Causeway, and the fronts of 7 to 12 Fair Street.
//
// No photograph shows this ground. Levels, hedges, trees and garden walls are measured in the Environment Agency
// survey of 11 December 2019. The map gives asphalt for both lanes. Bricks, the cars and the kinds of trees
// are estimates.
const tarmac = 'asphalt:#b1aca3'
export const yard: Yard = {
  paving: [
    { ring: [[831.6, -343.4], [834.8, -343.9], [846, -345.9], [855.2, -351.6], [854.2, -368.2], [832.2, -367.1], [830.6, -366.3], [830.4, -364]], finish: tarmac }, // prettier-ignore
    // Up to the front walls of 7 to 12 Fair Street
    { ring: [[811.2, -343], [808.1, -363.3], [806.2, -366.8], [805, -382.7], [803.3, -382.8], [804.5, -366.8], [806.2, -363], [809.1, -343.1]], finish: 'asphalt:#aeaaa2' }, // prettier-ignore
    // Salmon Lane from the car park to the garden walls, in two halves
    { ring: [[828.6, -383.6], [831.5, -381.7], [868, -383.7], [868.1, -391.8], [843.2, -392], [826.4, -390.7], [813, -389.6], [813.2, -386], [828, -386.6]], finish: tarmac }, // prettier-ignore
    { ring: [[868, -383.7], [906.9, -386], [901.3, -393.6], [894.9, -395], [876.5, -393.3], [868.1, -391.8]], finish: tarmac }, // prettier-ignore
    { ring: [[803, -382.8], [818.6, -383.7], [818.9, -380.2], [826.8, -380.8], [828.6, -383.6], [828, -386.6], [813.2, -389.6], [813.1, -387.7], [805.9, -387.2], [802.8, -387]], finish: tarmac }, // prettier-ignore
    // Slabs beside the path from Fitzroy Lane
    { ring: [[827.9, -368.6], [832.1, -367.3], [831.6, -381.6], [828.6, -383.6], [826.9, -380.7]], finish: 'flags:#bdb7aa' }, // prettier-ignore
    // Yard at its east end
    { ring: [[906.9, -386], [931.5, -388.2], [932.2, -383.5], [947.9, -385.3], [948.4, -391.9], [934.2, -391.3], [933.7, -403.4], [926, -404.6], [914.8, -406.8], [904.2, -404.6], [901.3, -393.6]], finish: tarmac }, // prettier-ignore
  ],
  edges: [
    { kind: 'leaves', line: [[836.2, -363.7], [849.6, -364.4]], height: 1, depth: 0.8, tint: '#5d7845' },
    { kind: 'leaves', line: [[849.9, -362.8], [850.6, -353.2]], height: 1.3, depth: 1, tint: '#4c6b38' },
    // Gardens of 7 to 10 Fair Street
    { kind: 'wall', line: [[821.9, -344.2], [826.2, -344.1], [825.5, -352], [824.5, -363.2]], height: 1.6, tint: 'gault:#a5916b', coping: 'stone:#b8ae9c' }, // prettier-ignore
    // Gardens of Maids' Causeway
    { kind: 'wall', line: [[813.2, -389.9], [826.4, -391], [843, -392.3]], height: 1.95, tint: 'gault:#9c8a68', coping: 'gault:#8d7c5d' }, // prettier-ignore
    { kind: 'wall', line: [[902.6, -391.8], [903.4, -398.2]], height: 1.7, tint: 'gault:#9c8a68', coping: 'gault:#8d7c5d' }, // prettier-ignore
  ],
  shrubs: [
    [833.4, -364.2, 1.6, '#4c6b38'],
    [822.9, -394.4, 2.1, '#5b7a3f'],
    [835.4, -394, 1.9, '#4c6b38'],
  ],
  cars: [
    parked([838.6, -360.6], [838.9, -355], 3),
    parked([841.4, -360.7], [841.7, -355], 1),
    parked([847, -361], [847.2, -366], 4),
    parked([921, -392.2], [920.6, -398], 2),
    parked([926.6, -392.6], [926.9, -386], 0),
  ],
  bins: [
    [857, -391.95, Math.PI, '#2b2d2f'],
    [872.4, -391.8, Math.PI, '#274a86'],
    [873.1, -391.85, Math.PI, '#2b2d2f'],
  ],
}
export default {
  bounds: [802, -408, 949, -342],
  trees: [
    [828, -362, 7.4, 4],
    [828.2, -357.2, 6.2, 4],
    [828.6, -353.2, 5.6, 3.4],
  ],
  walls: guards(yard).walls,
  solids: [
    ...guards(yard).solids,
    ...bushes(yard),
    // Corner and end of the hedge along the car park, where its leaves reach past the line
    ['hedge-corner', plot([849.4, -363.3], 0, 1.4, 1.4), 1.3],
    ['hedge-end', plot([850.5, -352.9], 0, 1.3, 0.9), 1.3],
  ],
} satisfies PlacePlan
