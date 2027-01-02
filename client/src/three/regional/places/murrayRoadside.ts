import { rigid, terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { alongParts, gravelUV, pave, shrub } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { bollards, depth, fence, front, gate, hedges, height, plate } from './plans/murrayRoadside'

// N Chadwick, 24 September 2019, https://www.geograph.org.uk/photo/6663692
// Two dark clipped hedges with a timber field gate between, then a low paling.
// The hedging beyond the main entrance and the tree position are estimated
// from the Environment Agency surface of 11 December 2019.
const timber = '#604f41'
const iron = 'metal:#3d3b36'

const steel = 'metal:#8c8e8c'
// Timber posts and wall-mounted cycle loops in the entrance forecourt.
function forecourt(k: Kit) {
  const yaw = Math.PI * 0.75
  for (const [x, z] of bollards)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.378, 0, 0.132, 0.877, 0.134, '#998169')
        k.cyl(0, 0.842, 0, 0.019, 0.092, 0.062, '#aa9177', 4, 0, Math.PI / 4)
        k.box(0, 0.727, 0, 0.137, 0.038, 0.139, 'metal:#eadebf')
      })
    )
  const [x, z] = plate
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 1.482, 0, 0.036, 0.039, 3.079, 'metal:#969c9d', 8)
      k.box(0, 2.674, 0.061, 0.46, 0.674, 0.035, '#eae9de')
      k.cyl(0, 2.749, 0.091, 0.189, 0.189, 0.022, '#9a363c', 20, Math.PI / 2)
      k.cyl(0, 2.749, 0.106, 0.161, 0.161, 0.012, '#29548c', 20, Math.PI / 2)
      k.box(0, 2.749, 0.119, 0.334, 0.036, 0.012, '#a93740', 0, 0, -0.82)
    })
  )
  for (let i = 0; i < 4; i++) {
    const [x, z] = front(12.51 + 0.33 * i, 2.133)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        for (const s of [-1, 1]) {
          k.rod(s * 0.067, 0.205, 0, s * 0.067, 0.138, 0.318, 0.014, steel, 5)
          k.rod(s * 0.067, 0.138, 0.318, s * 0.067, 0.439, 0.033, 0.014, steel, 5)
        }
        k.box(0, 0.322, 0, 0.172, 0.301, 0.065, steel)
      })
    )
  }
  const [u, v] = front(12.975, 3.068)
  rigid(k, k.ground(u, v), () => k.at(u, 0, v, yaw + Math.PI / 2, () => lightBicycle(k, 33)))
}

function* paint(k: Kit) {
  for (const [i, line] of hedges.entries()) {
    clippedHedge(k, line, i === 2 ? 1.85 : height, depth, '#bed697', 2.3)
    yield
  }
  // Low timber paling towards the junction.
  yield* alongParts(k, fence, 1.65, (length, _, last) => {
    const half = length / 2
    for (const x of last ? [-half, half] : [-half]) k.box(x, 0.6, 0, 0.09, 1.34, 0.1, '#6c665b')
    for (const y of [0.26, 1.03]) k.box(0, y, -0.016, length, 0.085, 0.05, '#7a7267')
    for (let i = 0; i < 9; i++)
      k.box(length * ((i + 0.5) / 9 - 0.5), 0.65, 0.025, 0.09, 1.18, 0.035, i % 3 ? '#888276' : '#7b756a')
  })
  // The old front path belongs to the house. Fold the gate to the garden
  // side so it clears the full width of the path, including the hinge post.
  for (const u of [-0.8, 0.8]) {
    const [x, z] = front(u, 4.9)
    terrain(k, () => k.at(x, 0, z, Math.PI * 0.75, () => k.box(0, 0.61, 0, 0.12, 1.43, 0.12, timber)))
  }
  yield* alongParts(k, gate, 2, (length) => {
    const w = length - 0.1
    for (const x of [0.05 - w / 2, w / 2 - 0.05]) k.box(x, 0.68, 0, 0.1, 1.2, 0.07, timber)
    for (const y of [0.18, 0.43, 0.68, 0.93, 1.19]) k.box(0, y, 0.034, w, 0.09, 0.04, '#736152')
    k.box(0, 0.68, -0.023, Math.hypot(w - 0.2, 1), 0.1, 0.045, timber, 0, 0, Math.atan2(1, w - 0.2))
    for (const y of [0.18, 1.19]) k.box(0.1 - w / 2, y, 0.062, 0.34, 0.05, 0.02, iron)
    k.box(w / 2 - 0.06, 0.97, 0.068, 0.15, 0.044, 0.04, 'metal:#b38f4e')
  })
  // The set-back pavement fans out between the dropped kerb at the
  // island and the return into Buckingham Road (w1539062231).
  pave(
    k,
    [
      front(-15.59, 4.09),
      front(-11.8, 5.02),
      front(6.48, 4.73),
      front(18.9, 4.51),
      front(21.24, 5.46),
      front(21.21, 8.35),
      front(13.48, 8.92),
      front(1.05, 9.61),
      front(-3.15, 9.19),
      front(-6.79, 6.78),
      front(-13.26, 7.45),
    ],
    -0.012,
    'aggregate:#948b7e'
  )
  pave(k, [front(-0.8, -0.03), front(0.8, -0.03), front(0.8, 5.99), front(-0.8, 6.03)], -0.006, 'flags:#b7ad9d')
  // The opening to the modern wing stays unobstructed.
  pave(
    k,
    [front(6.7, 1.99), front(13.91, 1.95), front(13.92, 5.99), front(6.3, 6.11)],
    0.007,
    'flags:#b6a68e',
    gravelUV
  )
  forecourt(k)
  yield
  for (const [u, v, size] of [
    [-6.4, 2.6, 0.95],
    [-2.25, 2.1, 0.74],
    [4.7, 2.55, 0.87],
    [15.6, 3, 0.85],
  ]) {
    shrub(k, ...front(u, v), size)
    yield
  }
}

export default { paint } satisfies Place
