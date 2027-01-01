import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { guards, type Quad, type Yard } from '../../yardPlan'

// One taper between the former offices and the flats, 46.63 m from
// Newmarket Road to the steps. The mapped walls leave only 5.86 m at
// the north end. The 2019 EA DTM trough and the photograph of the
// corner both favour more footway on the west. Keep a full walk there,
// a kerb by the salon wall and at least 4.36 m between the two kerbs.
// Preserve the cycle crossing and the entrance to the rear car park.
// https://www.onthemarket.com/details/18909498/
// https://redshawfamily.wixsite.com/nailsandbeauty
export const lane = 'w3752189'
export const east: Edge = [
  [0, 2.95, 4.43],
  [4.96, 2.95, 4.43],
  [8.36, 2.55, 3.54],
  [10.36, 2.32, 2.93],
  [12.18, 2.145, 2.293],
  [19.18, 2.212, 2.377],
  [24.24, 2.316, 2.473],
  [28.4, 2.77, 3.98],
  [32.64, 2.95, 4.43],
  [46.65, 2.95, 4.43],
]
export const west: Edge = [
  [0, 2.95, 4.43],
  [4.96, 2.95, 4.43],
  [7.08, 2.57, 3.94],
  [10.53, 2.191, 3.525],
  [13.17, 2.23, 3.552],
  [21.38, 2.284, 3.636],
  [24.24, 2.474, 3.96],
  [33.84, 2.562, 4.096],
  [40.63, 2.95, 4.43],
  [46.65, 2.95, 4.43],
]

const rectangle = (origin: Vec2, dir: Vec2) => {
  const p = wayFrame([origin, dir])
  return (a: number, b: number, u: number, v: number): Quad => [
    p(a, -u).at,
    p(b, -u).at,
    p(b, -v).at,
    p(a, -v).at,
  ]
}
const flats = rectangle([2961.5, -922.3], [2949.5, -922.9])
const house = rectangle([2986.7, -874.4], [2986.1, -863.1])

// The red paving in front of 2 wraps around from the garage.
// The photographed gate and brickwork close the gap to 1A.
// https://www.rightmove.co.uk/house-prices/details/9ac08218-69ce-4b95-9f30-bbd80d7e42ae
const pavers = 'herringbone:#b07b67'
const at = wayFrame([
  [2986.7, -874.4],
  [2986.1, -863.1],
])
const fence = (u: number) => at(u, -3.52).at
const brick = 'gault:#b78a5f:#92714e:0.32'
export const garden: Yard = {
  paving: [
    { ring: house(-6.42, 0.75, -3.47, 3.54), finish: pavers, y: -0.016 },
    { ring: house(0.75, 11.43, -3.47, 0.73), finish: pavers, y: -0.016 },
    // Photo from Newmarket Road. The paved walk skirts a narrow bed of gravel.
    { ring: flats(-0.27, 12.04, -2.49, 0.14), finish: 'aggregate:#b5a28b', y: -0.016 },
    { ring: flats(-0.41, 12.12, -5.09, -2.48), finish: 'asphalt:#96897c', y: -0.02 },
  ],
  edges: [
    { kind: 'wall', line: [fence(-7.51), fence(-4.67)], height: 1.81, tint: brick },
    { kind: 'palings', line: [fence(-4.67), fence(-3.52)], height: 1.63, tint: '#62413e' },
    { kind: 'wall', line: [fence(-3.52), fence(-2.45)], height: 1.79, tint: brick },
  ],
  shrubs: [
    [...at(-5.28, -3.19).at, 0.626, '#669347'],
    [...at(-3.04, -3.22).at, 0.51, '#709c46'],
    [...at(10.74, 2.37).at, 0.87, '#576834'],
  ],
}
const fixed = guards(garden)
export default {
  bounds: [2949, -929, 2992, -862],
  homes: ['w1304923074', 'w169994350'],
  ways: [lane],
  walls: fixed.walls,
  kerbs: { [lane]: { [-1]: east, 1: west } },
  solids: [
    ['north-gable', flats(3.16, 9.32, -0.64, 0.01), 6.21],
    ['stair', house(5.85, 8.45, -0.34, 0.02), 4.66],
    ['garage', house(-2.46, 0.82, 3.47, 8.76), 2.52],
  ],
} satisfies PlacePlan
