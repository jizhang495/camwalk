import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, benches, lamp, saplings, tables, yaw } from './plans/newmarketGarden'

// The benches have open slats above a light strip. The narrower seats sit
// immediately under the projecting fascia, parallel to the garden route.
const timber = 'matte:#a77e58',
  dark = 'metal:#363233',
  lampGlass = 'light:#fff2bf'
function bench(k: Kit) {
  for (const x of [-0.779, 0.779]) {
    k.box(x, 0.138, 0, 0.126, 0.51, 0.429, dark)
    k.box(x, 0.185, 0.216, 0.073, 0.281, 0.012, lampGlass)
  }
  for (const s of [-1, 1]) k.box(0, 0.363, 0.157 * s, 2.212, 0.055, 0.055, dark)
  k.box(0, 0.362, 0, 1.838, 0.034, 0.067, lampGlass)
  for (let j = -12; j <= 12; j++) k.box(j * 0.092, 0.436, 0, 0.064, 0.096, 0.517, timber)
}

function table(k: Kit) {
  for (const x of [-0.626, 0.626]) {
    for (const s of [-1, 1])
      for (const v of [-1, 1]) k.box(x + s * 0.218, 0.174, v * 0.159, 0.033, 0.556, 0.037, dark)
    k.box(x, 0.467, 0, 0.513, 0.066, 0.385, timber)
  }
  k.box(0, 0.746, 0, 0.669, 0.074, 0.493, timber)
  for (const x of [-0.293, 0.293]) k.box(x, 0.293, 0, 0.047, 0.871, 0.406, dark)
}

function bed(k: Kit, x: number, z: number, w: number, d: number) {
  const edge = (r: number): Vec2[] =>
    Array.from({ length: 18 }, (_, i) => {
      const a = (i * Math.PI) / 9
      return at(x + w * r * Math.cos(a), z + d * r * Math.sin(a))
    })
  pave(k, edge(1), -0.024, 'metal:#746c59')
  pave(k, edge(0.978), -0.018, 'matte:#aca08a')
  pave(k, edge(0.936), -0.011, 'metal:#655e4d')
  pave(k, edge(0.915), -0.005, 'matte:#4c402e')
  for (let i = 0; i < 17; i++) {
    const a = i * 2.38,
      r = i % 2 ? 0.75 : 0.53
    stand(k, at(x + w * r * Math.cos(a), z + d * r * Math.sin(a)), yaw, () => {
      leafyShrub(
        k,
        [0, -0.067, 0],
        0.459 + (i % 4) * 0.107,
        0.312 + (i % 5) * 0.068,
        foliage(['#6b793e', '#7a844a', '#4e683c'][i % 3]),
        { seed: i + x, cards: 23 }
      )
    })
  }
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-0.035, -0.021),
        at(15.119, -0.019),
        at(16.803, 1.886),
        at(14.832, 7.956),
        at(10.429, 9.992),
        at(8.078, 10.356),
        at(4.431, 12.981),
        at(-3.431, 8.869),
        at(-2.121, 3.732),
        at(-1.914, 1.235),
      ],
      -0.033,
      'asphalt:#b8a895'
    )
    bed(k, 0.488, 6.534, 2.426, 2.291)
    bed(k, 6.621, 7.371, 1.917, 2.043)
    bed(k, 10.691, 5.623, 1.714, 1.166)
    yield
    for (const [x, z, a] of benches) stand(k, at(x, z), yaw + a, () => bench(k))
    for (const x of tables) stand(k, at(x, 0.422), yaw, () => table(k))
    for (const point of saplings)
      stand(k, point, yaw, () => {
        for (const s of [-1, 1]) k.cyl(0.249 * s, 0.643, 0, 0.03, 0.041, 1.443, timber, 7)
        k.box(0, 1.22, 0, 0.532, 0.044, 0.042, dark)
      })
    stand(k, lamp, yaw, () => {
      k.cyl(0, 1.366, 0, 0.041, 0.063, 2.86, dark, 9)
      for (const s of [-1, 1]) k.rod(0, 2.755, 0, s * 0.166, 3.182, 0, 0.016, dark, 7)
      k.cyl(0, 3.206, 0, 0.209, 0.205, 0.058, dark, 10)
      k.cyl(0, 3.164, 0, 0.186, 0.123, 0.031, lampGlass, 10)
    })
  },
} satisfies Place
