import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { bay } from '../../client/src/three/regional/sidgwickRailingsPlan'
import {
  lawnSide,
  pavilion,
  pavilionId,
  pavilionRing,
  yew,
} from '../../client/src/three/regional/scholarsGardenPlan'
import { frameAt } from '../../client/src/three/regional/solidSpans'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const road = (id: string) => region.roads.find((r) => r.id === id)!

test('The pavilion stops people at its walls, inside the mapped edge of its roof', () => {
  const site = region.buildings.find((b) => b.id === pavilionId)!
  const { w, d, over } = pavilion
  assert.ok(Math.abs(w - 5.8) < 0.05)
  // The drawn roof covers the outline to about a hand's breadth.
  for (const [u, v] of [
    [0, 0],
    [w, 0],
    [w, -d],
    [0, -d],
  ]) {
    const [x, z] = lawnSide(u, v)
    assert.ok(Math.min(...site.points.map(([a, b]) => Math.hypot(a - x, b - z))) < 0.15, [u, v].join())
  }
  assert.equal(pavilionRing.length, 4)
  assert.equal(streetClear(...lawnSide(w / 2, -over - 0.1), 0.33), false)
  assert.ok(streetClear(...lawnSide(w / 2, 0.5), 0.33))
})

test('The yew hedge is solid on both sides and leaves the garden paths open', () => {
  for (const [a, b] of yew.lines)
    for (let t = 0.1; t < 1; t += 0.2)
      assert.equal(streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.33), false)
  for (const id of ['w136442230', 'w136442232', 'w23659294']) {
    const { points } = road(id)
    points.slice(1).forEach((b, i) => {
      const a = points[i]
      if (Math.hypot((a[0] + b[0]) / 2 + 372, (a[1] + b[1]) / 2 + 550) < 45)
        assert.equal(crossesWall(a, b), false, id)
    })
  }
})

test('The gate pier on Sidgwick Avenue is solid and the campus path beside it stays open', () => {
  const [x, z] = frameAt(bay.origin, bay.yaw)(bay.pier.at, 0)
  assert.equal(streetClear(x, z, 0.33), false)
  for (const t of [0.8, 0.9, 1]) {
    const [a, b] = road('w112683013').points
    assert.ok(streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.65))
  }
})
