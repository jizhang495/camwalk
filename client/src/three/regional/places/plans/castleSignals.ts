import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The centres of the crossings on Mount Pleasant (w665264599) and
// Castle Street (w1032682170). Positive u follows the road out of the
// junction. Positive v runs across it to the right.
export const mountYaw = -1.87
export const castleYaw = -0.588
export const mount = frameAt([-434, -1065], mountYaw)
export const castle = frameAt([-416, -1072.2], castleYaw)

// Rail positions estimated against the lamp and green cabinets in
// https://www.cambridge2000.com/cambridge2000/html/2020/P32119997.html
// and the two traffic heads in https://www.geograph.org.uk/photo/6674874.
// The stagger leaves openings opposite each of the four tactile kerbs.
export const rails: Vec2[][] = [
  [
    [-440.55, -1071.68],
    [-440.97, -1074.38],
    [-442.12, -1076.46],
    [-443.92, -1078.41],
  ],
  [mount(-5.39, 1.34), mount(-5.38, -0.62), mount(-3.54, -0.71), mount(-1.46, -0.8)],
  [castle(-4.68, 1.02), castle(-2.24, 1.13), castle(0.16, 1.22), castle(1.03, 1.23)],
  [castle(-0.84, -1.08), castle(1.24, -1.05), castle(3.37, -1.03), castle(5.48, -0.78)],
  [castle(-8.15, -6.39), castle(-6.12, -6.43), castle(-4.17, -6.46)],
]

type Head = [point: Vec2, facing: number]
export const poles: Head[] = [
  [[-440.56, -1071.19], mountYaw + Math.PI / 2],
  [mount(-2.24, 0.93), mountYaw - Math.PI / 2],
  [mount(1.98, -0.46), mountYaw + Math.PI / 2],
  [mount(-0.72, -7.25), mountYaw - Math.PI / 2],
  [castle(-4.45, -0.52), castleYaw - Math.PI / 2],
  [castle(-3.88, -6.39), castleYaw + Math.PI / 2],
  [castle(4.44, 0.98), castleYaw + Math.PI / 2],
  [castle(3.88, 8.45), castleYaw + Math.PI / 2],
  [[-431.37, -1090.97], castleYaw - Math.PI / 2],
]

export const noses: Head[] = [
  [mount(-5.88, 1.19), mountYaw - Math.PI / 2],
  [castle(-5.78, 0.13), castleYaw - Math.PI / 2],
  [castle(7.23, 0.57), castleYaw + Math.PI / 2],
]

export default {
  bounds: [-473, -1113, -395, -1055],
  walls: rails.map((line, i) => ['rail-' + i, line, 0.081, 1.06]),
  solids: [
    ...solids.posts(
      'signal',
      poles.map(([p]) => p),
      0.15,
      3.78
    ),
    ...solids.posts(
      'keep-left',
      noses.map(([p]) => p),
      0.34,
      1.07
    ),
  ],
} satisfies PlacePlan
