import type { Kit } from '../kit'
import { roofHeight, type HomePlan } from './homePlan'
import { sheet, type P3 } from './placeParts'

// Both photographed arrays lie on the side of a gable. Keep each
// module wholly on one plane and follow the measured roof pitch.
export function roofPanels(
  k: Kit,
  p: HomePlan,
  across: number[],
  behind: number[],
  wide: number,
  long: number
) {
  const panel = (u: number, d: number, h: number): P3 => [u, roofHeight(p.main.planes, [u, d]) + h, -d]
  for (const d of behind)
    for (const u of across) {
      const patch = (edge: number, h: number, finish: string) => {
        const a = u + edge,
          b = u + wide - edge,
          c = d + edge,
          e = d + long - edge
        sheet(k, [panel(a, c, h), panel(b, c, h), panel(b, e, h), panel(a, e, h)], finish)
      }
      patch(0, 0.095, 'metal:#a9a9a0')
      patch(0.038, 0.109, 'glass:#2e3b45')
    }
}
