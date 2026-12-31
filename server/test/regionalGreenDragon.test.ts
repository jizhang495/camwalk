import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { streetClear } from '../../client/src/three/streetPlan'
import { regionalDeckHeight } from '../../client/src/three/regional/bridgeDecks'
import { door, dragonPoint as at, fire } from '../../client/src/three/regional/greenDragonPlan'
import {
  bridgePoint,
  northPier,
  southPier,
} from '../../client/src/three/regional/places/plans/greenDragonGarden'

test('The Green Dragon opens from Water Street and both sides of the inglenook are reachable', () => {
  for (let z = 5; z >= -7.4; z -= 0.15) assert.ok(streetClear(...at(door, z)))
  for (let x = 2.61; x <= 10.49; x += 0.15) assert.ok(streetClear(...at(x, -5.02)))
  for (let z = -5; z <= -2.25; z += 0.15) assert.ok(streetClear(...at(10.42, z)))
})

test('The fireplace, servery, service range and neighbouring carriage doors remain solid', () => {
  for (const [x, z] of [fire, [4.5, -8.54], [9.83, -9.27], [13.44, -0.12], [18.07, -0.12], [23.12, -0.12]])
    assert.equal(streetClear(...at(x, z)), false)
})

test('The river garden keeps an aisle to the bank and clear access to Green Dragon Bridge', () => {
  for (let z = 7; z < 15; z += 0.2) {
    assert.ok(streetClear(...at(2.26, z)))
    assert.ok(streetClear(...at(9.04 + 0.054 * (z - 5.76), z)))
  }
  for (let z = 14.87; z < 42; z += 0.2) assert.ok(streetClear(...at(1.14, z)))
  assert.equal(streetClear(...at(4.46, 16.53)), false)
})

test('Green Dragon Bridge keeps both the deck and the Stourbridge Common path clear', () => {
  for (let u = 0; u <= 64.8; u += 0.2) {
    for (const v of [-0.61, 0, 0.61]) {
      const [x, z] = bridgePoint(u, v)
      const deck = regionalDeckHeight(x, z)
      assert.ok(deck !== undefined && streetClear(x, z, 0.33, false, deck))
    }
  }
  // The first leg of w367700628 runs diagonally under the deck.
  for (let t = 0; t <= 12.9; t += 0.1) {
    const x = 1949.6 + t,
      z = -1478.9 - t
    const ground = terrainHeight(x, z)
    assert.ok(streetClear(x, z, 0.33, false, ground))
    assert.equal(regionalDeckHeight(x, z, ground + 1.95), undefined)
  }
  for (const u of [northPier, southPier]) {
    const [x, z] = bridgePoint(u, 1.68)
    assert.equal(streetClear(x, z, 0, false, terrainHeight(x, z)), false)
  }
})
