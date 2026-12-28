import { region } from '../../../geo/region'
import { rigid } from '../../kit'
import { blockPlans } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { along } from '../wallFrame'

// N Chadwick, 26 October 2018, Geograph 6437831. Grey-brown blocks
// fan out behind the gates to the two angled bays. Estimate a 6.3 m
// mouth and the limits beside the planting. The bond is indistinct.
export default {
  paint(k) {
    const road = region.roads.find((f) => f.id === 'w87286677')!
    const { d, half, point } = roadSection(road, 2)
    const back = (s: number): [number, number] => {
      const [x, , z] = point(s / d, -half - footWidth(road), 0)
      return [x, z]
    }
    const { site, datum } = blockPlans.get('w157592037')!
    const p = site.points
    // The deep bronze fascia spans the whole recess, over the smaller
    // door slab. Estimate a 0.56 m face and a 0.65 m projection.
    rigid(k, datum, () =>
      along(k, p[1], p[5], (w) => {
        k.box(w / 2, 2.54, -0.73, w, 0.18, 2.64, '#60463d')
        k.box(w / 2, 2.64, 0.57, w + 0.08, 0.56, 0.16, '#865947')
        k.box(w / 2, 2.95, 0.57, w + 0.16, 0.08, 0.23, '#61453a')
      })
    )
    pave(
      k,
      [back(4.7), [-805.8, 52.9], p[102], ...p.slice(0, 8), [-805.6, 69.5], back(11)],
      -0.016,
      'herringbone:#beb8ac'
    )
  },
} satisfies Place
