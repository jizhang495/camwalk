import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, thicketEnds, type Quad, type Yard } from '../../yardPlan'

// The north bank between Victoria Bridge and the boathouse of Peterhouse: one
// tarmac hard with a concrete edge to the river, and what stands on it.
//
// The edge, the trees and the fronts come from the map and from the Environment
// Agency 1 m height survey of 11 December 2019. Places of the car, the stands,
// the boat and the shelter are read from photographs to about a metre.

/** The mapped edge of the river, from west to east. */
export const edge: Vec2[] = [
  [588.4, -1040.75],
  [594.2, -1038.8],
  [614.5, -1030.3],
  [654.2, -1011.4],
  [701.7, -983.6],
  [713.9, -976.9],
  [724, -970],
  [729, -963.9],
  [742.3, -952.6],
  [748.2, -948.7],
]
/** The mapped river path from the bridge to Peterhouse. */
export const path: Vec2[] = [
  [586.4, -1042.3],
  [597.4, -1039.1],
  [645.6, -1016.7],
  [658.8, -1010.5],
  [692.5, -991.6],
  [714.3, -980.1],
  [728.9, -970.2],
  [751.4, -949.4],
]
/** Tarmac, in pieces that meet along straight lines. */
export const hard: Vec2[][] = [
  // From the bridge to Boathouse Court, before Lady Margaret and Queens'.
  [
    [585.4, -1043.6],
    ...edge.slice(0, 3),
    [645.4, -1015.6],
    [646.2, -1024.4],
    [641.4, -1030.4],
    [608.2, -1045.8],
    [601.4, -1060.4],
  ],
  // The drive round the back of Lady Margaret to Victoria Avenue.
  [
    [601.4, -1060.4],
    [608.2, -1045.8],
    [609.8, -1067.2],
    [608.6, -1072.6],
    [592, -1073.4],
    [592.4, -1069.4],
  ],
  [
    [592.4, -1069.4],
    [592, -1073.4],
    [565.2, -1074],
    [565.2, -1069.6],
    [574.6, -1066.4],
    [578.3, -1070.2],
    [582.8, -1069.7],
    [588.5, -1066.3],
  ],
  // Beside the court, up to its own yard.
  [
    [645.2, -1038.4],
    [647, -1038.4],
    [647, -1017.8],
    [645.4, -1015.6],
    [646.2, -1024.4],
    [642, -1031],
    [643, -1049.6],
    [645.2, -1049.6],
  ],
  // The narrow path before the court, then the yards of Caius.
  [
    [645.4, -1015.6],
    [654.2, -1011.4],
    [679.6, -996.5],
    [679.8, -1009],
    [678.4, -1009],
    [678.2, -1006],
    [673.3, -1006.1],
    [673.4, -1007.8],
    [669.1, -1007.9],
    [669.2, -1009.8],
    [660.5, -1009.9],
    [660.5, -1013.8],
    [651.4, -1013.9],
    [651.4, -1017.7],
    [647, -1017.8],
  ],
  [
    [679.6, -996.5],
    [701.7, -983.6],
    [713.9, -976.9],
    [713.6, -986],
    [710, -996.9],
    [702.4, -997],
    [701.8, -1000.4],
    [687.6, -993.1],
    [679.8, -1009],
  ],
  // On to Peterhouse and the steps up to Pretoria Road.
  [
    [713.9, -976.9],
    [724, -970],
    [729, -963.9],
    [742.3, -952.6],
    [748.2, -948.7],
    [750.4, -950.2],
    [742.6, -965],
    [749.2, -972.2],
    [736.2, -968.3],
    [734.1, -974.8],
    [728.8, -973.2],
    [716.6, -981.4],
    [713.6, -981.4],
  ],
]
/** Raised bed of the limes and horse chestnuts, with a low kerb. */
export const bed: Vec2[] = [
  [703.7, -987.4],
  [704.6, -986.1],
  [708.2, -984.7],
  [712.6, -982.4],
  [713.5, -982.6],
  [713.6, -988.6],
  [711.4, -990.4],
  [706.4, -989.6],
]

