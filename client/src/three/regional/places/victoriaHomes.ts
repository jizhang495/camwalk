import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { busStop } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { garden, gate, posts, stop, yaw } from './plans/victoriaHomes'

// Cambridge Victoria Homes. The red capped wall runs behind the bus stop.
// Hugh Venables, 15 March 2015. https://www.geograph.org.uk/photo/4475240
const stock = coat('brick:#9b5a45').tint
const dark = coat('brick:#663d31').tint
const iron = 'enamel:#303433'
function pier(k: Kit, p: Vec2, high: boolean) {
  const w = high ? 0.445 : 0.352,
    h = high ? 1.282 : 0.931
  stand(k, p, yaw, () => {
    k.box(0, h / 2 - 0.081, 0, w, h + 0.162, w, stock)
    k.box(0, h + 0.041, 0, w + 0.041, 0.086, w + 0.041, dark)
    if (high) k.box(0, h + 0.107, 0, w + 0.073, 0.052, w + 0.073, 'stone:#c4b396')
  })
}

// Inward-folded gate alongside the mapped drive. Leave the full opening.
function leaf(k: Kit, line: Vec2[]) {
  along(k, line, 3, (w) => {
    for (const y of [0.177, 0.903]) k.box(0, y, 0, w, 0.037, 0.046, iron)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.036), 0.59, 0, 0.055, 0.947, 0.064, iron)
    for (let i = 1; i < 18; i++) {
      const x = (i / 18 - 0.5) * w
      k.box(x, 0.581, 0, 0.023, 0.863, 0.023, iron)
    }
  })
}
export default {
  *paint(k) {
    yield* paintYard(k, garden)
    for (const p of posts) pier(k, p, false)
    for (const line of gate) {
      pier(k, line[0], true)
      leaf(k, line)
    }
    yield
    stand(k, stop, yaw - Math.PI / 2, () => busStop(k, 0, 0, 0))
  },
} satisfies Place
