import type { Vec2 } from '../../geo'
import type { Quad } from './yardPlan'

// Point order follows Osprey Drive from the local centre towards Dove
// Drive. The 22 June 2026 view shows the two rows of gables extending
// past the end of the angular brick screen. Fit the wall lines to the
// aerial, the views along each arm and the EA TL4050 ridge positions.
// https://www.rightmove.co.uk/house-prices/details/c33174f9-177f-4a0c-915d-b774d7d197dd
// https://www.rightmove.co.uk/house-prices/details/85cbdaaf-ef8e-4d73-8386-f0eb6b0d64f0
// OS OpenMap Local, October 2026, used for independent cross-checks.
// Contains OS data © Crown copyright and database rights 2026.
// https://osdatahub.os.uk/downloads/open/OpenMapLocal

export const corner: Vec2[] = [
  [-949.8, 3923.2],
  [-949.9, 3921.3],
  [-945, 3908.8],
  [-942.54, 3905.962],
  [-949.385, 3900.165],
  [-953.154, 3904.616],
  [-958.5, 3917.147],
  [-958.6, 3922.7],
]
export const pair: Quad = [
  [-940.04, 3889.167],
  [-947.253, 3897.685],
  [-941.087, 3902.906],
  [-933.874, 3894.388],
]
export const three: Quad = [
  [-926.232, 3872.754],
  [-937.667, 3886.257],
  [-931.501, 3891.478],
  [-920.066, 3877.976],
]
export const solar: Quad = [
  [-961.2, 3951],
  [-962, 3972.6],
  [-953.1, 3972.9],
  [-952.3, 3951.4],
]
export const screen: Quad = [
  [-959, 3926.1],
  [-960, 3947.4],
  [-950.5, 3947.8],
  [-949.5, 3926.5],
]

function divide([a, b, c, d]: Quad, n: number, count: number): Quad {
  const mix = ([x, z]: Vec2, [u, v]: Vec2, f: number): Vec2 => [x + (u - x) * f, z + (v - z) * f]
  const l = n / count,
    r = (n + 1) / count
  return [mix(a, b, l), mix(a, b, r), mix(d, c, r), mix(d, c, l)]
}
export const gables = [
  divide(pair, 0, 2),
  divide(pair, 1, 2),
  divide(three, 0, 3),
  divide(three, 1, 3),
  divide(three, 2, 3),
]
export const ospreySchoolWalls = {
  w502718607: { corners: 4, ring: gables[1].flat() },
  w502718608: { corners: 4, ring: gables[0].flat() },
  w502718609: { corners: 4, ring: three.flat() },
  w502718611: { corners: 8, ring: corner.flat() },
}

// The upper pair of balcony openings is carried on three buff
// brick piers. One width and projection set the balcony and its
// footing below. Distances along the wall start at its left end.
export const towerWidth = 2.731
export const towerDepth = 0.752
export const pierWidth = 0.231
export const piers = [-(towerWidth - pierWidth) / 2, (towerWidth - pierWidth) / 2]
export const endRow = [1.931, 7.665, 11.523, 18.59]
export const central = [3.957, 9.683]
export const towers: [Vec2, Vec2, number[]][] = [
  [corner[4], corner[5], [2.916]],
  [corner[5], corner[6], central],
  [corner[6], corner[7], [2.777]],
  [screen[0], screen[1], endRow],
]

export function porchAt(index: number, w: number) {
  const sign = index === 1 ? -1 : 1
  const door = w * (index === 1 ? 0.257 : 0.743)
  const side = door + sign * 1.048
  const post = index === 2 || index === 4 ? door - sign * 0.884 : undefined
  return { door, sign, side, post }
}
