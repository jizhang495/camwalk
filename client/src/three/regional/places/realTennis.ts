import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { tuft } from '../ruralParts'

// Geograph 6437838, N Chadwick, 26 October 2018. The light gravel
// between the tarmac walk and the 1890 court narrows towards the south.
// Leave a strip of grass at the wall. Width and end positions estimated.
export default {
  *paint(k) {
    const road = region.roads.find((f) => f.id === 'w143413260')!
    const { d, point, half } = roadSection(road, 0)
    const back = (s: number): Vec2 => {
      const [x, , z] = point(s / d, -half - footWidth(road), 0)
      return [x, z]
    }
    const north: Vec2 = [-784.8, -147.1],
      south: Vec2 = [-792.7, -119.2]
    // Keep the same polygon against the tarmac. The loose stones are visibly
    // coarser than the bound aggregate on the walk, about twice the grain size.
    terrain(k, () => {
      const gravel = (a: Vec2, b: Vec2, c: Vec2) =>
        k.tri(
          [a[0], -0.015, a[1]],
          [b[0], -0.015, b[1]],
          [c[0], -0.015, c[1]],
          'aggregate:#dfb27f',
          [a, b, c].map(([x, z]): Vec2 => [x * 0.45, z * 0.45])
        )
      gravel(back(6.3), south, north)
      gravel(back(6.3), back(34.6), south)
    })
    // A ragged grassy seam remains between the parking strip and the brick plinth.
    const fringe: Vec2[] = []
    for (let i = 0; i < 49; i++) {
      const t = (i + 0.5 + 0.28 * Math.sin(3.5 * i)) / 49
      const x = north[0] + (south[0] - north[0]) * t - 0.15 + 0.13 * Math.sin(i * 1.74)
      const z = north[1] + (south[1] - north[1]) * t
      fringe.push([x, z])
      tuft(k, x + 0.05, z, 0.15 + 0.049 * Math.cos(i * 2.1), i % 3 ? '#75804a' : '#a5935c')
    }
    pave(k, [north, [-784.2, -147.1], [-791.75, -119.2], south, ...fringe.reverse()], 0.006, 'grass:#bdcc72')
    yield
  },
} satisfies Place
