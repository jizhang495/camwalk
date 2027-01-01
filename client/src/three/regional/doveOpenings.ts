import { panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { lounge, rearDoors, squareBay } from './doveLounge'
import type { DoveHouse } from './dovePlots'
import type { Coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { hoodedEntry } from './ospreyHouses'
import { ploughWall } from './ploughmanHouses'
import { light, metal, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const zinc = 'metal:#8b8d8e'
const cedar = 'matte:#814932'
const shade = 'matte:#503327'

// Low aluminium hood, planked return and one narrow sidelight. The
// vertical louvre above sits flush with the bedroom aperture.
// https://www.onthemarket.com/details/20818066/#/photos/1
function entry(k: Kit, o: Hole, sign: number, hood: number, screen: number, n: number) {
  const { x, w, low, top, deep } = o
  const leaf = x - 0.156 * sign,
    y = (low + top) / 2,
    h = top - low
  panel(k, x, y, -deep, w, h, 'metal:#676263')
  panel(k, leaf, y, 0.014 - deep, 0.864, h - 0.104, 'matte:#927660', 1.053, 0.691)
  panel(k, leaf + sign * 0.632, y, 0.017 - deep, 0.277, h - 0.134, 'glass:#8c928f')
  k.box(leaf, 0.861, 0.046 - deep, 0.279, 0.081, 0.032, 'metal:#939087')
  k.box(leaf - 0.337 * sign, 1.089, 0.054 - deep, 0.102, 0.042, 0.059, zinc)
  k.sign(leaf, 1.772, 0.039 - deep, 0.174, 0.084, String(n), 'transparent', '#ddd9ca')
  const lamp = x - 1.393 * sign
  k.box(lamp, 1.742, 0.061, 0.217, 0.117, 0.129, metal)
  k.box(lamp, 1.711, 0.129, 0.178, 0.039, 0.021, 'light:#f7e8c8')
  k.box(x, 0.061, 0.189, w + 0.144, 0.127, 0.559, 'castConcrete:#c3b6a5')
  k.box(hood, 2.412, 0.391, 3.492, 0.219, 0.831, zinc)
  const board = x + sign * (w / 2 + 0.585)
  k.box(board, 1.159, 0.037, 1.173, 2.318, 0.089, shade)
  for (let j = 0; j < 13; j++)
    k.box(board, 0.147 + j * 0.166, 0.086, 1.155, 0.159, 0.033, j % 4 ? cedar : 'matte:#965d3b')
  k.box(screen, 1.161, 0.371, 0.216, 2.325, 0.751, shade)
  for (let i = 0; i < 5; i++)
    k.box(screen - sign * 0.112, 1.155, 0.091 + i * 0.146, 0.047, 2.267, 0.133, i % 2 ? cedar : 'matte:#906243')
}

export function front(k: Kit, h: DoveHouse, brick: Coat) {
  const { n, right, width: w, eaves, wide } = h
  const x = (s: number) => (right ? w - s : s)
  if (wide) {
    const door = opening(x(5.307), 1.322, 0.123, 2.278, 'door')
    const bay = opening(x(0.208 * w), 1.719, 0.622, 2.337, 'recess')
    const blind = opening(x(1.301), 0.416, 2.786, 4.817, 'recess')
    const casement = opening(x(2.096), 1.127, 2.786, 4.817, 'recess')
    const holes = [
      door,
      bay,
      blind,
      casement,
      opening(x(4.973), 0.663, 3.454, 4.812),
      opening(x(7.168), 1.247, 3.482, 4.813),
    ]
    wall(k, w, eaves, brick, holes, n)
    light(k, casement, n === 1 ? 7 : 3)
    panel(k, blind.x, 3.801, -0.079, 0.416, 2.031, shade)
    for (let i = 0; i < 15; i++) k.box(blind.x, 2.873 + i * 0.133, -0.036, 0.358, 0.119, 0.061, 'matte:#916547')
    if (!right) lounge(k, h.front - h.back)
    squareBay(k, bay, right)
    entry(k, door, right ? -1 : 1, x(6.388), x(0.882 * w), n)
  } else {
    const door = opening(x(w - 1.111), 1.338, 0.116, 2.277, 'door')
    wall(
      k,
      w,
      eaves,
      brick,
      [
        door,
        opening(x(1.315), 1.421, 0.731, 2.269),
        opening(x(1.336), 1.316, 3.107, 4.884),
        opening(x(w - 1.244), 0.744, 3.497, 4.883),
      ],
      n
    )
    hoodedEntry(k, door, n, right ? -1 : 1, 1.924)
  }
  pipe(k, x(0.171), eaves)
}

export function back(k: Kit, h: DoveHouse, brick: Coat) {
  const { width: w, n, right, wide, eaves } = h
  const x = (a: number) => (right ? a : w - a)
  const doors = opening(x(2.024), 1.654, 0.144, 2.278, 'recess')
  const holes: Hole[] = [doors]
  if (wide) {
    const kitchen = opening(x(4.831), 0.847, 0.119, 2.233, 'recess')
    holes.push(
      kitchen,
      opening(x(6.923), 1.561, 1.194, 2.146),
      opening(x(1.511), 0.465, 3.459, 4.821),
      opening(x(4.719), 1.275, 3.453, 4.817),
      opening(x(7.162), 1.255, 3.449, 4.818)
    )
    light(k, kitchen, n + 4, true)
    k.box(x(3.569), 1.967, 0.069, 0.148, 0.239, 0.177, metal)
    k.box(x(3.569), 1.951, 0.165, 0.097, 0.141, 0.036, 'glass:#c2b182')
  } else holes.push(opening(x(1.632), 1.371, 3.416, 4.863), opening(x(3.691), 0.785, 3.421, 4.866))
  ploughWall(k, w, eaves, brick, holes, n + 2, wide ? undefined : 7.436)
  if (n === 1) rearDoors(k, doors)
  else light(k, doors, n + 2, true)
  pipe(k, x(0.284), eaves)
}
