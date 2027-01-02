import type { Vec2 } from '../../../../geo'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Titan House, Castle Street. The garden tapers as the footway approaches
// the drive into Castle Park. The U-shaped crossing rails are separate.
export const garden = ruler([
  [-410.3, -1081.9],
  [-386.3, -1060.1],
])
export const rail = [garden.at(1.64, 1.88), garden.at(15, 1.27), garden.at(32.24, 0.61)]

// Recessed clock wing of the Sir Isaac Newton. Keep the pavement open.
export const yard = ruler([
  [-374, -1050],
  [-369, -1045.1],
])
export const benches = [1.15, 3.32]

export default {
  bounds: [-412, -1082, -368, -1043],
  homes: ['w141699674', 'w48630013'],
  // Both street photographs show a broad crown behind the clock wing.
  // The estimated trunk is on the pub side of the Castle Park drive.
  trees: [[-369.2, -1061.6, 12.25, 9.1]],
  walls: [
    ['titan', rail, 0.09, 0.46],
    ...benches.map((u, i): [string, Vec2[], number, number] => [
      'pub-' + i,
      [yard.at(u - 0.82, 0.56), yard.at(u + 0.82, 0.56)],
      0.92,
      0.75,
    ]),
    ['pub-pots', [yard.at(4.87, 0.38), yard.at(6.23, 0.38)], 0.65, 1.72],
  ],
} satisfies PlacePlan
