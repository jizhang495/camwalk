import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The limes of Belvoir Road, the pillar box and the fence beside 13. The homes, the lamps
// and the parked cars are in streets/w3994651.ts.
//
// Nine limes stood at the kerbs in a count of 2017 in the De Freville Conservation Area
// Appraisal of May 2020. Places and heights are from the Environment Agency 1 m height
// survey of 11 December 2019, moved on to the kerb line. The first two are slight there and
// taken to be of the nine. Crowns are about a fifth wider than the bare ones of the survey,
// to be in leaf as in https://www.geograph.org.uk/photo/1458216 (25 August 2009).

/** Mapped line of the road. */
export const axis: Vec2[] = [
  [1072.3, -1059.4],
  [1058.6, -955.7],
  [1046.5, -858.8],
  [1048.4, -852.6],
  [1051.8, -849.5],
]
/** Metres along one segment, then to the right of it. West is right until the bend. */
export function at(segment: number, along: number, right: number): Vec2 {
  const [x, z] = axis[segment],
    [u, v] = axis[segment + 1],
    d = Math.hypot(u - x, v - z)
  const dx = (u - x) / d,
    dz = (v - z) / d
  return [x + dx * along - dz * right, z + dz * along + dx * right]
}
const lime = (segment: number, along: number, right: number, height: number, crown: number) => {
  const [x, z] = at(segment, along, right)
  return [+x.toFixed(2), +z.toFixed(2), height, crown, 'Tilia'] as [number, number, number, number, string]
}

/** Boards from the front garden of 13 to the gate behind the corner house, 1.8 m high. */
export const fence: Vec2[] = [[1051.6, -981.3], at(0, 80, 5.62), at(0, 89.1, 5.62)]
export const gate: Vec2[] = [at(0, 89.1, 5.62), at(0, 90.1, 5.62)]
export const back: Vec2[] = [at(0, 90.1, 5.62), [1052.6, -971.1]]
/** Copper beech before 40, kept in leaf through the winter on the photograph of December 2015. */
export const beech: Vec2[] = [
  [1056.05, -890.2],
  [1055.55, -886.2],
]
/** The pavement of Manhattan Drive ends square at the lane to the garages. This rounds the corner off. */
export const corner: Vec2[] = [
  [1051.62, -849.1],
  [1051.22, -846.68],
  [1050.6, -844.9],
  [1049.3, -844.5],
  [1047.45, -845.15],
]
export const cornerKerb: Vec2[] = [
  [1051.05, -846.6],
  [1050, -846.15],
  [1048.45, -845.95],
]
export const pillarBox = at(0, 91, -3.42)
/** The ninth lime is a bare trunk cut back to its fists, so it is not in the list of trees. */
export const pollard = at(0, 83, -3.5)

const [x, z] = pillarBox,
  [u, v] = pollard
export default {
  bounds: [1043, -1052, 1075, -842],
  trees: [
    lime(0, 14.5, -3.45, 9.5, 4.8),
    lime(0, 28.5, -3.45, 5.5, 3.4),
    lime(0, 57, -3.5, 10, 6.8),
    // The full crown before 9.
    lime(0, 71, 3.5, 12, 9.4),
    lime(0, 98, 3.5, 7, 6),
    // The tallest, before 28 and 30.
    lime(1, 35, -3.5, 13, 9.6),
    lime(1, 88, -3.5, 12.5, 9.4),
    lime(2, 2, 3.6, 11, 8),
  ],
  walls: [
    ['fence', fence, 0.12, 1.85],
    ['gate', gate, 0.1, 1.85],
    ['back', back, 0.12, 1.85],
    ['beech', beech, 0.75, 1.5],
  ],
  solids: [
    [
      'pillar-box',
      [
        [x - 0.26, z - 0.24],
        [x + 0.26, z - 0.24],
        [x + 0.26, z + 0.72],
        [x - 0.26, z + 0.72],
      ],
      1.45,
    ],
    [
      'pollard',
      [
        [u - 0.33, v - 0.33],
        [u + 0.33, v - 0.33],
        [u + 0.33, v + 0.33],
        [u - 0.33, v + 0.33],
      ],
      6,
    ],
  ],
} satisfies PlacePlan
