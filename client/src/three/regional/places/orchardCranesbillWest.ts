import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { cottage } from '../orchardCranesbillParts'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lights, row, yaw } from './plans/orchardCranesbillWest'

// The newer letting view shows grey at 73. Its neighbour keeps the red
// door. The weathered board on 77 is paler than the remaining panels.
function home(colour: string, timber = 'matte:#71503b') {
  return (k: Kit, site: Feature) => cottage(k, site, { ...row[site.id], colour, timber })
}
export default {
  homes: {
    w552133304: home('enamel:#acb0b3', 'matte:#856851'),
    w721087502: home('enamel:#9b2529'),
    w721087501: home('enamel:#305270', 'matte:#79797a'),
    w721087500: home('enamel:#335977', 'matte:#826853'),
    w721087503: home('enamel:#42533a'),
    w721087499: home('enamel:#405345', 'matte:#715846'),
    w721087498: home('enamel:#ede9de'),
    w721087497: home('enamel:#f2eee3', 'matte:#896c51'),
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [x, z] of lights) lampColumn(k, x, z, yaw, 5.212, 'metal:#90918f')
  },
} satisfies Place
