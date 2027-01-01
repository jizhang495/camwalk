import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

export const front300 = [1676.7, 0, -3150.4, Math.atan2(3.6, 8.3)] as const
export const side302 = [1674.2, 0, -3195, Math.atan2(13.2, -24.1)] as const
export const front306 = [1598, 0, -3169, Math.atan2(40, 21.4)] as const

function region([x, , z, yaw]: readonly number[]) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
}

const court = region(front300),
  side = region(side302),
  office = region(front306)

// The 2025 floor plan and the measured flat roof both show an extra bay
// between the west wing and the entrance. Close this gap in the footprint.
export const bay: Vec2[] = [
  [33.125, -19.4],
  [27.977, -19.4],
  [25.572, -20.654],
  [21.413, -20.654],
  [21.413, -13.349],
]
const point = (i: number) => office(...bay[i])
const mid = office(bay[2][0], -13.347),
  end = office(bay[1][0], -13.336)

export const hedges: Vec2[][] = [
  [
    [-14.774, -5.616],
    [-13.804, -3.373],
    [-10.728, -3.23],
  ],
  [
    [-20.675, -27.683],
    [-23.84, -25.86],
  ],
  [
    [26.486, -29.679],
    [28.159, -29.34],
  ],
  [
    [17.171, -22.916],
    [12.137, -23.716],
  ],
  [
    [-2.413, -23.874],
    [-5.858, -21.866],
  ],
]
export const flank: Vec2[][] = [
  [
    [1.473, 1.807],
    [11.836, 1.807],
  ],
  [
    [21.724, 2.117],
    [27.283, 2.191],
  ],
]
export const bollards: Vec2[] = [
  [-5.637, -4.312],
  [-3.018, -4.208],
]
export const lamp: Vec2 = [11.84, -28.616],
  mirror: Vec2 = [5.481, -25.775]
export const store: Vec2 = [13.139, -1.784]

export default {
  bounds: [1587, -3212, 1693, -3147],
  solids: [
    ['stand', plot(court(...store), front300[3], 3.866, 2.35), 2.118],
    ['post-a', post(court(...bollards[0]), 0.121), 0.921],
    ['post-b', post(court(...bollards[1]), 0.121), 0.921],
    ['lamp', post(court(...lamp), 0.155), 4.624],
    ['mirror', post(court(...mirror), 0.087), 2.183],
    ['west', [point(3), point(2), mid, point(4)], 7.251],
    ['link', [point(2), point(1), end, mid], 7.251],
    ['lobby', [point(1), point(0), office(30.355, -13.328), end], 7.251],
  ],
  walls: [
    ...hedges.map((line, i): [string, Vec2[], number, number] => [
      'bed-' + i,
      line.map(([x, z]) => court(x, z)),
      0.904,
      1.201,
    ]),
    ...flank.map((line, i): [string, Vec2[], number, number] => [
      'side-' + i,
      line.map(([x, z]) => side(x, z)),
      1.361,
      1.354,
    ]),
  ],
  trees: [
    [...court(-25.97, -24.362), 7.142, 4.472, 'Acer'],
    [...court(-21.902, -28.559), 6.798, 4.288, 'Acer'],
    [...side(31.201, 1.647), 8.286, 6.131, 'Acer'],
    [...court(17.651, 6.65), 11.45, 7.941, 'Acer'],
    [...court(20.625, 0.312), 9.981, 6.359, 'Acer'],
    [...court(2.586, 12.838), 6.485, 4.225, 'Acer'],
    [...court(11.164, 15.759), 6.833, 4.927, 'Acer'],
    [...office(52.567, -36.27), 13.627, 8.761, 'Acer'],
  ],
} satisfies PlacePlan
