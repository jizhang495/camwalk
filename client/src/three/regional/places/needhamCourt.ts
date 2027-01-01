import { rigid, terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { access, bollards, boxes, lamp, visitors, yard, yaw } from './plans/needhamCourt'

// Roger Needham Building r2834133. Ben Harris, 8 May 2018.
// https://www.geograph.org.uk/photo/5766443
// Use the measured bays and posts from the building access guide.
// The camera catches a temporary cordon. Keep the through walk open.
function parking(k: Kit) {
  const cream = 'marking:#cbc7b9',
    ochre = 'marking:#d9b449'
  terrain(k, () =>
    k.at(-1656.7, 0, -808.3, yaw, () => {
      // A 1.10 m transfer strip on each side of the two accessible bays.
      // Leave the bay nearest the entrance empty.
      const { start, width, depth, transfer, x } = access
      for (let i = 0; i <= 2; i++) {
        const low = start + i * (width + transfer) - transfer
        for (const z of [low, low + transfer]) k.box(x, -0.03, z, depth, 0.006, 0.078, ochre)
        for (let j = 0; j < 10; j++)
          k.box(x + (j - 4.5) * 0.473, -0.03, low + transfer / 2, 0.069, 0.006, 1.199, ochre, 0, 0.542)
      }
      k.box(x - depth / 2, -0.03, start + width + transfer / 2, 0.077, 0.006, 2 * width + 3 * transfer, ochre)
      for (const x of visitors) {
        k.box(x, -0.03, 5.672, 2.492, 0.006, 0.075, cream)
        k.box(x - 1.246, -0.03, 8.132, 0.075, 0.006, 4.92, cream)
      }
      k.box(visitors[3] + 1.246, -0.03, 8.132, 0.075, 0.006, 4.92, cream)
    })
  )
}

function verge(k: Kit) {
  const steel = 'metal:#b2b6b7'
  rigid(k, k.ground(...lamp), () =>
    k.at(lamp[0], 0, lamp[1], yaw, () => {
      k.cyl(0, 2.732, 0, 0.045, 0.095, 5.556, steel, 10)
      k.rod(0, 5.242, 0, 0, 5.137, -0.887, 0.044, steel, 8)
      k.ball(0, 5.123, -1.002, 0.191, 0.076, 0.315, steel)
      k.ball(0, 5.086, -1.002, 0.173, 0.054, 0.28, '#ebebdf')
    })
  )
  for (const [x, z] of boxes)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.252, 0, 0.545, 0.663, 0.307, 'metal:#476250')
        k.box(0, 0.583, 0, 0.558, 0.043, 0.326, 'metal:#607765')
        k.box(0, 0.29, 0.158, 0.486, 0.535, 0.02, 'metal:#435c4d')
        k.box(0.169, 0.38, 0.176, 0.026, 0.09, 0.024, 'metal:#334c3e')
      })
    )
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    parking(k)
    verge(k)
    // The 1.50 m centres leave 1.38 m clear at the approach.
    for (const p of bollards)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.424, 0, 0.06, 0.06, 0.924, 'metal:#a3a29d', 9)
        k.cyl(0, 0.77, 0, 0.063, 0.063, 0.067, '#e9dfce', 9)
        k.cyl(0, 0.89, 0, 0.048, 0.061, 0.023, 'metal:#777b7e', 9)
      })
  },
} satisfies Place
