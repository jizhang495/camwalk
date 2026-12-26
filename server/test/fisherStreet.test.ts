import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { clearance, radius } from '../../client/src/three/motor'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { streetClear } from '../../client/src/three/streetPlan'

test('Fisher Street and the approach from Searle Street pass the Institute and the end houses', () => {
  for (const id of ['w3994569', 'w45075888', 'w45075887']) {
    const way = region.roads.find((f) => f.id === id)!
    for (let i = 0; i + 1 < way.points.length; i++) {
      const { d, half, point, bends } = roadSection(way, i)
      const middle = half + footWidth(way) / 2
      const steps = Math.ceil(d / 0.1)
      for (let j = 0; j <= steps; j++) {
        for (const offset of [-middle, 0, middle]) {
          const [x, , z] = point(j / steps, offset, 0)
          assert.ok(streetClear(x, z, radius + clearance), id + ' obstructed at ' + [x, z])
        }
      }
      // Two fitted kerbs must leave room for a vehicle, even at the rear
      // corner of the Institute. The road stays flush through each turn.
      for (const t of [0, ...(bends ?? []), 1]) {
        const [a, , b] = point(t, -half, 0)
        const [c, , e] = point(t, half, 0)
        const [x, , z] = point(t, 0, 0)
        assert.ok(Math.hypot(c - a, e - b) >= 3, id + ' narrow at ' + [x, z])
        assert.equal(pavementLift(x, z), 0, id + ' raised at ' + [x, z])
      }
    }
  }
})
