import type { PlacePlan } from '../../places'
import { coveredDrive } from '../../orchardCoveredDrives'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, merge, post, type Yard } from '../../yardPlan'

// The two brick arches on Stanley Avenue carry rooms. The lower roof by
// no. 44 continues over two garages. Keep all three service ways open.
export const clearance = 2.454
export const archRidge = 7.933
function arch(frame: Frame, span: number, depth: number, skew: number, rightJamb: number) {
  return coveredDrive(
    frame,
    [0, 0, 0.211, rightJamb, span],
    [depth, skew, skew + 0.211, skew + rightJamb, span + skew],
    clearance,
    archRidge
  )
}
export const drives = {
  w869928288: arch(frameAt([333.9, -3383.7], Math.atan2(-2.4, -3.1)), 3.92, 5.28, 0.041, 3.718),
  w869928289: arch(frameAt([319.5, -3372.8], Math.atan2(-2.6, -3.5)), 4.36, 5.5, -0.025, 4.128),
  w869928286: coveredDrive(
    frameAt([305.6, -3360.7], Math.atan2(-6.5, -8.6)),
    [0, 0, 0.187, 3.582, 10.78],
    [6.625, 0.084, 0.271, 3.603, 10.405],
    clearance,
    4.373
  ),
}
export const orchardStanleyPassages = {
  w869928288: drives.w869928288.footprint,
  w869928289: drives.w869928289.footprint,
  w869928286: drives.w869928286.footprint,
}

// Chieftain Way slopes away from the meeting of the two roof ridges.
export const avenue = frameAt([340.4, -3390.4], Math.atan2(-5.6, -7.4))
export const way = frameAt([365.7, -3385.7], Math.atan2(7.7, -21.4))
const side = frameAt([371, -3381.1], Math.atan2(4.6, -5.3))
export const lamps = [way(10.154, 4.323), avenue(-2.487, 5.137)]
export const lampHeights = [10.437, 6.48]
const court: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [way(5.574, 0.889), way(11.682, 0.889)],
      depth: 0.632,
      height: 1.024,
      tint: '#516437',
    },
    {
      kind: 'hedge',
      line: [way(14.328, 0.889), way(22.514, 0.889)],
      depth: 0.608,
      height: 0.846,
      tint: '#62783b',
    },
    {
      kind: 'leaves',
      line: [avenue(-4.492, 0.818), avenue(1.496, 0.818)],
      depth: 0.584,
      height: 0.981,
      tint: '#516434',
    },
  ],
  shrubs: [
    [...way(0.672, 0.717), 0.877, '#76793b'],
    [...way(1.527, 0.716), 0.737, '#717841'],
    [...way(4.916, 0.733), 0.822, '#71853a'],
    [...avenue(-1.96, 1.187), 0.623, '#697c43'],
    [...avenue(5.746, 0.821), 0.913, '#7d944f'],
  ],
  bins: [
    [...avenue(2.137, 0.782), Math.atan2(-5.6, -7.4), '#4271a0'],
    [...avenue(2.823, 0.754), Math.atan2(-5.6, -7.4), '#63894e'],
  ],
  paving: [
    // The block-paved apron connects the two sides of the junction.
    // Keep the through footway at the north edge on its own grade.
    {
      ring: [
        [338.77, -3402.71],
        [337.24, -3410.79],
        [348.54, -3415.87],
        [363.94, -3409.86],
        [359.31, -3399.13],
        [347.86, -3402.08],
      ],
      finish: 'herringbone:#b49e82',
      y: -0.019,
    },
    {
      ring: [way(-0.13, 0), way(22.71, 0), way(22.71, 4.605), way(-0.13, 4.537)],
      finish: 'asphalt:#9f7866',
      y: -0.018,
    },
    {
      ring: [avenue(-4.888, 0.032), avenue(48.711, -0.223), avenue(47.616, 3.763), avenue(-4.805, 5.188)],
      finish: 'asphalt:#a5796a',
      y: -0.018,
    },
    {
      ring: [side(-20.473, 0.01), side(7.019, 0.01), side(7.059, 2.419), side(-20.441, 2.473)],
      finish: 'herringbone:#b09579',
      y: -0.018,
    },
    ...Object.values(drives).map(({ upper }) => ({ ring: upper, finish: 'herringbone:#b69d7c', y: -0.014 })),
  ],
}

const pairs: Yard = {
  edges: [
    [16.183, 24.268],
    [34.71, 42.388],
  ].map(([a, b]) => ({
    kind: 'leaves',
    line: [avenue(a, 0.956), avenue(b, 0.926)],
    depth: 0.661,
    height: 0.937,
    tint: '#596c34',
  })),
}
export const rails = [
  [way(-0.143, 1.219), way(11.795, 1.219)],
  [way(14.118, 1.219), way(22.602, 1.219)],
  [avenue(-4.922, 1.45), avenue(1.719, 1.45)],
  [avenue(13.311, 0.067), avenue(13.311, 1.556), avenue(13.994, 1.556)],
  [avenue(16.119, 1.487), avenue(24.386, 1.398)],
  [avenue(34.477, 1.413), avenue(42.583, 1.293)],
]
export const garden = merge(court, pairs)
const { walls, solids } = guards(garden)
for (const [i, line] of rails.entries()) walls.push(['front-' + i, line, 0.071, 1.097])
for (const [i, at] of lamps.entries()) solids.push(['lamp-' + i, post(at, 0.147), lampHeights[i]])
export default {
  homes: [
    'w262725345',
    'w262725346',
    'w262725344',
    'w262725353',
    'w262725354',
    'w262725355',
    'w262725348',
    'w262725349',
    'w262725350',
    'w262725351',
    'w869928286',
    'w869928288',
    'w869928289',
    'w262723095',
    'w262725356',
    'w262725872',
    'w262725873',
  ],
  bounds: [296, -3418, 390, -3348],
  trees: [
    [...avenue(0.64, 5.224), 6.43, 4.24],
    [...avenue(6.42, 4.87), 5.642, 3.276],
    [...avenue(15.54, 4.441), 6.139, 3.944],
    [...avenue(24, 4.334), 6.09, 4.27],
  ],
  walls,
  solids,
} satisfies PlacePlan
