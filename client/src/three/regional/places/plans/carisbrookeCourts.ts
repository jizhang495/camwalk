import type { Vec2 } from '../../../../geo'
import type { GarageRow } from '../../carisbrookeCourts'
import type { PlacePlan } from '../../places'
import { guards, plot, type Quad, type Yard } from '../../yardPlan'

// Front edge and door order facing the row, then eaves at front and
// back in metres. The bend has the photographed pair on w126289945.
// Door counts on the other court follow the same spacing. Depths and
// slopes are from the 2022 EA TL4060 last returns.
export const rows: Record<string, GarageRow> = {
  w366456252: [3, 'wwwbwwwwww', 2.22, 2.49],
  w953822585: [1, 'wbbwwwbbbb', 2.24, 2.5],
  w162923900: [0, 'bwwwwbbwbbwbbww', 2.21, 2.47],
  w162923908: [2, 'wwbw', 2.19, 2.42],
  w162923936: [2, 'wwbbwwwbbw', 2.2, 2.44],
  w929225842: [0, 'bbww', 2.24, 2.45],
}

// The timber screen in the 2026 letting is beyond the end of the
// mapped service lane. Place the bins on the lawn beside the privet, away
// from the narrow path w1005437476 behind the garages.
export const yard = {
  edges: [
    {
      kind: 'board',
      line: [
        [-513.6, -2215],
        [-512.272, -2214.021],
        [-517.461, -2207.162],
        [-519.5, -2208.7],
      ],
      height: 1.83,
      tint: '#594941',
    },
    {
      kind: 'board',
      line: [
        [-510.9, -2222.2],
        [-510.119, -2221.63],
        [-511.689, -2219.471],
      ],
      height: 1.77,
      tint: '#79503d',
    },
    {
      kind: 'privet',
      line: [
        [-523.922, -2231.626],
        [-522.153, -2230.302],
      ],
      depth: 0.51,
      height: 1.52,
      tint: '#49602e',
    },
  ],
  bins: [
    [-521.78, -2230.032, -2.2, '#42484d'],
    [-521.172, -2229.576, -2.2, '#405232'],
    [-520.563, -2229.121, -2.2, '#2c3f58'],
  ],
} satisfies Yard

// The obstruction is the woody core of each shrub, inside the foliage.
export const shrubs: [number, number, number, number, string][] = [
  [-514.129, -2240.683, 2.14, 1.85, '#3e5a31'],
  [-515.883, -2238.373, 2.4, 2.33, '#557c35'],
  [-516.652, -2234.443, 1.62, 2.12, '#4f6827'],
  [-519.382, -2230.197, 1.79, 1.03, '#698034'],
]
export const table: Vec2 = [-521.53, -2233.43]
export const yaw = -2.2
const fixed = guards(yard)

export default {
  bounds: [-540, -2250, -457, -2205],
  homes: Object.keys(rows),
  walls: fixed.walls,
  solids: [
    ...fixed.solids,
    ...shrubs.map(([x, z, w, h], i): [string, Quad, number] => [
      'shrub-' + i,
      plot([x, z], yaw, w * 0.48, w * 0.48),
      h * 0.77,
    ]),
    ['table', plot(table, yaw, 1.87, 0.71), 0.814],
  ],
  // Council schedule 02225, page 31. Sorbus positions are estimated
  // inside the crowns present in the EA first returns.
  // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=31
  trees: [
    [-527.39, -2238.4, 4.47, 3.36, 'Sorbus'],
    [-517.4, -2242.73, 5.27, 3.56, 'Sorbus'],
    [-508.29, -2248.25, 5.03, 3.85, 'Sorbus'],
    [-496.72, -2259.1, 5.75, 4.12, 'Sorbus'],
  ],
} satisfies PlacePlan
