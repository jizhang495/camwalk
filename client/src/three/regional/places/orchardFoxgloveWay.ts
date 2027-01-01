import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { house } from '../orchardFoxgloveParts'
import type { Place } from '../placePainters'
import { along, lampColumn } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamps, plots, rails } from './plans/orchardFoxgloveWay'

const iron = 'metal:#292729'
function home(brown: string, converted = false, stack = false) {
  return (k: Kit, site: Feature) => house(k, site, plots[site.id], brown, converted, stack)
}
export default {
  homes: {
    w262206607: home('matte:#613929'),
    w262206608: home('matte:#81563c', false, true),
    w262206609: home('matte:#6a452e', true),
    w262206610: home('matte:#7e553d'),
    w262206611: home('matte:#705037'),
    w262294710: home('matte:#654836', false, true),
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const line of rails) {
      along(k, line, 1.97, (w, _, last) => {
        k.box(-w / 2, 0.731, 0, 0.072, 1.673, 0.067, iron)
        if (last) k.box(w / 2, 0.731, 0, 0.072, 1.673, 0.067, iron)
        for (const y of [0.103, 1.499]) k.box(0, y, 0, w, 0.043, 0.046, iron)
        const n = Math.round(w / 0.127)
        for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), 0.802, 0, 0.021, 1.46, 0.024, iron)
      })
      yield
    }
    for (const [i, [x, z]] of lamps.entries())
      lampColumn(k, x, z, i === 2 ? 1.69 : 1.77, 5.208, 'metal:#787b7b')
  },
} satisfies Place
