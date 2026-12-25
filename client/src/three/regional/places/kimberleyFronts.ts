import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { frontGardens, homesOf, type Plant } from '../frontPlanting'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'

// Shrubs, gravel and paving behind the front walls of Kimberley Road.
//
// Seen in agents' pictures without a date, online on 25 December 2026: the tall
// clipped evergreen of 42 (https://www.rightmove.co.uk/properties/171101261), the lilac
// of 48 (.../148171121), the grey bush of 76 and the hydrangea of 72 (.../174155708 and
// .../171002717) and the spiky palm of 90 (.../88299462). The golden shrub of 55 stands in
// https://www.geograph.org.uk/photo/4839844 (25 February 2016). The plants of the other
// houses are low and mixed, as in https://www.geograph.org.uk/photo/6535208 (13 July 2020),
// but which stands where is an estimate.
const seen = new Map<string, Plant[]>([
  [
    'w36000124',
    [
      [2.3, -2.1, 1.75, '#3f5a34'],
      [3.7, -2, 1.1, '#5d7f45'],
    ],
  ],
  [
    'w36000120',
    [
      [1.1, -2.4, 1.6, '#8f86a8'],
      [2.6, -2.3, 1.05, '#5d7f45'],
    ],
  ],
  [
    'w36292923',
    [
      [1.3, -1.65, 1.05, '#b98fa0'],
      [2.5, -1.6, 0.85, '#6f8a45'],
    ],
  ],
  ['w36292924', [[1.5, -1.65, 1.3, '#8b9684']]],
  [
    'w36130108',
    [
      [2.2, -2.2, 1.35, '#a3a045'],
      [3.8, -2.1, 0.9, '#4f7038'],
    ],
  ],
])

function* paint(k: Kit) {
  const homes = [...homesOf('w3994644'), ...homesOf('w3994643').filter((p) => p.options.road === 'w3994644')]
  yield* frontGardens(k, homes, seen)
  const palm = homes.find((p) => p.id === 'w36292927')!
  const [x, z] = toWorld(palm.frame, [1.95, -1.15])
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.5, z, 0.05, 0.07, 1.1, '#6d5c48', 7)
    clump(k, [x, 0.95, z], 0.85, 0.42, '#8d9c62', { cards: 26, spikes: true, seed: 2 })
    clump(k, [x, 0.9, z], 0.45, 1.3, '#7c8c55', { cards: 16, spikes: true, seed: 5 })
  })
}
export default { paint } satisfies Place
