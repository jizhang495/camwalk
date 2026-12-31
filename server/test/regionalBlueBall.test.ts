import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streetClear } from '../../client/src/three/streetPlan'
import { blueBallPoint, door } from '../../client/src/three/regional/blueBallPlan'

test('The Blue Ball opens off Broadway and both bars connect through the old doorway', () => {
  for (let z = 5; z >= -2.54; z -= 0.1) assert.ok(streetClear(...blueBallPoint(door, z)))
  for (let x = 1.26; x <= 6.24; x += 0.1) assert.ok(streetClear(...blueBallPoint(x, -1.76)))
})

test('The Blue Ball counter, rear wing and terrace fence have solid edges', () => {
  for (const [x, z] of [
    [4.18, -4.48],
    [5.57, -12.02],
    [7.15, 2.63],
  ]) {
    assert.equal(streetClear(...blueBallPoint(x, z)), false)
  }
  for (let z = 2.6; z >= -8; z -= 0.2) assert.ok(streetClear(...blueBallPoint(9.47, z)))
})
