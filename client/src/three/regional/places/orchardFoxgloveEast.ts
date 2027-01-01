import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { house } from '../orchardFoxgloveParts'
import type { Place } from '../placePainters'
import { along, lampColumn } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamps, plots, beds } from './plans/orchardFoxgloveEast'

// The weathered grey boards on No. 8 are clear in the March 2025 view.
// The low pair by Chariot Way now has deep blue boards on both bays.
function home(boards: string, stack = false) {
  return (k: Kit, site: Feature) => house(k, site, plots[site.id], boards, false, stack)
}
export default {
  homes: {
    w262289384: home('matte:#232c41'),
    w262289383: home('matte:#303548'),
    w262206622: home('matte:#796d64', true),
    w262289382: home('matte:#838079'),
    w262206614: home('matte:#684031', true),
    w262289381: home('matte:#76523b'),
    w262206615: home('matte:#734c37', true),
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const line of beds)
      along(k, line, 2, (w) => {
        k.box(0, 0.098, 0, w, 0.211, 0.742, 'matte:#ae9371')
        k.box(0, 0.212, 0, w - 0.089, 0.019, 0.658, 'matte:#564533')
      })
    for (const [x, z] of lamps) lampColumn(k, x, z, -1.453, 5.632, 'metal:#898b85')
  },
} satisfies Place
