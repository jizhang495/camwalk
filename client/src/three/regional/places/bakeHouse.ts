import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import type { Place } from '../placePainters'
import { gardenWall, gravelUV, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  bakeYaw,
  bed,
  driveHedge,
  front,
  garden,
  green,
  house,
  houseYaw,
  pier,
  yardWall,
} from './plans/bakeHouse'

// A pair of private courtyards beside the church gates. Leave both the
// gravel approach w4079966 and the public path w1228738782 unobstructed.
const buff = 'stock:#d9bc92:#ac9e84:0.7'
const weathered = 'stock:#ad9173:#988370:0.71'
const gravel = 'aggregate:#c9b38f'

function apron(k: Kit) {
  pave(
    k,
    [
      front(-12.47, -0.31),
      front(0.94, -0.47),
      front(6.87, 0.738),
      front(7.412, 9.312),
      front(6.139, 10.849),
      front(-5.95, 8.675),
      pier,
      yardWall[0],
    ],
    -0.033,
    'asphalt:#bab3aa'
  )
  pave(
    k,
    [front(-12.47, -0.14), front(0.213, -0.14), front(0.082, 1.495), front(-12.52, 1.495)],
    -0.017,
    'flags:#928d84'
  )
  // Channel across the entrance, before the gravel.
  pave(
    k,
    [front(0.51, -0.17), front(0.639, -0.17), front(-1.876, 9.437), front(-2.004, 9.437)],
    -0.012,
    'setts:#584b42'
  )
  gardenWall(k, yardWall, 1.283, weathered, buff, 0.299)
  rigid(k, k.ground(...pier), () =>
    k.at(pier[0], 0, pier[1], bakeYaw - 0.182, () => {
      k.box(0, 0.776, 0, 0.464, 1.817, 0.464, buff)
      k.box(0, 1.668, 0, 0.535, 0.107, 0.52, 'stone:#bba486')
      k.cyl(0, 1.846, 0, 0.117, 0.386, 0.247, 'honedStone:#dbc6a4', 4, 0, Math.PI / 4)
    })
  )
}

// The churchyard plan already supplies the tall tree and its trunk.
// The EA crown spreads over the drive above head height on both sides.
function driveCanopy(k: Kit) {
  const random = rng(20417)
  const [a, b] = front(12.679, -21.422)
  for (const [u, v, y, r] of [
    [12.7, -21.98, 10.92, 3.88],
    [10.03, -23.15, 8.78, 3.69],
    [14.52, -24.27, 9.76, 3.67],
    [9.18, -23.72, 5.92, 2.94],
    [12.37, -19.06, 7.22, 3.51],
    [15.38, -20.81, 6.41, 3.48],
    [11.97, -25.52, 5.37, 2.47],
    [9.87, -20.58, 6.24, 2.56],
  ]) {
    const [x, z] = front(u, v)
    const leaves = foliage(y > 7 ? '#67804e' : '#50663e')
    rigid(k, k.ground(a, b), () => {
      k.rod(a, y * 0.629, b, x, y, z, 0.082, 'bark:#514331', 6)
      k.ball(x, y, z, r * 0.772, r * 0.709, r * 0.787, leaves.core)
      leafSprays(k, [x, y, z], r, leaves, random, 89)
    })
  }
}

function gardenEntrance(k: Kit) {
  const leaf = house(9.732, 1.298)
  gardenWall(k, [garden[0], house(9.732, 0.571)], 2.043, weathered, weathered, 0.26)
  gardenWall(k, [house(9.732, 2.023), garden[1], garden[2]], 2.043, weathered, weathered, 0.26)
  rigid(k, k.ground(...leaf), () =>
    k.at(leaf[0], 0, leaf[1], houseYaw - Math.PI / 2, () => {
      k.box(0, 0.939, 0, 1.269, 2.137, 0.119, 'weatheredOak:#674537')
      for (const s of [-1, 1]) k.box(s * 0.779, 1.11, 0, 0.294, 2.583, 0.334, weathered)
      k.box(0, 2.443, 0, 1.87, 0.164, 0.389, 'brick:#765547')
    })
  )
}

export default {
  *paint(k) {
    apron(k)
    yield
    // Widen the mapped pebblestone at the apron and at the turning head.
    pave(
      k,
      [
        front(-0.065, 0.07),
        front(8.709, 0.108),
        front(12.632, -17.697),
        house(4.275, 15.225),
        house(9.629, 6.473),
        house(9.67, 0),
        house(-3.51, 0),
        front(2.01, -11.47),
      ],
      -0.042,
      gravel,
      gravelUV
    )
    yield
    gardenEntrance(k)
    thicket(k, green, 1.473, 2.756, { rough: 0.31, sprays: 18, size: 0.527 })
    thicket(k, bed, 0.939, 0.627, { rough: 0.27, sprays: 9, size: 0.33 })
    yield
    thicket(k, driveHedge, 0.819, 1.417, { rough: 0.24, sprays: 14, size: 0.462 })
    driveCanopy(k)
    yield
  },
} satisfies Place
