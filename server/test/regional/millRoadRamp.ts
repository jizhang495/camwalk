import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../../client/src/geo/region'
import { regionalDeck } from '../../../client/src/three/regional/bridgeDecks'
import { footWidth, roadSection } from '../../../client/src/three/regional/roadSection'
import { nearest } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!

test('Both Mill Road parapets end behind the pavements of the two side streets', () => {
  const end = regionalDeck(way('w4241931'), 0)!.at(-1)!
  assert.equal(end.rails, 3)
  for (const [tip, id] of [
    [end.c, 'w4196772'],
    [end.d, 'w3959574'],
  ] as const) {
    const street = way(id),
      [a, b] = street.points
    const clearance = Math.sqrt(nearest(tip[0], tip[2], a, b)) - roadSection(street, 0).half - footWidth(street)
    // The round stone base projects 123 mm either side of the rail axis.
    assert.ok(clearance > 0.123, id + ' pavement obstructed by the ramp')
  }
  const [a, b] = way('w819481581').points
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let i = 0; i <= 20; i++) {
    const at = (j: number) => end.c[j] + ((end.d[j] - end.c[j]) * i) / 20
    const beyond = walkHeight(at(0) + (0.03 * (b[0] - a[0])) / d, at(2) + (0.03 * (b[1] - a[1])) / d)
    assert.ok(Math.abs(at(1) - beyond) < 0.08, 'Abrupt step at the east end of Mill Road Bridge')
  }
})
