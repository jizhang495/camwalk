import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// Frames on the five actual frontage lines, looking out to the street.
export const first = frameAt([-10.2, -3177.8], Math.atan2(1.1, -7.6))
const third = frameAt([-1.2, -3168.3], Math.atan2(6.2, -5.2))
export const fifth = frameAt([3.3, -3163], Math.atan2(5.3, -4.5))
export const seventh = frameAt([9.1, -3144.5], Math.atan2(8.6, 0.8))
const turn = frameAt([9.9, -3153.1], Math.atan2(4.7, -3.4))
const ninth = frameAt([8.5, -3139.6], Math.atan2(4.9, 0.6))
const tail = frameAt([2.3, -3134.4], Math.atan2(5.2, 6.2))
export const lamp = [11.871, -3144.558] as [number, number]
export const blade = [-30.918, -3181.37] as [number, number]
export const angle = Math.atan2(2.3, -28.3)
export const garden: Yard = {
  paving: [
    {
      ring: [first(-0.055, 0.013), first(7.721, 0.016), first(7.638, 2.717), first(-1.397, 2.767)],
      finish: 'herringbone:#9f7558',
      y: -0.017,
    },
    {
      ring: [first(7.661, -6.394), first(9.447, -6.511), first(9.495, -0.003), first(7.67, 0.012)],
      finish: 'aggregate:#a38b6f',
      y: -0.018,
    },
    {
      ring: [
        turn(-0.013, 0.024),
        turn(5.834, 0.012),
        fifth(-0.014, -1.844),
        fifth(6.943, -0.018),
        third(8.073, 0.062),
        third(8.027, 2.249),
        turn(-0.043, 2.153),
      ],
      finish: 'herringbone:#aa7e5f',
      y: -0.017,
    },
    {
      ring: [ninth(-0.132, 0.016), seventh(8.679, 0.019), seventh(8.68, 1.856), ninth(-0.151, 5.215)],
      finish: 'herringbone:#b08262',
      y: -0.018,
    },
    {
      ring: [tail(-0.181, 0.019), tail(8.121, 0.017), tail(8.121, 4.598), tail(-0.184, 4.542)],
      finish: 'herringbone:#ae8163',
      y: -0.017,
    },
    {
      ring: [seventh(3.957, 0), seventh(5.314, 0), seventh(5.324, 1.197), seventh(3.973, 1.188)],
      finish: 'flags:#bbaa87',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [
        [-20.327, -3179.367],
        [-20.641, -3176.831],
      ],
      height: 0.956,
      depth: 0.277,
      tint: '#bc8c63',
      coping: '#975633',
    },
    {
      kind: 'wall',
      line: [
        [-20.641, -3176.831],
        [-28.122, -3177.855],
        [-28.625, -3174.355],
      ],
      height: 1.718,
      depth: 0.261,
      tint: '#c5956d',
      coping: '#a85934',
    },
    {
      kind: 'leaves',
      line: [
        [-21.129, -3179.269],
        [-24.742, -3178.765],
        [-28.286, -3179.728],
        [-32.523, -3180.142],
      ],
      depth: 1.197,
      height: 1.091,
      tint: '#617039',
    },
    {
      kind: 'privet',
      line: [ninth(0.247, 0.653), ninth(4.806, 0.651)],
      height: 0.953,
      depth: 0.819,
      tint: '#475326',
    },
    {
      kind: 'privet',
      line: [seventh(6.289, 0.751), seventh(8.772, 0.651), turn(1.343, 0.667), turn(4.662, 0.796)],
      height: 1.078,
      depth: 0.746,
      tint: '#597829',
    },
    {
      kind: 'leaves',
      line: [seventh(0.474, 0.865), seventh(2.967, 0.878)],
      height: 0.603,
      depth: 0.457,
      tint: '#75502a',
    },
    {
      kind: 'privet',
      line: [tail(0.441, 1.174), tail(2.712, 1.172)],
      height: 0.889,
      depth: 0.676,
      tint: '#5a6c32',
    },
  ],
  shrubs: [
    [-21.571, -3179.809, 0.738, '#776938'],
    [-23.587, -3179.822, 0.816, '#687840'],
    [-26.273, -3179.467, 0.856, '#818049'],
    [-29.577, -3179.348, 0.916, '#727440'],
    [...seventh(7.368, 1.297), 0.451, '#89915b'],
  ],
  cars: [parked(ninth(1.928, 2.921), ninth(0.511, 2.921), 3, 0.946)],
}
const { walls, solids } = guards(garden)
solids.push(['lamp', post(lamp, 0.128), 6.256])
walls.push([
  'sign',
  [
    [-30.083, -3181.304],
    [-31.752, -3181.438],
  ],
  0.093,
  1.134,
])
export default {
  homes: ['w262423580', 'w262423581', 'w262423582', 'w262423583', 'w262423584'],
  bounds: [-36, -3186, 18, -3127],
  walls,
  solids,
  trees: [
    [-22.507, -3179.058, 5.712, 3.541],
    [-28.884, -3178.668, 6.593, 4.287],
    [-31.167, -3179.776, 5.447, 2.856],
  ],
} satisfies PlacePlan
