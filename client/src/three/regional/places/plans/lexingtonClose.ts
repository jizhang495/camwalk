import type { Vec2 } from '../../../../geo'
import type { GarageRow } from '../../carisbrookeCourts'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// The 22 m rows face one another across w122106976. Eight doors
// fit each. The shallow slopes follow EA TL4060, the shutter order
// follows the local mixture of blue and white at Carisbrooke Road.
export const rows: Record<string, GarageRow> = {
  w184921702: [1, 'wwwbwwbw', 2.19, 2.42],
  w184921704: [3, 'bwwwbwbw', 2.21, 2.48],
}
// Bins and the bicycle appear in the November 2026 listing. They
// stand clear of the path but their present positions may differ.
// https://www.rightmove.co.uk/properties/95306433
export const cycle: Vec2 = [-475.284, -2099.246]
export const rails: Vec2[][] = [
  [
    [-460.75, -2144.224],
    [-460.237, -2144.939],
  ],
  [
    [-459.392, -2146.118],
    [-457.044, -2149.393],
  ],
  [
    [-457.044, -2149.393],
    [-460.729, -2152.035],
  ],
]
export const gardens = {
  edges: [
    {
      kind: 'hedge',
      line: [
        [-498.751, -2063.591],
        [-504.693, -2067.883],
      ],
      height: 1.71,
      depth: 0.74,
      tint: '#4b5f2b',
    },
    {
      kind: 'board',
      line: [
        [-485.345, -2080.339],
        [-486.047, -2079.378],
      ],
      height: 1.73,
      depth: 0.078,
      tint: '#445d39',
    },
    {
      kind: 'leaves',
      line: [
        [-470.344, -2102.315],
        [-473.573, -2104.691],
      ],
      height: 1.38,
      depth: 0.52,
      tint: '#676438',
    },
    {
      kind: 'privet',
      line: [
        [-430.016, -2137.535],
        [-432.043, -2134.632],
      ],
      height: 1.91,
      depth: 1.16,
      tint: '#455323',
    },
    {
      kind: 'privet',
      line: [
        [-468.013, -2141.352],
        [-463.921, -2138.342],
      ],
      height: 0.98,
      depth: 0.56,
      tint: '#555f33',
    },
    {
      kind: 'privet',
      line: [
        [-471.377, -2135.869],
        [-468.275, -2133.674],
      ],
      height: 0.89,
      depth: 0.67,
      tint: '#5a6841',
    },
  ],
  bins: [
    [-470.992, -2101.737, -2.2, '#4a6b35'],
    [-471.614, -2102.107, -2.2, '#344675'],
    [-472.214, -2102.524, -2.2, '#423e3d'],
    [-464.315, -2146.116, 0.95, '#424245'],
    [-463.749, -2145.704, 0.95, '#384a73'],
    [-463.16, -2145.325, 0.95, '#426135'],
  ],
  shrubs: [
    [-495.706, -2069.089, 0.77, '#657b32'],
    [-497.711, -2066.022, 0.56, '#56602e'],
    [-499.414, -2065.525, 0.8, '#627b42'],
    [-498.653, -2071.02, 0.81, '#7e783d'],
    [-499.441, -2069.109, 0.78, '#616442'],
    [-486.221, -2082.002, 0.75, '#846942'],
    [-485.164, -2087.891, 0.73, '#637135'],
    [-474.206, -2104.996, 0.97, '#81542f'],
    [-474.929, -2097.433, 0.63, '#4d5a29'],
    [-444.164, -2117.259, 0.68, '#c0c64a'],
    [-447.015, -2113.398, 0.63, '#c7c846'],
    [-436.9, -2140.109, 0.97, '#817b31'],
    [-432.29, -2137.72, 0.87, '#53632e'],
    [-482.75, -2117.49, 1.14, '#536731'],
    [-482.216, -2116.88, 0.79, '#81924a'],
  ],
} satisfies Yard
const fixed = guards(gardens)

export default {
  bounds: [-514, -2157, -429, -2063],
  homes: Object.keys(rows),
  walls: [
    ...fixed.walls,
    ...rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.098, 0.764]),
  ],
  solids: [...fixed.solids, ...bushes(gardens), ['cycle', plot(cycle, -2.2, 1.78, 0.49), 1.06]],
  trees: [
    // Orders 122816, 122812 and 122820, opposite Nos. 12–17.
    // EA first returns locate the crowns. Trunks are estimated.
    // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=66
    [-446.95, -2137.36, 11.61, 9.87, 'Fraxinus'],
    [-439.8, -2134.9, 6.22, 4.53, 'Celtis'],
    [-452.87, -2142.8, 8.95, 7.14, 'Sorbus'],
    // The smaller garden trees are in the individual sale views.
    // Their sizes, species and seasonal foliage are estimates.
    [-500.648, -2066.293, 3.36, 2.99, 'Malus'],
    [-477.212, -2099.46, 3.66, 3.34, 'Malus'],
    [-465.739, -2140.511, 3.71, 2.97, 'Prunus'],
    [-481.433, -2115.559, 4.62, 4.18, 'Sorbus'],
  ],
} satisfies PlacePlan
