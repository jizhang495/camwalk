import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// MRRC west wall, measured south from the north corner. W044-A at
// n1760077351 falls between the two short steel rails in the 2016 view.
export const resonanceWall: Vec2[] = [
  [-1608.1, -573.9],
  [-1612.4, -537],
]
export const entrance = 14.845
export const rails = [entrance - 1.19, entrance + 1.19]
export const reach = 0.7

// Vacant Cavendish II ranges, MRRC and the service and cycle buildings
// south of Bragg. The Link has a street plan so both underpasses work.
// The green west of the service cabinet belongs to mottGreen.
export default {
  bounds: [-1620, -576, -1607, -535],
  homes: [
    'w14473479',
    'w14473637',
    'w14473159',
    'w14473193',
    'w14473027',
    'w164348277',
    'w164348280',
    'w164348303',
    'w164348333',
    'w370015569',
  ],
  walls: rails.map((u, i): NonNullable<PlacePlan['walls']>[number] => [
    'resonance-' + i,
    [offset(resonanceWall, u, 0.19), offset(resonanceWall, u, reach)],
    0.06,
    0.88,
  ]),
} satisfies PlacePlan
