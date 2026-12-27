import type { Vec2 } from '../../geo'

// Public ground floor, fitted to w375384960. Pairs are [x, s] in hallPoint
// coordinates. Keep the two shopping centres on the same continuous deck.
export const court: Vec2[] = [
  [-4.1, 63.5],
  [-4.65, 63.5],
  [-8.45, 72.65],
  [-12.65, 85.6],
  [-3.42, 90.6],
  [4.8, 92.55],
  [12, 94.3],
  [12, 79.6],
  [11.65, 79.5],
  [14.65, 65.3],
  [4.1, 63.5],
]
export const southWall = (x: number) => 85.6 + ((x + 12.65) * 5) / 9.23
export const south: Vec2[] = [
  [-10.4, southWall(-10.4)],
  [-11.1, 99],
  [-7.65, 99],
  [-6.6, southWall(-6.6)],
]
export const mallNear = (x: number) => 79.6 + ((x - 12) * 14.35) / 60
export const mallFar = (x: number) => 94.3 + ((x - 12) * 11.2) / 60
export const north: Vec2[] = [
  [68, mallFar(68)],
  [69.8, 118],
  [70.25, 133.16],
  [86.15, 133.16],
  [86.55, 130.3],
  [73.05, 130.3],
  [72, 105.5],
]

// Break the north lobby at the change in width, the turn and the ramp
// to Fisher Square. Paint and collision follow the same skewed courses.
function crossing(a: Vec2, b: Vec2, s: number): Vec2 {
  return [a[0] + ((s - a[1]) * (b[0] - a[0])) / (b[1] - a[1]), s]
}
export const northTurn = crossing(north[1], north[2], north[5][1])
export const northBend: Vec2 = [north[5][0], north[2][1]]
// The lift car is recessed beyond the line of the landing. Leave the
// full 1.90 m shaft in the footprint, with narrower jambs at each stop.
export const northLobbyEdge: Vec2[] = [
  north[0],
  [68, 106.1],
  [65.75, 106.1],
  [65.75, 129.5],
  crossing(north[1], north[2], 129.5),
  northTurn,
  north[2],
]
export const northLiftEdge: Vec2[] = [
  north[6],
  [72, 108.3],
  [71.75, 117],
  [71.75, 121.55],
  [73.5, 121.55],
  [73.5, 123.45],
  [71.75, 123.45],
  [71.75, 127],
  north[5],
]
const apronLength = (v: number) => north[4][0] - 84 + v * (north[3][0] - north[4][0])
export function northApron(u: number, v: number): Vec2 {
  return [84 + u * apronLength(v), north[4][1] + v * (north[3][1] - north[4][1])]
}

// The 6 m link under the bridge has no gates. Both buildings keep
// shoulders against their shared wall, then Lion Yard opens out again.
export const link: Vec2[] = [
  [72, 96.725],
  [72, 102.725],
  [73.5, 102.725],
  [73.5, 96.725],
]
export const lion: Vec2[] = [
  [73.5, 94],
  [73.5, 105.5],
  [94, 105.5],
  [94, 110.4],
  [101, 110.4],
  [112.75, 110.4],
  [112.75, 104.75],
  [111.5, 103.5],
  [111.5, 94],
  [102.5, 94],
  [101.25, 92.75],
  [96, 92.75],
  [94.75, 94],
]
export const church: Vec2[] = [
  [96, 92.75],
  [101.25, 92.75],
  [101.25, 50.84],
  [96, 50.84],
]
export const petty: Vec2[] = [
  [112.75, 104.75],
  [112.75, 110.4],
  [158.98, 110.4],
  [158.43, 104.75],
]
export const fisher: Vec2[] = [
  [94, 110.4],
  [94, 123],
  [90.1, 123],
  [90.1, 128.67],
  [92.95, 128.61],
  [92.95, 127.9],
  [101, 127.9],
  [101, 110.4],
]

// Continuous shopfronts between openings, shared by the solid footprints
// and the falloff of window light on the stone. Start at Fisher Square.
export const lionWalls: Vec2[][] = [
  [...fisher.slice(0, 4).reverse(), lion[2], lion[1], link[2]],
  [petty[2], petty[1], ...fisher.slice(4).reverse()],
  [church[2], ...lion.slice(6, 11).reverse(), petty[3]],
  [link[3], lion[0], lion[12], lion[11], church[3]],
]

// Heights relative to arcadeFloor. The terrain falls below the main
// arcade, rises towards the library and drops away again at Petty Cury.
// Tuck the outer edges under the street flags.
export function rise(x: number, s: number) {
  if (x <= 73) return 0
  if (x < 89 && s > 120) {
    if (x <= 84) return Math.max(0, (x - 76) * 0.022)
    // The street falls 187 mm across this opening. Blend to its surveyed
    // endpoints, just clear of the ground, over the last two metres.
    const v = Math.min(1, Math.max(0, (s - north[4][1]) / (north[3][1] - north[4][1])))
    return 0.176 - Math.min(1, (x - 84) / apronLength(v)) * (0.012 + 0.187 * v)
  }
  if (x < 91 && s < 120) return (0.525 * (x - 73)) / 18
  if (x > 132) return 0.525 - (x - 132) * 0.06
  if (s < 63) return 0.525 - (63 - s) * 0.026
  if (s > 125) return 0.525 - (s - 125) * 0.052
  return 0.525
}
