import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Kit } from '../../client/src/three/kit'
import { bellTower, tower } from '../../client/src/three/regional/johnsChapelTower'
import { reduceBuilding } from '../../tools/horizon/building'
import type { Point } from '../../tools/horizon/types'

// Intersect the projected triangle with the centre line of the spire.
// Horizontal discs contribute no height. Looking along both local axes
// also catches a support reduced to a single vertical card.
function spans(faces: Point[][], axis: 0 | 2, centre: number) {
  const intervals: [number, number][] = []
  for (const face of faces) {
    let low = Infinity,
      high = -Infinity
    for (let i = 0; i < 3; i++) {
      const a = face[i],
        b = face[(i + 1) % 3]
      const t = (centre - a[axis]) / (b[axis] - a[axis])
      if (!(t >= 0 && t <= 1)) continue
      const y = a[1] + (b[1] - a[1]) * t
      low = Math.min(low, y)
      high = Math.max(high, y)
    }
    if (high > low) intervals.push([low, high])
  }
  return intervals.sort((a, b) => a[0] - b[0])
}

test("St John's four pinnacles meet the bell tower continuously at both horizon tiers", () => {
  const k = new Kit()
  bellTower(k)
  const offset = tower.upper - 0.75
  for (const error of [1.8, 0.34]) {
    const upper: Point[][] = []
    reduceBuilding(k, 'w158913949', error, (a, b, c) => {
      if (Math.max(a[1], b[1], c[1]) > tower.top) upper.push([a, b, c])
    })
    for (const x of [tower.u - offset, tower.u + offset])
      for (const z of [-offset, offset]) {
        // The widest moulding has a radius of 1.02 m. Exclude adjacent
        // parapet ornaments and stop below the decorative finial.
        const faces = upper.filter((face) => face.every((p) => Math.hypot(p[0] - x, p[2] - z) < 1.03))
        for (const axis of [0, 2] as const) {
          let top = tower.top
          for (const [lo, hi] of spans(faces, axis, axis === 0 ? x : z)) {
            if (lo > top + 0.0001) break
            top = Math.max(top, hi)
          }
          assert(top >= tower.tip - 0.401, `Gap at ${top} m on (${x}, ${z}), axis ${axis}, error ${error}`)
        }
      }
  }
})
