import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import { briars, fence, pole, stay } from './plans/broadwayPasture'

// Field boundary on Broadway. Distances between posts, the pole height
// and slack in the overhead wires are estimated from the near gable.
// John Sutton, May 2026, https://www.geograph.org.uk/photo/8320036
type Point = [number, number, number]
const at = ([x, z]: Vec2, h: number): Point => [x, terrainHeight(x, z) + h, z]

function telegraph(k: Kit) {
  const wood = '#685947'
  const cap = at(pole, 8.19)
  k.rod(...at(pole, -0.08), ...cap, 0.106, wood, 9)
  k.rod(...at(stay, -0.08), ...at(pole, 6.74), 0.078, '#817664', 8)
  for (const h of [6.65, 6.81, 7.89, 8.04])
    k.cyl(pole[0], cap[1] - 8.19 + h, pole[1], 0.118, 0.118, 0.056, '#343636', 8)
  // The twin service drops attach at the white gable, not the rear stack.
  const peg = at([-1606.17, 2349.47], 7.25)
  k.box(peg[0], peg[1], peg[2], 0.065, 0.52, 0.092, '#413f39')
  k.box(peg[0], peg[1] + 0.116, peg[2], 0.338, 0.058, 0.064, '#4f514d')
  for (const x of [-0.13, 0.123]) {
    k.box(pole[0] + x, cap[1] - 0.306, pole[1], 0.091, 0.136, 0.111, '#494747')
    const height = cap[1] + x - 0.237
    const a: Point = [pole[0] + x, height, pole[1]]
    const b: Point = [peg[0] + x, peg[1] + 0.116, peg[2]]
    const mid: Point = [(a[0] + b[0]) / 2, (height + b[1]) / 2 - 0.123, (a[2] + b[2]) / 2]
    k.rod(...a, ...mid, 0.009, '#404341', 4)
    k.rod(...mid, ...b, 0.009, '#404341', 4)
  }
}

export default {
  *paint(k) {
    absolute(k, () => telegraph(k))
    thicket(k, briars, 1.05, 1.48, { rough: 0.19, sprays: 4.3 })
    yield
    for (let i = 1; i < fence.length; i++) {
      const [x, z] = fence[i - 1],
        [u, v] = fence[i]
      const n = Math.ceil(Math.hypot(u - x, v - z) / 3.32)
      const point = (j: number): Vec2 => [x + ((u - x) * j) / n, z + ((v - z) * j) / n]
      absolute(k, () => {
        for (let j = 0; j < n; j++) {
          const p = point(j),
            q = point(j + 1)
          k.rod(...at(p, -0.05), ...at(p, 1.245 + 0.042 * Math.sin(i + j)), 0.061, '#726348', 6)
          for (const h of [0.54, 0.857, 1.122]) k.rod(...at(p, h), ...at(q, h), 0.009, '#706f58', 3)
        }
        if (i === fence.length - 1) k.rod(...at(fence[i], -0.05), ...at(fence[i], 1.243), 0.061, '#726348', 6)
      })
      yield
      const clumps = i < 3 ? 17 : 6
      for (let j = 0; j < n * clumps; j++) {
        const [a, b] = point((j + 0.17) / clumps)
        const offset = 0.25 + 2.53 * Math.abs(Math.sin(j * 8.29))
        tuft(k, a - offset, b, 0.351 + 0.142 * Math.cos(j * 2.63), j % 3 ? '#799244' : '#a3ad58')
        if (j % 40 === 39) yield
      }
      yield
    }
  },
} satisfies Place
