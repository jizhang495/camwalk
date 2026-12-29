import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Grounds of Jesus College around Chapel Court, and the trees of all its
// gardens. Heights and crowns come from the Environment Agency 1 m first
// return survey (public service, open government licence). Its grid lies 2 m
// to the east of the mapped walls here, so new places are moved back by that.
// OpenStreetMap gives the other places without a size.

/** Posts with a chain on both sides of the drive to Victoria Avenue.
 * https://www.geograph.org.uk/photo/8220942 (26 December 2025) */
export const chains: [Vec2, Vec2][] = [
  [
    [557, -598.35],
    [631, -597.6],
  ],
  [
    [557, -604.6],
    [631, -603.8],
  ],
]
/** The oldest tree of Chapel Court has a round bench.
 * https://www.geograph.org.uk/photo/4261882 (28 August 2009) */
export const roundBench: Vec2 = [504.6, -543.8]
/** Conifers on the lawns, with branches down to the grass: height and reach. The
 * first is in the view of 2002, the second in the one over the iron screen.
 * https://commons.wikimedia.org/wiki/File:Chapel_Court,_Jesus_Cambridge.png */
export const conifers: [x: number, z: number, height: number, reach: number][] = [
  [494.2, -613, 10.6, 3.3],
  [496, -638.4, 13.5, 2.5],
]
/** Black lamp standards with their heights. */
export const lamps: [x: number, z: number, height: number][] = [
  [462.5, -577.6, 3.4],
  [540.3, -594.4, 4.6],
  [540.3, -627.8, 4.6],
]
/** Bicycles against the front beside the gate, by map Z. */
export const bicycles = { x: 536.75, south: [-598.7, -597.1] as Vec2, north: [-607.2, -605.3] as Vec2 }
/** Dark shrubs before the library: place, width and height. The survey gives all three. */
export const libraryBed: [z: number, width: number, height: number][] = [
  [-514.6, 3, 2.8],
  [-511.9, 2.3, 1.5],
  [-509, 2.7, 1.9],
  [-506.2, 2.5, 1.5],
  [-503.6, 2.7, 2.1],
  [-500.9, 2.6, 2.6],
  [-497.6, 3.4, 4.2],
  [-494.6, 3.2, 3.8],
  [-491.4, 3.3, 3.7],
  [-488.7, 2.8, 2.4],
]
export const libraryBedAt = 479.45

export default {
  bounds: [427, -642, 633, -447],
  trees: [
    // Fellows' Garden, with the great plane in the middle.
    [369.4, -503.9, 13.8, 9],
    [351.4, -510.1, 22.5, 16],
    [336.8, -512.9, 19.3, 13],
    [344.2, -522.4, 14, 11],
    [374.7, -530.3, 28.3, 24, 'Platanus'],
    [388.5, -548.3, 11.3, 9],
    [371.2, -559.9, 17.7, 22],
    [352.8, -575.7, 17.7, 12],
    [369.8, -576.9, 14.6, 10],
    // The Orchard. Three places were bare in the survey, so young trees stand there.
    [311.5, -588.8, 15.8, 12],
    [324.6, -589.1, 16.5, 13],
    [357.7, -589.6, 4, 3],
    [337.3, -593.7, 4, 3],
    [315.5, -607.7, 7, 6],
    [330.4, -611.6, 9.7, 9],
    [355.6, -626.9, 10.1, 11],
    [298.3, -631.7, 4, 3],
    [362.2, -631.4, 11.9, 11],
    [332.1, -637.1, 13.8, 17],
    [325.8, -643.2, 11.7, 10],
    [314.9, -652, 12.1, 7],
    [340.3, -657, 17.8, 14],
    [364.5, -646.8, 18, 16],
    // Master's Garden
    [421.4, -485, 15.1, 12],
    [434.8, -487.8, 14.9, 12],
    [439.3, -515.1, 26.4, 22],
    [455.9, -529.9, 6.2, 5],
    [445.1, -533.8, 11.5, 10],
    [415.6, -534.8, 3.5, 3],
    // Second Court. First returns above 12 m extend from Z −655 to −630
    // around the western tree. The northern boughs overlap the turret in
    // Andrew Abbott's June 2022 view https://www.geograph.org.uk/photo/7254897
    [426.2, -638, 21.1, 28],
    [443, -644.1, 16.4, 14],
    // Chapel Court. The birch is in the views of 2002 and 2005.
    // https://www.geograph.org.uk/photo/1057669
    // https://www.geograph.org.uk/photo/168873
    [504.6, -543.8, 18.4, 18],
    [489.6, -544.3, 16.5, 9],
    [479, -567, 8.4, 9, 'Betula'],
    [543, -634, 6, 6],
    [470, -532, 13.5, 6],
    // Library Court
    [486.3, -498.8, 12, 9],
    [496.2, -492.4, 12.4, 9],
    [527.2, -491.9, 8.7, 8],
    [530.7, -501.5, 10.7, 11],
    [504, -509, 5, 6],
    // The drive and the Close
    [555.9, -547.3, 15.6, 15],
    [559.8, -574.1, 17.8, 14],
    [559.6, -589.4, 17.4, 11],
    [575, -590.8, 13, 9],
    [586, -591, 12.8, 9],
    [598.7, -591, 14.9, 10],
    [617.4, -589.1, 17.3, 13],
    [631.5, -594, 19.5, 14],
    [564.5, -606.6, 17.3, 11],
    [576.5, -606.6, 15.9, 10],
    [587.2, -607, 15.2, 9],
    [598.6, -606.9, 15.5, 11],
    [610.8, -606.4, 14.2, 8],
    [624.8, -605.2, 19.8, 13],
  ],
  walls: [
    ...chains.map((line, i): [string, Vec2[], number, number] => ['chain-' + i, line, 0.1, 1]),
    [
      'library-bed',
      [
        [libraryBedAt, -515.6],
        [libraryBedAt, -487.9],
      ],
      1.9,
      1.6,
    ],
  ],
  solids: [
    ['round-bench', plot(roundBench, 0, 2.3, 2.3), 0.9],
    ...conifers.map(([x, z, , reach], i): [string, ReturnType<typeof plot>, number] => [
      'conifer-' + i,
      plot([x, z], 0, 1.1 * reach, 1.1 * reach),
      2,
    ]),
    ...lamps.map(([x, z, h], i): [string, ReturnType<typeof plot>, number] => [
      'lamp-' + i,
      plot([x, z], 0, 0.24, 0.24),
      h,
    ]),
    ...[bicycles.south, bicycles.north].map(([a, b], i): [string, ReturnType<typeof plot>, number] => [
      'bicycles-' + i,
      plot([bicycles.x, (a + b) / 2], 0, 1.8, b - a + 0.5),
      1,
    ]),
  ],
} satisfies PlacePlan as PlacePlan
