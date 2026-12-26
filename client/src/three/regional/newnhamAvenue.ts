import type { Kit } from '../kit'
import { backPavement } from './pavementBacks'
import { pave } from './placeParts'

/**
 * South pavement of Sidgwick Avenue between the kerb of residentialKerbs.ts and the railings and
 * walls of Newnham College, as wide as the mapped street left it. The planes of geo/streetTrees.ts
 * stand at the kerb: https://www.geograph.org.uk/photo/5525372 (2017).
 */
const backs: [index: number, from: number, to: number, atFrom: number, atTo: number][] = [
  [1, -750.9, -743.9, 0.05, 0.93],
  [1, -743.9, -725.4, 0.93, 1.07],
  [2, -725.4, -712.8, 1.05, 1.15],
  // The Buttery stands at the pavement.
  [2, -690, -676.3, 0.02, 0.35],
  [2, -676.3, -670.4, 1.5, 1.24],
  [2, -670.4, -632.6, 1.24, 1.24],
  [3, -632.6, -602.6, 1.24, 1.24],
  [3, -602.6, -593.6, 1.24, 0.05],
]
export function avenueBacks(k: Kit) {
  if (k.scope !== 'district') return
  for (const [index, from, to, a, b] of backs) backPavement(k, 'w3997769', index, 1, [from, to], [a, b])
  // On both sides of the drive west of the Buttery, where the pavement drops, and before the forecourt of the Garrod Building
  pave(k, [[-730.2, 401.6], [-727, 401.6], [-727, 402.95], [-730.2, 402.9]], -0.03, 'pavement:#cbc5b9') // prettier-ignore
  pave(k, [[-724, 401.6], [-720.4, 401.6], [-720.4, 402.85], [-724, 402.95]], -0.03, 'pavement:#cbc5b9') // prettier-ignore
  pave(k, [[-618.2, 404.6], [-605.4, 404.8], [-605.4, 405.3], [-618, 405.8]], -0.045, 'pavement:#cbc5b9') // prettier-ignore
}
