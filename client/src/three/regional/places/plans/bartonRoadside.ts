import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, plot, type Yard } from '../../yardPlan'

// Millington Road, no. 1. A closed iron gate between the two ends of the
// paling. The footpath is on the west side of the fence.
export const gate: Vec2[] = [
  [-674.02, 831.84],
  [-674.06, 832.92],
]
export const fence: Vec2[][] = [
  [[-660.5, 823.49], [-672.74, 822.16], [-673.68, 823.09], gate[0]],
  [gate[1], [-674.42, 842.85]],
]
export const gardens: Yard = {
  edges: [
    {
      kind: 'privet',
      line: [
        [-660.6, 823.94],
        [-672.59, 822.62],
        [-673.2, 823.27],
        [-673.56, 831.8],
      ],
      height: 1.39,
      depth: 0.83,
      tint: '#486334',
    },
    {
      kind: 'privet',
      line: [
        [-673.6, 832.95],
        [-673.96, 842.79],
      ],
      height: 1.37,
      depth: 0.83,
      tint: '#466332',
    },
    // Beech hedge of Croft Lodge. Leave the turning circle and its
    // approach from Barton Road open. No entrance off Millington Road.
    {
      kind: 'leaves',
      line: [
        [-749.6, 813.69],
        [-731.6, 815.12],
        [-710.65, 817.43],
      ],
      height: 1.52,
      depth: 1.12,
      tint: '#557439',
      sprays: 3,
    },
    {
      kind: 'leaves',
      line: [
        [-703.48, 818.47],
        [-687.62, 820.02],
        [-685.49, 821.97],
        [-686.1, 844.5],
      ],
      height: 1.43,
      depth: 1.18,
      tint: '#4c6c38',
      sprays: 4.5,
    },
    // The TL4055 returns pick out a strip of planting west of the church
    // drive. The frontage breaks between it and the end of the pickets.
    {
      kind: 'leaves',
      line: [
        [-657.7, 824.43],
        [-655.17, 824.83],
        [-654.52, 826.34],
        [-654.78, 841.84],
      ],
      height: 2.07,
      depth: 1.5,
      tint: '#496532',
      sprays: 3.6,
    },
  ],
  paving: [
    {
      ring: [gate[0], gate[1], [-671.02, 833], [-671.05, 831.73]],
      finish: 'stone:#928b7c',
    },
    // Estimated paved walks to the canopies off the mapped drive.
    {
      ring: [
        [-711.8, 823.6],
        [-737.75, 820.98],
        [-738.45, 825.62],
        [-737, 825.86],
        [-736.51, 822.48],
        [-722.48, 823.91],
        [-722.98, 827.93],
        [-721.52, 828.19],
        [-721.01, 824.09],
        [-711.8, 825.02],
      ],
      finish: 'asphalt:#898683',
    },
    {
      ring: [
        [-710.5, 832.5],
        [-704.2, 833.07],
        [-704.3, 834.62],
        [-710.65, 834.09],
      ],
      finish: 'asphalt:#898683',
    },
  ],
  shrubs: [
    [-674.12, 830.04, 0.97, '#687554'],
    [-674.17, 830.74, 1.06, '#627451'],
    [-674.22, 831.26, 0.73, '#677651'],
    [-674.26, 833.34, 0.82, '#5f6d49'],
    [-674.26, 834.18, 0.61, '#475441'],
    [-674.42, 838.65, 0.92, '#61734e'],
    [-674.46, 839.53, 1.23, '#5a7249'],
    [-674.49, 840.49, 1.07, '#567243'],
    [-672.5, 824.65, 1.63, '#4e612d'],
    [-666.02, 824.24, 1.32, '#6c7c3f'],
    [-656.85, 825.12, 2.54, '#567246'],
    [-653.73, 826.1, 1.82, '#617840'],
    [-653.57, 829.08, 1.64, '#487043'],
    [-653.78, 830.15, 1.71, '#446637'],
    [-653.67, 836.57, 1.48, '#415a35'],
    [-653.55, 838.45, 1.59, '#597843'],
    [-685.82, 824.45, 1.76, '#586835'],
    [-687.69, 821.03, 2.19, '#597539'],
    [-702.13, 823.91, 1.74, '#475928'],
    [-745.14, 822.52, 1.85, '#597238'],
    [-747.48, 821.32, 1.51, '#62783e'],
  ],
}

export default {
  bounds: [-751, 812, -652, 846],
  homes: ['w174922648', 'w175103919', 'w48799736'],
  walls: [
    ...guards(gardens).walls,
    ['north', fence[0], 0.11, 1.26],
    ['south', fence[1], 0.11, 1.26],
    ['gate', gate, 0.06, 1.25],
  ],
  // The short projection under the second hip extends 55 cm beyond
  // the main wall of the rectangular survey outline.
  solids: [['bay', plot([-671.498, 835.482], Math.atan2(-11.1, 0.1), 4.2, 0.55), 6.97]],
  // EA first-return heights on TL4055 (December 2019). The broad crown
  // over Millington Road spreads well east of its estimated trunk.
  trees: [
    [-746.97, 820.54, 10.59, 7.2],
    [-740.98, 816.66, 14.85, 10.6],
    [-734.53, 819.27, 14.27, 9.3],
    [-725.18, 820.4, 6.45, 5.2],
    [-716.18, 818.71, 11.82, 9.6],
    [-689.17, 822.87, 4.63, 3.4],
    [-686.62, 840.37, 21.85, 16.8],
    [-658.43, 824.36, 6.93, 6.7],
    [-654.57, 824.72, 7.62, 6.1],
    [-654.09, 840.66, 12.07, 7.6],
  ],
} satisfies PlacePlan
