import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Segment 1 of w4076018, metres from its eastern end and towards
// the north pavement. The mapped 7.1 m carriageway has 1.48 m walks.
export const at = (s: number, v: number): Vec2 => [
  -13.2 - 0.886995 * s + 0.461779 * v,
  -1566 - 0.461779 * s - 0.886995 * v,
]

// Hale Avenue looking towards Stretten Avenue, April 2026. Tall
// hedge below the box dormer, low wall, white blossom and a dark
// timber fence opposite. Both sides have marked parking flanking a
// faint broken line. Estimate lengths, heights, finishes and stem
// position from the mapped frontages and paths. Leave the angled
// approach to w169347577 and the paved strip at w1068307411 open.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=jFROJtMcM_xs0jKbW_RsRA&heading=117.50&pitch=-6.30&fov=90
export const tree = at(16.2, -8.86)
const [x, z] = tree
export default {
  bounds: [-49, -1595, -22, -1563],
  walls: [
    ['hedge', [at(42.16, 9.04), at(41.86, 6.45), at(31.4, 6.35), at(19.8, 6.55)], 1.06, 2.28],
    ['boards', [at(11.92, -5.27), at(15.58, -5.27)], 0.1, 1.69],
    ['east', [at(15.63, -5.27), at(27.99, -5.27)], 0.28, 0.68],
    ['west', [at(30.3, -5.27), at(35.84, -5.27)], 0.28, 0.68],
  ],
  solids: [
    [
      'tree',
      [
        [x - 0.15, z - 0.15],
        [x + 0.15, z - 0.15],
        [x + 0.15, z + 0.15],
        [x - 0.15, z + 0.15],
      ],
      3,
    ],
  ],
} satisfies PlacePlan
