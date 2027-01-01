import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { streetClear } from '../../client/src/three/streetPlan'

// Follow the same mitres as the drawn lane. Testing only the centre line
// misses the outside corner of No. 3 and the turn past the car park wall.
for (const [name, id, footway] of [
  ['Bridle Way', 'w4159734', false],
  ['Lammas Field', 'w3997807', true],
] as const) {
  test(name + ' has room to walk on both sides through the bends', () => {
    const way = region.roads.find((r) => r.id === id)!
    for (let i = 0; i < way.points.length - 1; i++) {
      const { point, d, half } = roadSection(way, i)
      // Bridle Way is unkerbed. Lammas Field has a path on either side.
      const offset = half + (footway ? 0.53 : -0.34)
      const count = Math.ceil(d * 2)
      for (const side of [-1, 1]) {
        for (let j = 0; j <= count; j++) {
          const [x, , z] = point(j / count, side * offset, 0)
          assert.ok(streetClear(x, z, 0.33), id + ' blocked at ' + [x, z])
        }
      }
    }
  })
}
