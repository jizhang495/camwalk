import { terrain, type Kit } from '../../kit'
import { mark, zebra, zigzag } from '../laidPavement'
import { blisters } from '../madingleyRoad'
import { beacon } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { masonry, paintYard, stand } from '../yardParts'
import { beacons, crossing, lamp, pair, pairYaw, south, yard, yaw } from './plans/chestertonZebra'

// Narrow tarmac strip behind the 1.88 m footway. Run just under its
// back and stop at the garden walls, or the cottages at 210–216.
function backOfFootway(k: Kit) {
  const edge = [
    [6.61, 7.889, 11.699],
    [12.29, 8.054, 9.69],
    [20.82, 7.994, 8.962],
    [22.14, 7.977, 8.884],
    [35.81, 7.87, 8.942],
    [42, 8.104, 8.757],
    [48, 8.102, 8.959],
    [59, 8.187, 9.299],
    [69.81, 8.22, 9.551],
  ]
  for (let i = 1; i < edge.length; i++) {
    const [s, a, b] = edge[i - 1],
      [t, c, d] = edge[i]
    pave(k, [south(s, a), south(s, b), south(t, d), south(t, c)], 0.007, 'asphalt:#a19b94')
  }
  // Gated side drive and the alley between 202 and 204.
  for (const [s, t, left, right, back] of [
    [20.825, 22.171, 8.87, 8.811, 11.581],
    [48.05, 49.572, 8.837, 8.89, 13.536],
  ])
    pave(k, [south(s, left), south(t, right), south(t, back), south(s, back)], -0.01, 'aggregate:#aaa69a')
}

function zebraAtPeterhouse(k: Kit) {
  // Footway drops on both sides run from station 56.6 to 59.8 m.
  const a = crossing - 1.403,
    b = crossing + 1.403
  zebra(k, south(crossing, -2.84), south(crossing, 6.211), 2.81)
  terrain(k, () => {
    blisters(k, south(a, 6.493), south(b, 6.493), -0.809)
    blisters(k, south(a, -3.132), south(b, -3.132), 0.809)
  })
  for (const at of beacons) beacon(k, at, yaw)
  for (const d of [-2.53, 1.672, 5.91]) {
    zigzag(k, [south(2.15, d), south(crossing - 3.11, d)])
    zigzag(k, [south(crossing + 3.11, d), south(29.87, d)])
  }
  mark(k, [south(crossing - 3.029, 1.955), south(crossing - 3.029, 5.912)], 0.166)
  mark(k, [south(crossing + 3.029, -2.566), south(crossing + 3.029, 1.386)], 0.166)
}

// The entrance at 218 has a three-by-three light in the timber leaf,
// beside the tall sidelight in the porch wall.
function porchGlass(k: Kit) {
  stand(k, pair(5.186, 1.383), pairYaw, () => {
    const timber = '#764533'
    k.box(0, 1.507, -0.021, 0.757, 0.968, 0.013, 'glass:#7d7464')
    for (const i of [-1.5, -0.5, 0.5, 1.5]) {
      k.box(i * 0.248, 1.507, -0.008, 0.037, 0.968, 0.024, timber)
      k.box(0, 1.507 + i * 0.318, -0.007, 0.768, 0.04, 0.028, timber)
    }
  })
}

export default {
  *paint(k) {
    backOfFootway(k)
    yield
    yield* paintYard(k, yard)
    lampColumn(k, ...lamp, yaw, 6.17)
    porchGlass(k)
    for (const s of [5.868, 7.108, 8.354]) {
      stand(k, pair(s, 2.239), pairYaw, () => {
        k.box(0, 0.531, 0, 0.274, 1.172, 0.267, masonry('gault:#b49d7d'))
        k.box(0, 1.131, 0, 0.301, 0.063, 0.306, 'stone:#b6a990')
      })
    }
    yield
    zebraAtPeterhouse(k)
  },
} satisfies Place
