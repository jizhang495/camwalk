import { terrain } from '../../kit'
import { kerb, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, kerbside } from './plans/kingsHeadDitton'

// The July 2025 Parish Council photographs show a thin strip of
// blacktop below the doors and two yellow lines at the kerb. Leave both
// mapped roads w3702285 and w1210612453 in charge of the carriageway.
export default {
  *paint(k) {
    pave(k, [...kerbside, at(12.26, -0.19), at(-1.12, -0.19)], 0.016, 'asphalt:#a8a29a')
    terrain(k, () => {
      kerb(k, { line: kerbside, lift: [0.1, 0.34, 0.34, 0.34, 0.34, 0.1] }, 1)
      for (const distance of [0.185, 0.317]) stripe(k, kerbside, distance, 0.073, 'marking:#c9ae53')
    })
    yield
  },
} satisfies Place
