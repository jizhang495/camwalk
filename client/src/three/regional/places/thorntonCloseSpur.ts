import { region } from '../../../geo/region'
import { terrain } from '../../kit'
import { droppedKerb } from '../footways'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { footWidth, roadSection } from '../roadSection'

// The right footway drops at the end of Thornton Close (OSM, 16 Dec 2026).
// Fit the gap north of the beds of w171772053 to the shared forecourt of
// w171772049. Width and blocks are estimates to match the adjoining drive.
// Local example only, checked 26 Dec 2026, not an address match.
// https://www.struttandparker.com/properties/thornton-close
export default {
  paint(k) {
    const way = region.roads.find((f) => f.id === 'w4076060')!
    const { point, half, d } = roadSection(way, 0)
    const back = half + footWidth(way)
    const a = point(1 - 4.1 / d, back, droppedKerb)
    const b = point(1, back, droppedKerb)

    const house = homePlans.get('w171772049')![0]
    const front = house.garden!.paving[0][0][1]
    const edge = (u: number): [number, number, number] => {
      const [x, z] = toWorld(house.frame, [u, front])
      return [x, -0.014, z]
    }
    const c = edge(4.8)
    const e = edge(9.4)
    terrain(k, () => {
      k.tri(a, e, c, 'herringbone:#b9a493')
      k.tri(a, c, b, 'herringbone:#b9a493')
    })
  },
} satisfies Place
