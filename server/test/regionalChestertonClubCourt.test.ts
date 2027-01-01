import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streetClear } from '../../client/src/three/streetPlan'
import {
  courtPoint as at,
  shopAt,
  terraceAt,
  yardAt,
} from '../../client/src/three/regional/places/plans/chestertonClubCourt'

test('The public way continues past the houses and closed barber shop to Thrifts Walk', () => {
  for (let x = 0; x < 22.8; x += 0.125) assert.ok(streetClear(...terraceAt(x, 1.3)))
  for (let x = 0; x < 4.5; x += 0.125) assert.ok(streetClear(...shopAt(x, 1.3)))
  for (const x of [0.62, 6.88, 8.1, 11.6, 15.65, 20.86])
    assert.equal(streetClear(...terraceAt(x, -0.26)), false)
  for (const x of [1.11, 2.24, 3.37]) assert.equal(streetClear(...shopAt(x, -0.26)), false)
})

test('High Street service way w273502117 stays open under the flats between both approaches', () => {
  const approach = [
    [1788.3, -1568.9],
    [1791.3, -1563.2],
    [1795.7, -1554.6],
    [1802.1, -1542.5],
  ]
  for (let i = 1; i < approach.length; i++) {
    const [x, z] = approach[i - 1],
      [u, v] = approach[i],
      length = Math.hypot(u - x, v - z)
    for (let s = 0; s <= length; s += 0.125)
      assert.ok(streetClear(x + ((u - x) * s) / length, z + ((v - z) * s) / length))
  }
  for (let d = 0.06; d < 9.75; d += 0.2) for (const x of [6.61, 9.67]) assert.ok(streetClear(...at(x, -d)))
})
test('Two-way service route across the rear court clears the parked bays', () => {
  const dx = 6.4,
    dz = 12.1,
    length = Math.hypot(dx, dz)
  for (let i = 0; i <= 50; i++) {
    const t = i / 50
    for (const s of [-1.94, 0, 1.94]) {
      assert.ok(streetClear(1795.7 + t * dx - (s * dz) / length, -1554.6 + t * dz + (s * dx) / length))
    }
  }
  for (const x of [3, 8, 12]) assert.equal(streetClear(...yardAt(x, -1.51)), false)
})

test('Both sides of the drive and the bins stay closed to walkers', () => {
  for (const [x, z] of [
    [2, -0.25],
    [13, -0.25],
    [4.79, -8.2],
    [10.51, -8.2],
    [5.41, -0.851],
  ])
    assert.equal(streetClear(...at(x, z)), false)
})