/** High brick wall of the court along the path. Its gate stands between the first two lengths. */
export const court: Vec2[][] = [
  [
    [661, -1009.9],
    [667.6, -1007],
  ],
  [
    [668.5, -1006.5],
    [674, -1003.4],
    [678.9, -1000.6],
  ],
  [
    [678.9, -1000.6],
    [680.4, -1003.6],
  ],
]
/** Iron rails with a round end which go on from the gate pier of the court. */
export const rails: [Vec2, Vec2] = [
  [678.9, -1000.6],
  [681, -999.6],
]
export const gate: [Vec2, Vec2] = [
  [667.6, -1007],
  [668.5, -1006.5],
]
/** Timber shelter behind the wall. */
export const shelter = { at: [675.5, -1004.9] as Vec2, yaw: -0.52, w: 2.8, d: 1.7 }

/** Stands for cycles from the red shed of Queens' toward the water. */
export const hoops: [Vec2, Vec2] = [
  [607.6, -1043.8],
  [612.7, -1033.4],
]
const stands = Array.from({ length: 6 }, (_, i): Vec2 => [
  hoops[0][0] + ((hoops[1][0] - hoops[0][0]) * i) / 5,
  hoops[0][1] + ((hoops[1][1] - hoops[0][1]) * i) / 5,
])
/** A coxed four on trestles before the doors of Queens'. */
export const boat = { at: [628.6, -1028.6] as Vec2, yaw: -0.43, long: 12.6 }

/** Ferry Path, the steps w25722051, runs down between this hedge and the fence. */
export const steps: Vec2[] = [
  [715.9, -1015.9],
  [714.3, -980.1],
]
export const yard: Yard = {
  edges: [
    ...court.map((line) => ({
      kind: 'wall' as const,
      line,
      height: 1.5,
      tint: 'brick:#a4875f',
      coping: 'stone:#b9a88a',
    })),
    {
      kind: 'leaves',
      line: [
        [713.1, -1012.6],
        [712.7, -999],
      ],
      height: 2.3,
      tint: '#4f6d38',
      depth: 1.1,
    },
    // Tall fence from the steps to the side of Peterhouse.
    {
      kind: 'palings',
      line: [
        [717.3, -994.2],
        [717.6, -987],
        [721.2, -982],
        [727.2, -977.9],
      ],
      height: 2.05,
      tint: '#8d8271',
    },
    // Hedge above the steps east of Peterhouse.
    {
      kind: 'leaves',
      line: [
        [750.2, -974.4],
        [747.4, -982.6],
        [745, -988.4],
      ],
      height: 1.8,
      tint: '#54743b',
      depth: 1,
    },
  ],
  cars: [parked([600.9, -1042.9], [612, -1038.2], 6, 0.94), parked([586, -1072.1], [570, -1072.4], 4, 0.98)],
}
const { walls, solids } = guards(yard)
const stand = (at: Vec2): Quad => plot(at, 0.45, 0.8, 0.12)

export default {
  bounds: [564, -1075, 752, -947],
  ways: ['w26151136', 'w367664946', 'w1131980872', 'w3994638', 'w25722076'],
  trees: [
    // Heights of the survey for trees which the map knows only as points.
    [708, -985.8, 12.5, 7],
    [710.4, -984.8, 13, 7.4],
    [712.9, -983.6, 12, 6.4],
    [715.6, -978, 13.7, 8.4],
    [716.6, -976.3, 11.3, 7],
    [581.1, -1044.6, 14.6, 9],
  ],
  walls: [...walls, ['court-gate', gate, 0.1, 1.5], ['court-rails', rails, 0.06, 1.4]],
  solids: [
    ...solids,
    ...thicketEnds(yard),
    ...stands.map((at, i): [string, Quad, number] => ['stand-' + i, stand(at), 0.8]),
    ['boat', plot(boat.at, boat.yaw, boat.long, 0.7), 1.05],
    ['shelter', plot(shelter.at, shelter.yaw, shelter.w, shelter.d), 2.3],
  ],
} satisfies PlacePlan
