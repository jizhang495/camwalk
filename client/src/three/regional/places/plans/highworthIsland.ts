import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Least-squares circle through the seven mapped arcs between Highworth
// Avenue, the two halves of Milton Road and Elizabeth Way. The central
// carriageway radius is 18.24 m. Keep the kerb inside its 4 m half-width.
export const centre: Vec2 = [992.963, -1689.314]
export const radius = 13.926
export function polar(angle: number, distance: number, offset = 0): Vec2 {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  return [centre[0] + distance * c - offset * s, centre[1] + distance * s + offset * c]
}

// Royal Mail CB4 181. The red box is against the hedge, clear of
// the crossing. December 2026 OSM n297935853 and the overhead June
// 2024 image place it at this corner.
export const post: Vec2 = [976.98, -1723.79]

// Six heads on the splitters and three on the island face the
// controlled arms. The June aerial fixes the sides of the crossings.
// Shift the stems inside our narrower refuges and estimate one phase
// of the lights since commissioning. Omit the construction covers.
// https://www.greatercambridge.org.uk/news/milton-road-elizabeth-way-roundabout
export const signals: [Vec2, number, boolean][] = [
  [[1009.65, -1705.16], -0.8849, true],
  [[1011.02, -1703.48], 2.2567, true],
  [[1011.04, -1674.04], -2.4782, false],
  [[1009.32, -1672.7], 0.6634, false],
  [[975.06, -1675.86], -4.0806, true],
  [[974.34, -1676.84], -0.939, true],
  [[1004.14, -1696.4], 3.7064, false],
  [[995.8, -1676.39], 1.7871, true],
  [[982.67, -1681], 0.6794, false],
]

function foot(name: string, [x, z]: Vec2, r: number, height: number): NonNullable<PlacePlan['solids']>[number] {
  return [
    name,
    [
      [x - r, z - r],
      [x - r, z + r],
      [x + r, z + r],
      [x + r, z - r],
    ],
    height,
  ]
}

export default {
  bounds: [962, -1749, 1037, -1660],
  solids: [
    foot('postbox', post, 0.25, 1.415),
    ...signals.map(([at], i) => foot('signal-' + i, at, 0.071, 3.95)),
  ],
  // Trunks retain all ten island positions and both trees on each of the
  // four verges. The June 2024 photographs show new trees with short
  // crowns. Estimate heights after another two growing seasons.
  // https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
  trees: [
    [984.3, -1682.8, 5.152, 2.421],
    [986.4, -1680.5, 4.733, 2.004],
    [995.5, -1679.6, 5.138, 2.157],
    [999.3, -1681.2, 4.733, 2.114],
    [1001.6, -1684.1, 4.342, 1.897],
    [1001.5, -1694, 4.823, 2.338],
    [998.6, -1696.6, 5.169, 2.118],
    [990, -1698.5, 4.627, 2.302],
    [983.6, -1693.1, 5.319, 2.586],
    [986.3, -1697, 4.939, 2.007],
    [969.4, -1697.9, 4.931, 2.207],
    [968.4, -1688.9, 5.469, 2.539],
    [987.4, -1666.8, 4.672, 2.189],
    [995.1, -1665.8, 5.412, 2.406],
    [1017.6, -1685.6, 4.411, 1.874],
    [1017.5, -1691, 4.878, 2.111],
    [996, -1716, 4.519, 2.12],
    [987.8, -1716.3, 5.212, 2.309],
  ],
} satisfies PlacePlan
