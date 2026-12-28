import type { Kit } from '../../kit'
import { terrain } from '../../kit'
import { cycle, signal } from '../madingleyFurniture'
import { bend, blisters, kerb, stripe, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { crossing, signals, yaw } from './plans/mitchamApproach'

// Hugh Venables, 27 July 2017, https://www.geograph.org.uk/photo/5478922.
// The asphalt refuge and signal-controlled crossing are mapped in December
// 2026. Fit the nose between the two earlier centre lines in this extract.
function island(k: Kit) {
  const edge = bend([-3.6, 4.01, 0, -7.58, 4.01, 0.23, -7.58, 4.69, 0.24, -3.6, 6.44, 0])
  // The old dropped kerb of w3994614 crosses the tarmac ahead of
  // the rounded nose. Meet it below the lip of the raised refuge.
  k.convexGround(
    [
      [-9.94, 3.79],
      [-5.29, 3.79],
      [-5.29, 5.76],
      [-9.94, 4.08],
    ],
    -0.003,
    'asphalt:#8e9093'
  )
  // The two back edges part at the turn onto mapped path w93536255.
  k.convexGround(
    [
      [-0.45, 5.73],
      [3.69, 5.73],
      [3.19, 7.4],
      [1.04, 8.33],
    ],
    0.014,
    'asphalt:#807d79'
  )
  // The existing footways ramp down at this end. Turn the low stone
  // kerb round the tip, with a pair of worn yellow lines on the north.
  k.convexGround(edge, 0.014, 'asphalt:#807d79')
  kerb(k, { line: edge, lift: edge.map(() => 0.38) }, -1, false, 'stone:#837e75')
  for (const offset of [0.25, 0.4])
    stripe(
      k,
      [
        [-9.42, 3.89],
        [-1.74, 7.25],
        [-0.76, 8.93],
      ],
      offset,
      0.073,
      'marking:#a78f55'
    )
}

function approach(k: Kit) {
  const paint = 'marking:#a29e96'
  // Two lanes approach from the east. The motor stop line follows
  // n14316442505. Estimate the worn cycle reservoir before the studs.
  strip(
    k,
    [
      [-7.1, 0],
      [-2.64, 0],
    ],
    -3.9,
    3.9,
    -0.005,
    -0.005,
    'asphalt:#896a67'
  )
  cycle(k, -4.86, 0, -Math.PI / 2)
  for (const x of [-7.1, -2.64])
    stripe(
      k,
      [
        [x, -3.93],
        [x, 3.93],
      ],
      0,
      0.19,
      paint
    )
  stripe(
    k,
    [
      [2.35, 0],
      [6.7, 0],
    ],
    0,
    0.1,
    paint,
    1.52,
    1.05
  )
  for (const s of [-1, 1]) {
    const x = s * 1.38
    stripe(
      k,
      [
        [x, -3.93],
        [x, 3.93],
      ],
      0,
      0.105,
      'marking:#cecabf',
      0.105,
      0.42
    )
    // The top of the existing pavement rises from 33 to 49 mm here.
    // Keep the tactile panels above it and inside the stone lip.
    k.at(0, 0.041, s * 4.19, 0, () => blisters(k, [-1.4, 0], [1.4, 0], s * 0.8, 'tactile:#ac8177'))
  }
}

export default {
  *paint(k) {
    terrain(k, () =>
      k.at(crossing[0], 0, crossing[1], yaw, () => {
        island(k)
        approach(k)
      })
    )
    yield
    terrain(k, () => {
      for (const [x, z] of signals) signal(k, x, z, yaw - Math.PI / 2)
    })
  },
} satisfies Place
