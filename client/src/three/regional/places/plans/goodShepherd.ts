import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, thicketEnds, type Yard } from '../../yardPlan'

// West end of w136405618 towards the entrance, then inwards. Leave all
// four mapped paths, especially w310647201 between church and hall, open.
const west: Vec2[] = [
  [611.3, -2393.4],
  [600.6, -2382.8],
]
export const at = (s: number, d: number) => offset(west, s, -d)
export const garden = {
  edges: [
    {
      kind: 'leaves',
      line: [at(15.435, 1.292), at(15.435, 22.716)],
      height: 0.91,
      depth: 0.656,
      tint: '#757736',
      sprays: 3.4,
    },
  ],
  shrubs: [
    [...at(0.677, -0.462), 1.148, '#627038'],
    [...at(1.973, -0.453), 1.061, '#788545'],
    [...at(10.364, -0.373), 0.824, '#769247'],
    [...at(11.302, -0.534), 0.693, '#4b733a'],
    [...at(15.345, 4.73), 1.108, '#718040'],
    [...at(15.311, 9.28), 1.018, '#6f8440'],
    [...at(15.303, 13.787), 0.941, '#97a14a'],
    [...at(15.312, 18.88), 0.939, '#6a833e'],
    [...at(15.316, 21.381), 0.92, '#6a8344'],
    [...at(-4.528, 4.135), 0.736, '#586e3a'],
    [...at(-4.48, 4.976), 0.732, '#70834a'],
    [...at(-4.646, -4.044), 0.577, '#899c4b'],
    [...at(-4.639, -3.529), 0.422, '#708735'],
    [...at(-4.598, -2.727), 0.493, '#715934'],
    [...at(-4.576, -1.649), 0.601, '#7a8b40'],
    [...at(-4.477, -0.666), 0.518, '#596f28'],
    [...at(-4.373, 0.032), 0.485, '#869440'],
    [...at(-6.164, 8.587), 1.331, '#678349'],
    [...at(-7.767, 8.816), 1.067, '#63773e'],
    [...at(-9.872, 8.89), 0.787, '#759146'],
    [...at(-11.282, 9.12), 1.487, '#647539'],
    [...at(-12.771, 9.361), 1.286, '#788c48'],
    [...at(-14.037, 9.426), 1.099, '#75863a'],
    [...at(-15.051, 9.544), 0.797, '#829845'],
    [...at(-0.326, 13.88), 0.81, '#677e36'],
    [...at(-0.342, 20.016), 0.88, '#628843'],
  ],
} satisfies Yard

export default {
  bounds: [590, -2406, 634, -2365],
  // EA TL4560 first returns over bare earth, checked against both
  // REACH Ely views. The heights locate crowns rather than exact trunks.
  trees: [
    [...at(22.039, 4.143), 12.44, 8.593],
    [...at(25.84, 19.43), 11.32, 8.11],
    [...at(32.54, -0.44), 10.31, 7.09],
    [...at(-4.24, 35.38), 7.53, 5.83],
  ],
  walls: guards(garden).walls,
  solids: [...bushes(garden), ...thicketEnds(garden)],
} satisfies PlacePlan
