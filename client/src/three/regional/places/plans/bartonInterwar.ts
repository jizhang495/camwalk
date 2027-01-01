import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, post, type Edge, type Yard } from '../../yardPlan'

// The first 22 metres east of the Stephen Taylor Court drive.
// John Sutton, from St Mark's Court on 3 January 2022.
// https://www.geograph.org.uk/photo/7059665
export const lamp: Vec2 = [-772.58, 810.34]
const line = (left: number, right: number, inset: number): Vec2[] =>
  [left, right].map((x) => [x, 812.06 + inset + (x + 763) * 0.08])
function front(left: number, right: number, height: number): Edge[] {
  return [
    {
      kind: 'wall',
      line: line(left, right, -0.53),
      height: 0.58,
      tint: 'gault:#a19474',
      coping: 'gault:#887f6b',
    },
    { kind: 'privet', line: line(left, right, 0.064), height, depth: 1.04, tint: '#566331' },
  ]
}
export const gardens: Yard = {
  edges: [
    ...front(-772.94, -768.17, 1.85),
    ...front(-766.93, -763.18, 1.79),
    ...front(-763.14, -759.15, 1.49),
    ...front(-756.05, -749.88, 1.53),
    {
      kind: 'leaves',
      line: [
        [-772.86, 811.69],
        [-773.58, 820.28],
      ],
      height: 1.95,
      depth: 0.94,
      tint: '#475c34',
    },
    {
      kind: 'leaves',
      line: [
        [-762.94, 812.38],
        [-763.44, 820.44],
      ],
      height: 1.11,
      depth: 1.04,
      tint: '#576735',
    },
  ],
  paving: [
    {
      ring: [
        [-768.12, 810.18],
        [-766.99, 810.26],
        [-767.02, 812.48],
        [-764.31, 819.24],
        [-765.52, 819.33],
        [-768.11, 812.58],
      ],
      finish: 'aggregate:#b6a692',
    },
    {
      ring: [
        [-765.52, 819.33],
        [-764.31, 819.24],
        [-763.76, 825.83],
        [-765.04, 825.77],
      ],
      finish: 'flags:#afa492',
    },
    {
      ring: [
        [-759.11, 810.81],
        [-756.12, 811.07],
        [-757.69, 822.76],
        [-761.36, 822.48],
      ],
      finish: 'aggregate:#aba38f',
    },
    {
      ring: [
        [-760.24, 822.56],
        [-758.92, 822.65],
        [-759.21, 826.31],
        [-760.61, 826.18],
      ],
      finish: 'flags:#afa492',
    },
  ],
  shrubs: [
    [-771.92, 814.18, 1.57, '#687e39'],
    [-770.65, 813.95, 1.28, '#6f7a47'],
    [-772.27, 819.51, 1.53, '#496330'],
    [-766.61, 818.55, 1.09, '#566b45'],
    [-763.15, 815.44, 2.28, '#617033'],
    [-763.1, 818.31, 2.17, '#495c30'],
    [-762.69, 820.87, 1.69, '#607639'],
    [-754.8, 814, 1.21, '#517044'],
    [-752.21, 813.79, 1.44, '#637d46'],
    [-753.94, 820.97, 1.28, '#64814f'],
    [-751.38, 820.99, 1.78, '#686439'],
  ],
}
export default {
  bounds: [-775, 809, -748, 828],
  homes: ['w175292538', 'w175292552'],
  walls: guards(gardens).walls,
  solids: [['lamp', post(lamp, 0.18), 9.25]],
  // Tallest returns over the two front gardens on TL4055. The trunk
  // positions are estimates inside the wall, away from the drives.
  trees: [
    [-771.51, 814.12, 4.23, 3.1],
    [-762.94, 816.07, 4.9, 3.95],
    [-754.28, 815.33, 6.71, 4.64],
    [-751.44, 814.21, 7.04, 4.36],
  ],
} satisfies PlacePlan
