import { region } from '../../../geo/region'
import { terrain } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { raisedBack } from '../footways'
import { blockPlans } from '../homeBlockPlan'
import { toLocal, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'

// Hugh Venables, 16 March 2024. Continuous buff hardstanding from the
// glazing to the footway. Aggregate finish and eastern limit estimated.
// https://www.geograph.org.uk/photo/7729277
export default {
  paint(k) {
    const { frame, volumes, under } = blockPlans.get('w501347108')!
    const front = volumes[0].walls.find((wall) => wall.source.includes(0))!
    const door = front.openings.find((o) => o.letter === 'D')!
    const [left, right] = under.find((floor) => floor.through)!.ring
    // Start against the 1.35 m path to the door. Leave the grass beyond
    // the passage and finish before the two stores.
    const west = door.x + 1.35 / 2
    const east = right[0] + 1.5
    const way = region.roads.find((road) => road.id === 'w501347175')!
    const { point, half } = roadSection(way, 0)
    const offset = -half - footWidth(way)
    // The footway back runs straight to the mitre at Burkitt Lane.
    const [a, b] = [0, 1].map((t) => {
      const [x, , z] = point(t, offset, raisedBack)
      return toLocal(frame, [x, z])[0]
    })
    const back = (u: number) => point((u - a) / (b - a), offset, raisedBack)
    const base = (u: number, v = 0): P3 => {
      const [x, z] = toWorld(frame, [u, v])
      return [x, 0.012, z]
    }
    terrain(k, () => {
      // Meet the asphalt of w1153597166 at its actual edge, 5 cm in
      // front of the wall. All three pieces share world-metre UVs.
      const finish = 'aggregate:#c7ae90'
      const l = base(...left)
      const r = base(...right)
      const p = back(left[0])
      const q = back(right[0])
      const w = base(west)
      const e = base(east)
      k.tri(w, back(west), p, finish)
      k.tri(w, p, l, finish)
      k.tri(w, l, base(left[0]), finish)
      k.tri(l, p, q, finish)
      k.tri(l, q, r, finish)
      k.tri(e, base(right[0]), r, finish)
      k.tri(e, r, q, finish)
      k.tri(e, q, back(east), finish)
      pavementEdge(k, w, back(west))
      pavementEdge(k, back(east), e)
    })
  },
} satisfies Place
