import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streetClear } from '../../client/src/three/streetPlan'
import { clubPoint as at, door } from '../../client/src/three/regional/chestertonWmcPlan'

test('Chesterton WMC gives visitors a clear path from High Street to the front games room and back', () => {
  for (let i = 0; i <= 110; i++) {
    const z = 4.5 - i * 0.1
    assert.ok(streetClear(...at(door - 0.14, z)), `in at ${z}`)
    assert.ok(streetClear(...at(door + 0.14, -2 - z)), `out at ${-2 - z}`)
  }
  for (let x = 2.95; x <= 5.75; x += 0.1) assert.ok(streetClear(...at(x, -5.4)))
})

test('Chesterton WMC preserves the private hall and keeps the staff area, games tables and bench solid', () => {
  for (const [x, z] of [
    [1.82, -4.3],
    [6.8, -5.3],
    [1.17, -7.7],
    [6.39, 1.1],
    [4.1, -8.2],
    [6.8, -10.1],
    [2.8, -12.6],
  ])
    assert.equal(streetClear(...at(x, z)), false)
})
