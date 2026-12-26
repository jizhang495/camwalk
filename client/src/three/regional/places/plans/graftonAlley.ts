import type { Vec2 } from '../../../../geo'
import {
  bushes,
  type Fittings,
  fittingSolids,
  fittingWalls,
  leafEnds,
  row,
  shrubSolids,
} from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// The head of Napier Street and the lane between the Grafton Centre and the houses of Christchurch Street.
//
// Seen, on https://www.geograph.org.uk/photo/ : red block paving and black bollards with a yellow band in 8142784 and
// 8142781, iron bollards and a blue hoarding along Napier Street in 8142779 (all 22 July 2025); the old wall of
// buff brick beside the lane in 6912175 and 5630974.
// Estimates: the edges of the red paving, the line of the hoarding away from Napier Street and the ground behind it.
// The flats of Stanton House stood there. They are not on the map of December 2026.
const hoarding: Vec2[] = [[1106, -354.6], [1113.4, -356.4], [1115.6, -358.6], [1116.1, -370], [1114.9, -387.2], [1113.4, -402.6], [1109.8, -402.2], [1087, -400.4], [1077, -399.8], [1068.6, -396.4], [1067.8, -380], [1084, -378], [1086.4, -372], [1086.6, -353]] // prettier-ignore
const red = 'herringbone:#e0b49a'
/** Kerbs of the lane before the flats and before the old wall. */
export const kerbs: Record<'flats' | 'wall', Vec2[]> = {
  flats: [[1108.2, -348.2], [1094, -347.1], [1082, -346.3], [1046, -343.8], [1044, -343.6]], // prettier-ignore
  wall: [[1088, -351], [1103.6, -352.4]], // prettier-ignore
}

export const yard: Yard = {
  paving: [
    { ring: [[1117, -388], [1130.2, -388.9], [1131.4, -376.3], [1155.8, -378.7], [1169.6, -375.4], [1146, -374.3], [1140.9, -373.9], [1134.5, -370.2], [1125, -368.1], [1125.8, -353.3], [1118, -352.8], [1109.5, -352.2], [1106, -353.8], [1113.6, -356], [1115.8, -358.4], [1116.4, -370]], finish: red }, // prettier-ignore
    // The lane, and the tarmac under the roofs of the flats behind the row of bollards
    { ring: [[1106, -353.8], [1109.5, -352.2], [1118, -352.8], [1118.6, -348.6], ...kerbs.flats, [1043.6, -348.2], [1062, -349.6], [1070, -350.6], [1086.4, -352.8]], finish: red }, // prettier-ignore
    { ring: [...kerbs.flats, [1044, -341], [1086.8, -343.8], [1092, -344.2], [1110, -345.4], [1118.6, -346.2], [1118.6, -348.6]], finish: 'asphalt:#a39b8f' }, // prettier-ignore
    { ring: [hoarding[0], ...hoarding.slice(1)], finish: 'aggregate:#a99a80' },
    { ring: [[1062.4, -376.6], [1067.6, -377.8], [1083.4, -376.2], [1085.6, -371.4], [1085.8, -353], [1079.7, -350.6], [1066.4, -350.4], [1064.6, -363]], finish: 'asphalt:#b9b1a4', y: -0.02 }, // prettier-ignore
  ],
  edges: [
    { kind: 'wall', line: [[1086.6, -352.6], [1106, -354.6]], height: 2.1, tint: 'gault:#9c8a68', coping: 'gault:#7f7055' }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [1069, -357.4],
        [1068.4, -353],
      ],
      height: 1.1,
      depth: 0.9,
      tint: '#5d7a42',
    },
  ],
  shrubs: [
    ...bushes([1069, -376.9], [1082.4, -375.6], 7, 0.85),
    ...bushes([1084.6, -371], [1084.8, -357], 6, 0.75, 2),
  ],
  cars: [
    parked([1070.8, -371.9], [1070.4, -376], 1, 1),
    parked([1073.6, -371.7], [1073.2, -376], 3, 1.04),
    parked([1079.2, -371.4], [1078.8, -375], 5, 0.96),
  ],
}
export const fittings: Fittings = {
  lamps: [[1096.2, -352.3], [1067.8, -349.6], [1124.2, -373.2]], // prettier-ignore
  posts: [
    ...row([1088.5, -351.2], [1103, -352.6], 7),
    ...row([1108, -347.7], [1094, -346.7], 5),
    ...row([1082, -345.9], [1046, -343.4], 10),
  ],
  iron: [[1117.4, -364.6], [1119, -364.4], [1122.4, -364], [1124, -363.8]], // prettier-ignore
  stands: [[[1127.6, -376.8], [1127.4, -380], 3, [1, 0, 1]]],
  hoarding,
}
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1043, -404, 1171, -341],
  ways: ['w3986823', 'w51837730', 'w900652756'],
  unraised: ['w900652756'],
  walls: [...walls, ...fittingWalls(fittings)],
  solids: [...solids, ...fittingSolids(fittings)],
} satisfies PlacePlan
