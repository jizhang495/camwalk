import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bounds, homePlans, roofHeight } from '../../client/src/three/regional/homePlan'

test('The gable over a bungalow stops where the lower flat entrance wing begins', () => {
  for (const id of ['w163036894', 'w163036853']) {
    const [home] = homePlans.get(id)!
    const { u0, u1, v0, v1 } = bounds(home.main.ring)
    const wing = home.wings.find((part) => part.place === 'right')
    assert.ok(wing && bounds(wing.ring).u1 > u1)
    const height = (u: number) => roofHeight(home.main.planes, [u, (v0 + v1) / 2])
    assert.ok(Math.abs(height(u0) - home.eaves) < 0.02)
    assert.ok(Math.abs(height(u1) - home.eaves) < 0.02)
    assert.ok(Math.abs(height((u0 + u1) / 2) - home.ridge) < 0.02)
  }
})
