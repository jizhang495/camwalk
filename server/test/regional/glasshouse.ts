import assert from 'node:assert/strict'
import { test } from 'node:test'
import { range } from '../../../client/src/three/regional/places/plans/botanicWest'
import { streetClear } from '../../../client/src/three/streetPlan'

test('Both sides of the tropical glasshouse porch stop at the glazed wall', () => {
  // The south entrance is centred on the tall middle house. A one-metre
  // shift used to close the west path and leave the east bay walkable.
  for (const side of [-1, 1]) {
    for (const v of [25.6, 26.7, 27.8]) {
      assert.ok(streetClear(...range(58.5 + side * 3.4, v), 0.33))
      assert.ok(!streetClear(...range(58.5 + side * 2.5, v), 0.1))
    }
  }
  assert.ok(streetClear(...range(58.5, 28.9), 0.33))
  assert.ok(!streetClear(...range(58.5, 28.2), 0.1))
})
