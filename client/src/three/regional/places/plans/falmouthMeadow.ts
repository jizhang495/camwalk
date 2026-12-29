import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Hugh Venables, 8 June 2023, https://www.geograph.org.uk/photo/7718318.
// Garden ends of Falmouth Avenue, Falmouth Close and Plymouth Close.
// Approximate rear boundary from the gables and the open corner in the
// photograph. Keep the six metre break and both service drives open.
export const brick: Vec2[] = [
  [-1280.2, -2215.7],
  [-1273.2, -2210],
  [-1266.2, -2204.3],
]
export const boards: Vec2[][] = [
  [brick[2], [-1260.3, -2199.5], [-1264.7, -2194.1]],
  [
    [-1268.4, -2189.4],
    [-1305, -2146],
  ],
]
export const high = 1.78

// Also streams the array on the slope of w860344402. The field rail
// along Lawrence Weaver Road and its young trees stay with that street.
export default {
  bounds: [-1374, -2229, -1246, -2145],
  walls: [
    ['brick', brick, 0.24, high],
    ['corner', boards[0], 0.11, high],
    ['gardens', boards[1], 0.11, high],
  ],
} satisfies PlacePlan
