import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { porthole } from '../fisherParts'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { along } from '../wallFrame'
import { paintYard } from '../yardParts'
import { at, garden } from './plans/miltonFiftyThree'

const iron = 'metal:#3b3934'
const timber = 'matte:#6f5c48'

// Redmayne Arnold & Harris, 2019. The round light sits between the
// entrance and the downpipe. The drive widens to the side gate.
// https://media.onthemarket.com/properties/7376842/1117196003/document-0.pdf#page=1
function entrance(k: Kit) {
  const x = 4.569
  porthole(k, 6.211, 2.297, 0.351, 0.068)
  // Upper stays of the flat hood. The street study provides the slab.
  for (const u of [x - 0.514, x + 0.514]) {
    k.rod(u, 2.469, 0.519, u, 3.11, 0.055, 0.023, iron, 6)
    k.box(u, 3.09, 0.042, 0.081, 0.136, 0.108, iron)
  }
  k.box(7.106, 2.661, 0.066, 0.077, 5.424, 0.089, iron)
  for (const y of [0.267, 2.341, 4.785]) k.box(7.106, y, 0.067, 0.116, 0.037, 0.132, iron)
  // Small wall basket below the right stay.
  k.box(5.367, 1.918, 0.119, 0.385, 0.135, 0.245, 'matte:#8a5f46')
  leafyShrub(k, [5.379, 1.935, 0.133], 0.523, 0.397, foliage('#738338'), { cards: 24, seed: 12 })
  leafyShrub(k, [5.457, 1.988, 0.296], 0.311, 0.222, foliage('#9f5446'), { cards: 10, seed: 3 })
  k.cyl(5.547, 0.147, 0.361, 0.191, 0.142, 0.356, 'matte:#9f6e4f', 8)
  k.cyl(5.547, 0.318, 0.361, 0.212, 0.207, 0.062, 'matte:#ac7c55', 8)
  leafyShrub(k, [5.547, 0.334, 0.361], 0.484, 0.414, foliage('#677438'), { cards: 24, seed: 4 })
}

// Separate the two leaves from the fence behind the gravel. Leave
// the side towards 55 and the planted front garden on the existing plan.
function gate(k: Kit) {
  for (const u of [7.311, 8.593, 9.874]) k.box(u, 0.869, -0.243, 0.101, 2.034, 0.094, timber)
  for (const u of [7.955, 9.232]) {
    for (const y of [0.309, 1.563]) k.box(u, y, -0.247, 1.23, 0.087, 0.058, timber)
    k.box(u, 1.878, -0.305, 1.263, 0.077, 0.181, 'matte:#756855')
  }
  for (const y of [0.331, 1.528]) k.box(7.574, y, -0.206, 0.454, 0.043, 0.022, iron)
  k.box(8.494, 1.159, -0.203, 0.156, 0.053, 0.025, iron)
  for (let i = 0; i < 6; i++) {
    const m = 0.285 - 1.401 * i
    k.box(9.866, 0.881, m, 0.106, 2.006, 0.104, 'matte:#807360')
    for (const y of [0.243, 0.911, 1.688]) k.box(9.849, y, m - 0.702, 0.047, 0.082, 1.4, 'matte:#776b59')
  }
}

export default {
  *paint(k) {
    const a = at(0, 0)
    rigid(k, k.ground(...at(4.569, -0.3)), () => along(k, a, at(7.247, 0), () => entrance(k)))
    rigid(k, k.ground(...at(8.594, 0.341)), () => along(k, a, at(7.247, 0), () => gate(k)))
    pave(
      k,
      [
        at(6.357, 0.326),
        at(9.862, 0.372),
        at(9.862, -8.607),
        at(3.362, -8.142),
        at(3.362, -7.422),
        at(6.357, -7.787),
      ],
      -0.016,
      'aggregate:#cdb892'
    )
    yield* paintYard(k, garden)
  },
} satisfies Place
