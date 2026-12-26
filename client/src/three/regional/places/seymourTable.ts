import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { dashes, facing, front, gate, marks, path, strip, table, wall, yard } from './plans/seymourTable'

// Band of blocks with white marks, and the wall of No. 44 with its pierced white blocks between brown brick:
// https://www.geograph.org.uk/photo/3835551 (3 February 2014), looking east.
// The same wall with the white gate at its east end, the timber fence and bins beyond:
// https://www.geograph.org.uk/photo/6979677 (2 October 2021), looking west.
const brown = 'brick:#80695e',
  white = '#e9e6dd'

/** Three panels of pierced blocks in a low brick wall, drawn from the left as seen from the street. */
function gardenWall(k: Kit) {
  const { from, to, out, high } = wall,
    long = to - from,
    solid = [0.38, 0.55, 0.55, 0.45],
    block = 0.29,
    each = 7 * block,
    gap = (long - 3 * each - solid.reduce((s, n) => s + n, 0)) / 4
  stand(k, front((from + to) / 2, out), facing, () => {
    let x = -long / 2
    k.box(0, 0.06, 0, long, 0.52, 0.22, brown)
    k.box(0, high - 0.035, 0, long, 0.07, 0.24, 'brick:#6f5b52')
    solid.forEach((w, i) => {
      const wide = w + gap,
        end = i === 0 || i === 3
      k.box(x + wide / 2, high / 2 - 0.1, 0, wide, high + 0.16, end ? 0.3 : 0.225, brown)
      if (end) k.box(x + wide / 2, high + 0.015, 0, wide + 0.05, 0.06, 0.35, 'brick:#6f5b52')
      x += wide
      if (i === 3) return
      for (let row = 0; row < 2; row++)
        for (let n = 0; n < 7; n++) {
          const [a, b] = [x + (n + 0.5) * block, 0.32 + (row + 0.5) * block - 0.01]
          for (const s of [-1, 1]) {
            k.box(a + (s * (block - 0.03)) / 2, b, 0, 0.03, block, 0.09, white)
            k.box(a, b + (s * (block - 0.03)) / 2, 0, block, 0.03, 0.09, white)
            k.box(a, b, 0, block * 1.27, 0.032, 0.07, white, 0, 0, (s * Math.PI) / 4)
          }
        }
      x += each
    })
  })
}

/** Light iron gate with scrolls. */
function ironGate(k: Kit) {
  const { at, yaw, wide: w } = gate
  stand(k, at, yaw, () => {
    for (const x of [0.02, w]) k.box(x, 0.52, 0, 0.025, 0.96, 0.025, white)
    for (const y of [0.1, 0.62, 0.92]) k.box(w / 2, y, 0, w, 0.022, 0.018, white)
    for (let i = 1; i < 6; i++) k.box((i * w) / 6, 0.36, 0, 0.012, 0.52, 0.012, white)
    for (let i = 0; i < 4; i++) {
      const x = ((i + 0.5) * w) / 4
      for (let j = 0; j < 8; j++) {
        const [a, b] = [(j / 8) * Math.PI * 2, ((j + 1) / 8) * Math.PI * 2]
        k.rod(
          x + 0.1 * Math.cos(a),
          0.77 + 0.1 * Math.sin(a),
          0,
          x + 0.1 * Math.cos(b),
          0.77 + 0.1 * Math.sin(b),
          0,
          0.007,
          white,
          4
        )
      }
    }
  })
}

const place: Place = {
  *paint(k) {
    pave(k, table, -0.006, 'pavers:#8d6f64')
    for (const ring of marks) pave(k, ring, -0.002, 'marking:#dcdacf')
    for (const ring of dashes) pave(k, ring, -0.002, 'marking:#dcdacf')
    pave(k, path, -0.016, 'pavers:#9a968c')
    pave(k, strip, -0.016, 'aggregate:#a39a88')
    yield
    gardenWall(k)
    ironGate(k)
    yield
    yield* paintYard(k, yard)
  },
}
export default place
