import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { alongParts, gravelUV, pave, shrub } from '../placeParts'
import { depth, fence, front, gate, hedges, height } from './plans/murrayRoadside'

// N Chadwick, 24 September 2019, https://www.geograph.org.uk/photo/6663692
// Two dark clipped hedges with a timber field gate between, then a low paling.
// The hedging beyond the main entrance and the tree position are estimated
// from the Environment Agency surface of 11 December 2019.
const timber = '#604f41'
const iron = 'metal:#3d3b36'

function* paint(k: Kit) {
  for (const [i, line] of hedges.entries()) {
    clippedHedge(k, line, i === 2 ? 1.55 : height, depth, '#bed697', 2.3)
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
  // The opening to the modern wing stays unobstructed.
  pave(
    k,
    [front(6.7, 2.1), front(12.9, 2.1), front(12.9, 5.9), front(6.3, 6)],
    0.007,
    'aggregate:#a29889',
    gravelUV
  )
  for (const [u, v, size] of [
    [-6.4, 2.6, 0.95],
    [-2.25, 2.1, 0.74],
    [4.7, 2.55, 0.87],
    [13.7, 3, 0.85],
  ]) {
    shrub(k, ...front(u, v), size)
    yield
  }
}

export default { paint } satisfies Place
