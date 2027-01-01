import { terrain, type Kit } from '../../kit'
import type { Point } from '../homeFinish'
import { homePlans } from '../homePlan'
import { foldedHouse as detail } from '../milneFold'
import type { Place } from '../placePainters'
import { tuft } from '../ruralParts'
import { at } from './plans/milneCourt'

// Milne Avenue at Huxley Row, looking both ways. The folded cheeks meet
// the knee of the shared roof. Depth, seams and deck screens estimated.
// https://www.geograph.org.uk/photo/7479068 (10 May 2023)
// https://www.geograph.org.uk/photo/7642592 (2 June 2023)
const row = ['w1127507073', 'w1127507074', 'w1127507075', 'w993665359']

// Both photographs show double yellows beside the stone lip. On the SW
// side they turn into Aston Terrace. Stop before each side of that mouth.
function markings(k: Kit) {
  const yellow = 'marking:#d8bb60'
  for (const [a, b, side] of [
    [57.6, 88.8, 1],
    [57.6, 69, -1],
    [77.2, 88.8, -1],
  ])
    for (const offset of [2.59, 2.73]) {
      const l = side * offset - 0.03
      const r = l + 0.06
      k.convexGround([at(a, l), at(b, l), at(b, r), at(a, r)], -0.002, yellow)
    }
  // Paired dashes over the kerb, at estimated spacings along the verge.
  for (const s of [58.3, 61.3, 65.3, 68.3, 71.3, 74.3, 77.3, 80.3, 83.3, 86.3])
    for (const a of [s, s + 0.16]) {
      const b = a + 0.075
      k.convexGround([at(a, 2.95), at(b, 2.95), at(b, 3.12), at(a, 3.12)], 0.039, yellow)
    }
}

function verge(k: Kit, a: number, b: number) {
  // Carry the grass up to the 170 mm lip. Follow the same crossfall as
  // raisedFootway, 6 mm above the two courses of generic paving. The
  // existing grass and separate cycleway take over beyond the back edge.
  const point = (s: number, r: number, y: number): Point => {
    const [x, z] = at(s, r)
    return [x, y, z]
  }
  const l = point(a, 3.12, 0.04)
  const r = point(b, 4.43, 0.072)
  terrain(k, () => {
    k.tri(l, point(b, 3.12, 0.04), r, 'grass:#879857')
    k.tri(l, r, point(a, 4.43, 0.072), 'grass:#879857')
  })
  for (let s = a + 0.4; s < b - 0.3; s += 0.69) {
    const phase = Math.sin(s * 3.41)
    const height = 0.27 + 0.09 * Math.cos(s * 1.77)
    tuft(k, ...at(s, 5.17 + phase * 0.41), height, phase > 0 ? '#818b49' : '#707f45')
  }
}

export default {
  *paint(k) {
    terrain(k, () => markings(k))
    yield
    // Keep the path between the trees and the ramp at Stickfast open.
    verge(k, 57.6, 62.05)
    yield
    verge(k, 64.55, 87.9)
    yield
    for (const id of row) {
      for (const home of homePlans.get(id) ?? []) {
        // The 2026 view down Stickfast shows the sloping half at the
        // street corner, with the upright dormer towards the deck.
        // https://www.geograph.org.uk/photo/8247206
        if (id === 'w993665359') detail(k, { ...home, side: -1 }, { zinc: '#b4a794', drip: '#897c6f' })
        else detail(k, home)
      }
      yield
    }
  },
} satisfies Place
