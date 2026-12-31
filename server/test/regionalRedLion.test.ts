import assert from 'node:assert/strict'
import { test } from 'node:test'
import { streetClear } from '../../client/src/three/streetPlan'
import { entrance, pubPoint } from '../../client/src/three/regional/redLionPlan'

test('The Red Lion in Grantchester opens from the lane into the bar and both seating areas', () => {
  for (let z = 3; z >= -5; z -= 0.2) assert.ok(streetClear(...pubPoint(entrance, z)))
  for (let x = 9; x <= 21; x += 0.2) assert.ok(streetClear(...pubPoint(x, -3.2)))
})

test('A walker can pass the hedge and shelter under the porch at the Red Lion', () => {
  assert.equal(streetClear(...pubPoint(-4.5, 4.34)), false)
  assert.equal(streetClear(...pubPoint(4.32, 1.34)), false)
  assert.ok(streetClear(...pubPoint(5.84, 1.34)))
  for (let x = 0; x <= entrance; x += 0.2) assert.ok(streetClear(...pubPoint(x, 3.75)))
})

test('The porch room, service doors and counter at the Red Lion stay closed', () => {
  for (const [x, z] of [
    [5.84, -0.2],
    [23.87, -0.2],
    [10.86, -8.23],
    [14.69, -6.66],
  ]) {
    assert.equal(streetClear(...pubPoint(x, z)), false)
  }
})
