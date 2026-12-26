import type { Vec2 } from '../../../../geo'
import { yawOf } from '../../../roadPlan'
import { boxAt, solids, type ParkedCar, type Thing } from '../../laidStreet'
import { barrier, eastWalls, playWalls, yardGate } from '../../parkSchoolPlan'
import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'
import { wayFrame, type Edge } from '../../sturtonEdges'

// Lower Park Street between the cottages and the school. The mapped line runs 3.2 m from the corner of
// No. 19, so the road has its own kerbs. Read from https://www.geograph.org.uk/photo/7145968
// (13 April 2022), the west mouth with its tarmac pavement, yellow lines and zigzag;
// /photo/6833058 (9 May 2021), the lamp and blue bins beside the lane; /photo/5906422
// (25 August 2018), bicycles at the school gate; /photo/7493582 (26 May 2023), cars at the end by the
// Green; and /photo/748152 and /photo/6990598 (22 March 2008 and 14 October 2021), the lamp and the
// cycle sign on New Park Street. Widths and places are estimates from these views.
export const way = 'w45827771'
const axis: Vec2[] = [
  [143.7, -637],
  [164.7, -650.3],
  [176.2, -654.8],
  [187.2, -657.9],
  [207.9, -664.7],
  [219.7, -671.8],
  [242.9, -691.9],
]
/** Metres from Park Street, then to the right of the mapped line, towards the cottages. */
export const on = wayFrame(axis)
export const at = (s: number, r: number) => on(s, r).at
export const end = 114.89

export const edges: Record<-1 | 1, Edge> = {
  // The school side. Its wall stands 3.7 to 4.1 m from the line at the east gable.
  [-1]: [
    [0, 2.95, 4.43],
    [21, 2.95, 4.43],
    [25, 2.6, 4.1],
    [38, 2.6, 3.9],
    [45.8, 2.6, 4.1],
    [51.6, 2.95, 4.43],
    [end, 2.95, 4.43],
  ],
  1: [
    [0, 1.75, 3.35],
    [2, 1.85, 3.78],
    [4.8, 2.05, 4.38],
    [6, 2.2, 4.43],
    [12, 2.7, 4.43],
    [17, 2.95, 4.43],
    [end, 2.95, 4.43],
  ],
}
/** No kerb across New Park Street, the lane beside the school, Park Parade and the paths at the end. */
export const open: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [0, 3.4],
    [45.9, 51.5],
    [80.9, 87.7],
    [111.9, end],
  ],
  1: [[111.9, end]],
}
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 3.6, 45.8],
  [-1, 51.6, 80.8],
  [1, 0.4, 111.8],
]
/** Yellow zigzag before the school gate: metres along the street and from its line. */
export const zigzag: Vec2[] = Array.from({ length: 8 }, (_, i) => at(11 + i * 1.9, i % 2 ? -0.9 : -2.25))

/** Pavement round the corner of No. 19 to Park Street, level with the road beside it. */
export const corner: Vec2[] = [
  [144.6, -633.75],
  [145.75, -630.7],
  [144.83, -630.6],
  [144.15, -631.7],
  [143.75, -632.9],
  [143.72, -634.1],
  [144.05, -635],
  at(0.02, 1.75),
  at(0.02, 3.36),
]
export const cornerKerb: Vec2[] = corner.slice(2, 8)

/** Bicycles locked to both ends of the barrier before the school gate. */
export const bikes: Thing[] = [-1, 1].map((side, i) => ({
  at: frameOf(...yardGate)(side * (barrier.w / 2 + 0.94), barrier.out + 0.02),
  yaw: yawOf(...yardGate) + i * Math.PI,
  kind: 3 + i * 2,
}))
/** Cobbles at the foot of the west gable. */
export const cobbles: Vec2[] = [at(5.6, -3.72), at(10.5, -3.72), at(10.5, -4.2), at(5.6, -4.13)]
/** Block paving of Park Street before the bollards. Its south end is an estimate. */
export const blocks: Vec2[] = [
  [139.5, -620.6],
  [145.2, -621.4],
  [144.5, -626],
  [144.6, -629.1],
  [138.95, -629.6],
  [138.6, -626.9],
]
/** Cars along the railings of the Green. */
export const cars: ParkedCar[] = [
  [91.9, 3],
  [97.4, 1],
  [105.7, 2],
].map(([s, paint]) => {
  const {
    at,
    along: [x, z],
  } = on(s, -1.93)
  return { at, yaw: Math.atan2(-z, x), paint }
})
/** Two large blue bins round the corner of the east yard, with their backs to its wall. */
const [turn, back] = [eastWalls[1][1], eastWalls[1][2]],
  lane = frameOf(back, turn),
  half = Math.hypot(turn[0] - back[0], turn[1] - back[1]) / 2
export const bins: Thing[] = [1.45, 2.9].map((u) => ({
  at: lane(half - u, -0.76),
  yaw: yawOf(back, turn) + Math.PI,
  kind: 1,
}))
export const lamp: Vec2 = lane(half - 0.3, -0.42)
/** Grey lamp and the post of a cycle sign against the wall and the gable on New Park Street. */
const play = frameOf(...playWalls[1]),
  playYaw = yawOf(...playWalls[1])
export const column = { at: play(1.45, 0.36), yaw: playYaw, high: 7.4 }
export const cycleSign = { at: [135.62, -655.3] as Vec2, yaw: playYaw }

/** The playground behind the wall on New Park Street. No photograph shows its ground. */
export const playground: Vec2[] = [
  [133.65, -657.45],
  [157.3, -673.75],
  [149.6, -675.3],
  [143.6, -687],
  [138.45, -679.7],
  [129.15, -666.8],
]

export default {
  bounds: [128, -690, 239, -618],
  ways: [way],
  kerbs: { [way]: edges },
  solids: [
    ...solids.bikes(bikes),
    ...solids.cars(cars),
    ...bins.map(({ at, yaw }, i): [string, ReturnType<typeof boxAt>, number] => [
      'bin-' + i,
      boxAt(at, yaw, 1.3, 0.85),
      1.35,
    ]),
    ['lamp', boxAt(lamp, 0, 0.24, 0.24), 3],
    ['column', boxAt(column.at, 0, 0.2, 0.2), 3],
    ['cycle-sign', boxAt(cycleSign.at, 0, 0.12, 0.12), 2.6],
  ],
} satisfies PlacePlan
