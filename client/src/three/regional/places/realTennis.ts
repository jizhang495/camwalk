import { region } from '../../../geo/region'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'

// Geograph 6437838, N Chadwick, 26 October 2018. The light gravel
// between the tarmac walk and the 1890 court narrows towards the south.
// Leave a strip of grass at the wall. Width and end positions estimated.
export default {
  *paint(k) {
    const road = region.roads.find((f) => f.id === 'w143413260')!
    const { d, point, half } = roadSection(road, 0)
    const back = (s: number): [number, number] => {
      const [x, , z] = point(s / d, -half - footWidth(road), 0)
      return [x, z]
    }
    pave(k, [back(6.3), [-784.8, -147.1], [-792.7, -119.2], back(34.6)], -0.015, 'aggregate:#c8b699')
    yield
  },
} satisfies Place
