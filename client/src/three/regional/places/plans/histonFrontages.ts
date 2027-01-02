import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// N Chadwick, looking along these streets from Histon Road. The
// through road has changed since the cycle scheme. Keep the signs and
// low rails on the side roads, clear of all the mapped crossings.
// https://www.geograph.org.uk/photo/5339775
// https://www.geograph.org.uk/photo/6659047
// https://www.geograph.org.uk/photo/6659050
// https://www.geograph.org.uk/photo/5695017
type Plate = [x: number, z: number, yaw: number, name: string, width: number]
export const plates: Plate[] = [
  [-412.13, -2820.85, 2.32, 'BLACKHALL ROAD', 1.55],
  [-413.18, -2831.99, 0.75, 'BLACKHALL ROAD', 1.55],
  [-396.37, -2615.7, 2.13, 'BROWNLOW ROAD', 1.51],
  [-396.63, -2632.36, 1.11, 'BROWNLOW ROAD', 1.51],
  [-353.07, -2125.57, -0.73, 'GILBERT CLOSE', 1.33],
]
export const signs: Vec2[] = [
  [-371.76, -2721.26],
  [-371.76, -2711.14],
]
// The low screen at the bend in w891095797. Its hidden return and
// any alterations to the stores after 2018 are uncertain.
export const screen: Vec2[] = [
  [-373.03, -2757.41],
  [-369.77, -2758.52],
  [-369.42, -2759.94],
]
// Leave w136507635, w136507632 and the southern entrances open.
// A timber rail on concrete posts separates the lawns from the walks.
export const rails: Vec2[][] = [
  [
    [-370.15, -2721.46],
    [-355.2, -2722.15],
    [-338.82, -2721.82],
  ],
  [
    [-370.38, -2711.26],
    [-366.67, -2711.23],
  ],
  [
    [-360.83, -2711.18],
    [-352.63, -2711.18],
  ],
  [
    [-345.34, -2711.19],
    [-336.58, -2711.16],
  ],
]
export const gardens: Yard = {
  edges: [
    // A low wall fronts the planted garden on the north corner.
    {
      kind: 'wall',
      line: [
        [-421.79, -2832.53],
        [-416.86, -2832.64],
      ],
      height: 0.5,
      depth: 0.23,
      tint: 'brick:#b98465',
    },
    {
      kind: 'hedge',
      line: [
        [-298.15, -2134.29],
        [-298.32, -2115.12],
      ],
      height: 2.24,
      depth: 1.52,
      tint: '#526539',
    },
    {
      kind: 'hedge',
      line: [
        [-298.32, -2112.07],
        [-298.34, -2109.36],
      ],
      height: 1.78,
      depth: 0.85,
      tint: '#53643a',
    },
    // The recessed stair at the front of Gilbert Close is reached by
    // w1587309933 through a gap in the privet.
    {
      kind: 'hedge',
      line: [
        [-353.37, -2131.23],
        [-353.08, -2126.57],
        [-351.11, -2124.55],
        [-338.02, -2124.04],
      ],
      height: 1.39,
      depth: 1.12,
      tint: '#57693c',
    },
    {
      kind: 'hedge',
      line: [
        [-333.98, -2124.07],
        [-329.47, -2124.18],
        [-328.07, -2127.65],
      ],
      height: 1.21,
      depth: 0.96,
      tint: '#586939',
    },
    {
      kind: 'hedge',
      line: [
        [-349.63, -2109.9],
        [-344.08, -2110.09],
      ],
      height: 1.38,
      depth: 1.06,
      tint: '#496334',
    },
  ],
  shrubs: [
    [-374.58, -2756.04, 3.36, '#334832'],
    [-373.59, -2756.61, 2.87, '#384927'],
    [-373.77, -2758.25, 2.68, '#35462e'],
    [-372.82, -2756.64, 1.67, '#3b532f'],
    [-364.07, -2771.42, 1.52, '#374532'],
    [-359.54, -2757.96, 1.12, '#3a532b'],
    [-358.63, -2758.06, 1.03, '#526531'],
    [-418.57, -2834.72, 3.15, '#3c5434'],
    [-420.83, -2833.79, 1.87, '#577038'],
    // The asphalt path w989158341 passes between the garden and verge.
    [-418.14, -2836.72, 2.17, '#40582a'],
    [-414.04, -2835.02, 1.66, '#395a37'],
    [-421.96, -2834.44, 1.33, '#6d813d'],
    [-349.01, -2125.11, 1.46, '#657437'],
    [-348.06, -2125.08, 1.31, '#57683d'],
    [-340.72, -2124.82, 1.43, '#5e7435'],
    [-331.38, -2125.08, 1.48, '#647945'],
    [-332.39, -2110.67, 1.44, '#526e36'],
    [-328.39, -2111.73, 1.13, '#71803f'],
    [-327.6, -2111.86, 0.91, '#506535'],
    [-409.68, -2631.93, 0.83, '#93a347'],
    [-407.9, -2631.97, 0.65, '#829846'],
    [-412.72, -2808.11, 0.78, '#80814a'],
    [-413.54, -2808.05, 0.53, '#8c5d48'],
    [-370.73, -2709.71, 1.61, '#677b47'],
    [-369.17, -2710.32, 0.95, '#4b6e39'],
    [-367.76, -2710.25, 0.88, '#648142'],
    [-352.03, -2708.78, 0.89, '#859250'],
    [-357.91, -2723.68, 1.32, '#46603b'],
    [-360.33, -2723.52, 1.04, '#4f6834'],
    [-368.54, -2710.17, 1.38, '#8d904d'],
  ],
  bins: [
    [-339.87, -2127.84, -0.08, '#454c49'],
    [-340.56, -2127.78, -0.08, '#41516a'],
  ],
  // Approximate positions on the paved fronts of 5 and 7 Brownlow.
  cars: [
    parked([-430.19, -2619.86], [-428.21, -2624.05], 5, 0.93),
    parked([-433.21, -2621.48], [-435.17, -2617.02], 2, 0.94),
  ],
}
const { walls, solids } = guards(gardens)
export default {
  bounds: [-448, -2838, -295, -2108],
  walls: [
    ...walls,
    ['screen', screen, 0.19, 1.96],
    ...rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.14, 0.66]),
  ],
  solids: [
    ...solids,
    ...bushes(gardens),
    ...plates.map(([x, z, yaw, , w], i): NonNullable<PlacePlan['solids']>[number] => [
      'plate-' + i,
      plot([x, z], yaw, w, 0.08),
      0.75,
    ]),
    ...signs.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['zone-' + i, post(p, 0.11), 3.45]),
  ],
  trees: [
    [-357.4, -2755.18, 8.64, 6.38],
    [-414.17, -2833.91, 11.25, 10.9, 'Betula'],
    [-418.86, -2837.72, 10.21, 8.86],
    [-372.8, -2709.33, 11.5, 9.49, 'Betula'],
    [-362.91, -2723.9, 9.17, 9.45],
    [-341.81, -2723.24, 10.52, 10.58],
    [-334.16, -2708.96, 10.81, 10.66],
    [-350.96, -2705.6, 11.48, 10.14, 'Betula'],
    [-398.35, -2617.78, 11.56, 7.67, 'Betula'],
    [-411.5, -2631.71, 15.07, 10.11, 'Betula'],
    [-399.53, -2632.63, 11.79, 8.5, 'Betula'],
    [-329.02, -2110.23, 12.32, 13.48],
    [-327.32, -2126.17, 10.67, 10.52],
  ],
} satisfies PlacePlan
