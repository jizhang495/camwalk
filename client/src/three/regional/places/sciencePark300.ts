import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { accessiblePairs } from '../orchardHotelBays'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { curvedStore } from '../scienceParkParts'
import {
  bollards,
  flank,
  front300,
  front306,
  hedges,
  lamp,
  mirror,
  side302,
  store,
} from './plans/sciencePark300'

const paving = 'flags:#b8ac9b',
  iron = 'metal:#343c3f'

function court(k: Kit) {
  pave(
    k,
    [
      [0.026, -0.166],
      [8.951, -0.175],
      [10.238, -4.671],
      [16.254, -4.628],
      [16.142, 0.868],
      [0.357, 0.536],
    ],
    0.044,
    paving
  )
  pave(
    k,
    [
      [-8.126, -4.559],
      [-0.646, -4.368],
      [-0.583, -0.292],
      [-8.261, -0.419],
    ],
    -0.018,
    'asphalt:#716f6c'
  )
  accessiblePairs(k, 1, 6.474, (x, z) => [x - 7.564, -4.306 + z * 0.759])
  for (const [x, z] of bollards)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.404, z, 0.058, 0.059, 0.981, iron, 8)
      k.cyl(x, 0.831, z, 0.064, 0.064, 0.076, 'metal:#c8cbcc', 8)
    })
  curvedStore(k, store[0] - 1.923, store[0] + 1.923, store[1])
  for (const line of hedges) clippedHedge(k, line, 1.196, 0.895, '#6d663d')
}

// A convex mirror and tapered lantern stand on the lawn by the curved
// access lane. Both are outside the service road and the separate path.
function lawn(k: Kit) {
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 2.055, z, 0.049, 0.071, 4.419, iron, 8)
    k.cyl(x, 4.312, z, 0.171, 0.056, 0.474, 'light:#dedbc9', 8)
    k.cyl(x, 4.576, z, 0.066, 0.203, 0.097, iron, 8)
    for (const d of [-1, 1]) k.rod(x, 4.129, z, x + 0.185 * d, 4.554, z, 0.017, iron, 5)
  })
  const [u, v] = mirror
  rigid(k, k.ground(u, v), () => {
    k.cyl(u, 0.933, v, 0.036, 0.043, 2.162, iron, 6)
    k.cyl(u, 1.951, v, 0.246, 0.246, 0.057, 'enamel:#e1d8cd', 14, Math.PI / 2)
    k.cyl(u, 1.951, v - 0.035, 0.207, 0.207, 0.021, 'glass:#758584', 14, Math.PI / 2)
  })
}

function lobby(k: Kit) {
  pave(
    k,
    [
      [20.552, -20.533],
      [21.395, -20.533],
      [25.652, -20.637],
      [27.998, -19.421],
      [33.134, -19.421],
      [34.68, -20.4],
      [37.351, -19.219],
      [37.254, -20.905],
      [32.927, -22.043],
      [30.09, -20.757],
      [25.166, -23.201],
      [20.547, -23.128],
    ],
    0.045,
    paving
  )
}

export default {
  *paint(k) {
    k.at(...front300, () => court(k))
    yield
    k.at(...front300, () => lawn(k))
    k.at(...side302, () => {
      for (const line of flank) clippedHedge(k, line, 1.349, 1.357, '#565f2d')
    })
    yield
    k.at(...front306, () => lobby(k))
  },
} satisfies Place
