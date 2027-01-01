import type { Vec2 } from '../../../../geo'
import type { GarageRow } from '../../carisbrookeCourts'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// The two short rows on w929225841 have the same bay spacing as
// the nearby court on w126289945. Four leaves fit each 10.1 m run.
// Their colours are estimates. Front and rear levels are from the
// TL4060 sections, facing the concrete service strip.
export const rows: Record<string, GarageRow> = {
  w929225839: [0, 'wwwb', 2.17, 2.38],
  w929225840: [2, 'wbww', 2.19, 2.36],
}

// Schedule 02225 lists three Turkish hazels on the grass by No. 8.
// The three first-return peaks occupy the triangular strip between
// w4076157 and w932155227 in the 2022 TL4060 composite. Species are
// recorded for the group. Exact trunk positions are estimates.
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=16
export const green = {
  edges: [
    {
      kind: 'privet',
      line: [
        [-397.97, -2172.73],
        [-397.86, -2169.84],
      ],
      height: 1.52,
      depth: 0.71,
      tint: '#48612a',
    },

    {
      kind: 'privet',
      line: [
        [-417.14, -2194.6],
        [-413.87, -2194.69],
      ],
      height: 1.73,
      depth: 0.94,
      tint: '#4d5926',
    },
    {
      kind: 'privet',
      line: [
        [-385.12, -2157.49],
        [-385.18, -2151.93],
      ],
      height: 1.87,
      depth: 1.33,
      tint: '#3e5324',
    },
    {
      kind: 'board',
      line: [
        [-385.16, -2151.96],
        [-385.26, -2149.84],
      ],
      height: 1.77,
      tint: '#654f3f',
    },
  ],
  // Short-term occupancy only. The pale hatchbacks share the aprons
  // at No. 31 and the side of No. 15 in the sale photographs.
  cars: [
    parked([-416.66, -2184.49], [-419.32, -2184.51], 4, 0.87),
    parked([-403.3, -2248.93], [-405.81, -2248.95], 2, 0.89),
  ],
  bins: [
    [-399.37, -2205.46, Math.PI / 2, '#424548'],
    [-399.36, -2204.77, Math.PI / 2, '#445332'],
  ],
} satisfies Yard
// Timber planter with a trellis, against the side room at No. 23.
// Keep the shared entrance to the adjoining garage clear.
export const screen: Vec2 = [-400.555, -2182.92]
export const angle = -1.6065
const fixed = guards(green)
export default {
  walls: fixed.walls,
  solids: [...fixed.solids, ['trellis', plot(screen, angle, 2.43, 0.57), 1.61]],
  homes: Object.keys(rows),
  bounds: [-437, -2295, -384, -2148],
  trees: [
    [-423.3, -2244.78, 7.29, 4.02, 'Corylus'],
    [-419.39, -2241.67, 6.84, 4.56, 'Corylus'],
    [-419.24, -2246.66, 6.28, 3.97, 'Corylus'],

    // Gardens. The bare branches at No. 14 and the clipped evergreens
    // beside Nos. 23 and 26 are identified by form. Species and growth
    // since the photographs are estimates.
    [-416.46, -2192.48, 4.81, 3.41, 'Prunus'],
    [-397.73, -2189.18, 3.96, 1.86, 'Cupressus'],
    [-399.38, -2189.26, 5.18, 2.51, 'Cupressus'],
    [-401.26, -2189.32, 4.48, 2.34, 'Cupressus'],
    [-400.18, -2206.07, 2.46, 1.03, 'Cupressus'],
    [-401.24, -2206.03, 3.17, 1.34, 'Cupressus'],
    [-401.66, -2204.46, 2.74, 1.24, 'Cupressus'],
    [-400.67, -2223.21, 3.34, 2.4, 'Salix'],
  ],
} satisfies PlacePlan
