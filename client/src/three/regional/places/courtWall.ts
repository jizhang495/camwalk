import type { Kit } from '../../kit'
import { length } from '../../streetPlan'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { scanOf } from '../tramYardParts'
import { adamPath, courtGate, courtPath, courtRailHigh, courtWall, courtWallHigh } from '../tramYardPlan'

// Buff brick wall with tall grey railings and a white boarded gate, south of
// Garden Court. John Sutton's view of 1 March 2021 and Tiger's of 26 November 2021:
// https://www.geograph.org.uk/photo/6766239 https://www.geograph.org.uk/photo/7028675
// The far end lies outside both views, so its length is an estimate.
const brick = scanOf('gault:#d3c193'),
  grey = 'metal:#8f979b'

function* paint(k: Kit) {
  // Footways between the walls and the mapped ones. Their tarmac is an estimate.
  pave(k, courtPath, 0.03, 'asphalt:#a39d94')
  pave(k, adamPath, 0.03, 'asphalt:#a39d94')
  along(k, courtPath.slice(3, 6), 3, (size) => k.box(0, -0.02, 0, size, 0.12, 0.13, 'stone:#aaa69c'))
  yield
  along(k, courtWall, 2.5, (size) => {
    k.box(0, courtWallHigh / 2 - 0.12, 0, size + 0.01, courtWallHigh + 0.1, 0.24, brick)
    k.box(0, courtWallHigh - 0.02, 0, size + 0.02, 0.08, 0.27, scanOf('gault:#b0a17a'))
  })
  yield
  along(k, courtWall, 2.5, (size, _, last) => {
    const [low, high] = [courtWallHigh + 0.12, courtRailHigh]
    for (const y of [low, high - 0.03]) k.box(0, y, 0, size, 0.05, 0.045, grey)
    for (const x of last ? [-size / 2, size / 2 - 0.04] : [-size / 2])
      k.box(x + 0.02, (courtWallHigh + high) / 2, 0, 0.07, high - courtWallHigh + 0.06, 0.07, grey)
    const n = Math.round(size / 0.125)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, (low + high) / 2, 0, 0.022, high - low, 0.022, grey)
  })
  yield
  // Ivy over the first metres and the shrubs of the garden behind the railings.
  const [a, b] = courtWall,
    d = length(a, b)
  const on = (s: number, back: number): [number, number] => [
    a[0] + ((b[0] - a[0]) * s) / d + (-(b[1] - a[1]) * -back) / d,
    a[1] + ((b[1] - a[1]) * s) / d + ((b[0] - a[0]) * -back) / d,
  ]
  hedge(k, [on(0.5, 0.45), on(4.4, 0.45)], 2.5, 0.5, '#5c7a42')
  yield
  hedge(k, [on(5.2, 0.6), on(d - 0.3, 0.6)], 1.9, 0.7, '#64813f')
  yield
  along(k, courtGate, Infinity, (size) => {
    for (const s of [-1, 1]) k.box(s * (size / 2 + 0.16), 1.25, 0, 0.34, 2.8, 0.34, brick)
    for (const s of [-1, 1]) k.box(s * (size / 2 + 0.16), 2.68, 0, 0.4, 0.08, 0.4, scanOf('gault:#b0a17a'))
    k.box(0, 1.2, 0, size - 0.04, 2.2, 0.05, '#dcdad2')
    for (let i = 0; i < 12; i++) k.box(0, 0.26 + i * 0.17, 0.03, size - 0.16, 0.13, 0.014, '#e6e4dc')
    k.box(size / 2 - 0.18, 1.1, 0.05, 0.05, 0.14, 0.04, grey)
  })
}

export default { paint } satisfies Place
