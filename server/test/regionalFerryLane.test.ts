import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streetClear } from '../../client/src/three/streetPlan'
import { gate, lanePoint, rowPoint } from '../../client/src/three/regional/places/plans/ferryLane'

test('The pavement along w4008085 clears the corner shop and garden walls on Ferry Lane', () => {
  // Walk the shop side of the mapped road, independently of the revised
  // walls. The old front corner stood only 3.25 m from this centre line.
  const length = Math.hypot(45.5, 66.9),
    dx = 45.5 / length,
    dz = 66.9 / length
  for (let s = 6; s <= 38; s += 0.125)
    for (const offset of [3.327, 4.055])
      assert.ok(streetClear(1825.5 + s * dx - offset * dz, -1592.8 + s * dz + offset * dx))
})

test('The drive beside the club stays open while the shops and gardens are private', () => {
  for (let v = 2.5; v >= -14; v -= 0.25)
    for (const u of [13.641, 16.934]) assert.ok(streetClear(...rowPoint(u, v)))
  for (const point of [
    rowPoint(1.306, -0.23),
    rowPoint(3.175, -0.243),
    rowPoint(-3.456, -2.376),
    rowPoint(-5.159, -5.198),
    rowPoint(-1.331, -1.572),
    lanePoint(12.513, -0.272),
    lanePoint(1.117, -1.249),
    lanePoint(-3.86, -2.523),
    lanePoint(-7.855, -2.917),
  ])
    assert.equal(streetClear(...point), false)
  const [[x, z], [a, b]] = gate
  assert.equal(streetClear((x + a) / 2, (z + b) / 2), false)
})
