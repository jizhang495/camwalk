import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { beds, office406, spacing, start, yard } from './plans/sciencePark406'

// Leave a broad route from the visitor drive to both door sets,
// including the sheltered strip between the columns and the glass.
function parking(k: Kit) {
  pave(
    k,
    [
      [-2.564, -0.344],
      [-0.147, -0.014],
      [11.84, -0.014],
      [11.831, -0.587],
      [27.062, -0.587],
      [27.073, -0.027],
      [43.291, -0.068],
      [43.522, 4.841],
      [21.971, 4.817],
      [21.949, 11.737],
      [11.843, 11.956],
      [11.84, 5.621],
      [-2.564, 5.03],
    ],
    0.038,
    'flags:#bbb3a8'
  )
  pave(
    k,
    [
      [start, 4.351],
      [43.912, 4.351],
      [45.672, 10.731],
      [start, 10.835],
    ],
    0.022,
    'asphalt:#777574'
  )
  // The brick surface continues across the service line. Keep the
  // entrances at each end on their existing alignment.
  pave(
    k,
    [
      [9.482, 11.055],
      [start, 10.804],
      [45.654, 10.703],
      [50.357, 13.781],
      [49.185, 20.74],
      [12.461, 21.301],
      [9.314, 17.695],
    ],
    0.031,
    'herringbone:#efcfaa'
  )
  for (let j = 0; j <= 7; j++) {
    const x = start + spacing * j
    stripe(
      k,
      [
        [x, 4.397],
        [x, 10.603],
      ],
      [0, 6.206],
      0,
      { wide: 0.079, y: 0.042 }
    )
  }
  stripe(
    k,
    [
      [start, 10.623],
      [start + spacing * 7, 10.623],
    ],
    [0, spacing * 7],
    0,
    { wide: 0.094, y: 0.042 }
  )
}

function garden(k: Kit) {
  for (const line of beds) clippedHedge(k, line, 0.762, 0.651, '#6e8039')
  for (let i = 0; i < 12; i++) {
    const x = -5.717 + 1.458 * i
    for (const z of [6.557, 8.097, 9.421]) {
      const seed = i + Math.floor(z * 11)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(
          k,
          [x, 0.011, z],
          2.437,
          0.987 + 0.192 * Math.sin(seed),
          foliage(i % 3 ? '#849338' : '#96a148'),
          { seed, cards: 31, size: 0.492 }
        )
      )
    }
  }
}

export default {
  *paint(k) {
    k.at(...office406, () => parking(k))
    yield
    k.at(...office406, () => garden(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
