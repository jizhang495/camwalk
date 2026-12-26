import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { houseAt, onFront, rearRooms, things } from '../../client/src/three/regional/cromwellShopsPlan'
import { railing } from '../../client/src/three/regional/winstanleyGround'
import { east, footprint, gables, link, onMap, porchHalf, south, towers, west } from '../../client/src/three/regional/winstanleyPlan'
import { length, streetClear } from '../../client/src/three/streetPlan'

const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

test('The drawn corners of Winstanley Court keep to the mapped outlines', () => {
  const corners = new Map(region.buildings.map((b) => [b.id, b.points]))
  for (const [id, spots] of Object.entries({
    w132630019: [[south.end - 3.1, 0], [17.5, south.deep]],
    w132630023: [[0, 0]],
    w132630014: [[east.near, link.from], [east.far, east.south]],
    w132630017: [[east.near, east.north], [east.far, east.north]],
    w132630026: [[west.far, west.north], [west.far, west.south]],
  }))
    for (const spot of spots as Vec2[]) {
      const near = Math.min(...corners.get(id)!.map((p) => length(p, onMap(spot))))
      assert.ok(near < 0.45, `${id} ${spot} is ${near.toFixed(2)} m from the map`)
    }
})

test('Towers, porches, gables and the railing stop a walker, and every path stays open', () => {
  for (const [part, half, out] of [
    ...Object.values(gables).map((g) => [g, g.half, g.out] as const),
    ...Object.values(towers).map((t) => [t, porchHalf, t.porch] as const),
  ]) {
    const [, a, b] = footprint(part, half, out)
    assert.ok(!streetClear(...middle(a, b), 0.33))
  }
  // The south walls of the west end stand a little outside the map.
  for (const spot of [[35, south.deep], [38, south.deep], [west.near, 12.4]] as Vec2[])
    assert.ok(!streetClear(...onMap(spot), 0.33), 'wall at ' + spot)
  for (let i = 1; i < railing.length; i++) assert.ok(!streetClear(...middle(railing[i - 1], railing[i]), 0.33))
  for (const way of ['w1007077604', 'w1007077607', 'w1007077608']) {
    const { points } = region.roads.find((f) => f.id === way)!
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.ceil(length(a, b) / 0.5)
      // The ends lie at doors.
      for (let j = 3; j < n - 3; j++) {
        const at: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        assert.ok(streetClear(...at, 0.33), `${way} is closed at ${at}`)
      }
    }
  }
})

test('The shops can be reached along the forecourt and the lane behind them stays open', () => {
  for (let u = 0; u < 24; u += 0.5) assert.ok(streetClear(...onFront(u, 0.75), 0.33), 'front ' + u)
  for (const [u, out] of Object.values(things)) assert.ok(!streetClear(...onFront(u, out), 0.05))
  for (const { from, to, out } of rearRooms) assert.ok(!streetClear(...onFront((from + to) / 2, -out + 0.1), 0.33))
  // The houses are shallower than their outline, up to the drawn wall.
  for (const u of [2, 6, 10]) {
    assert.ok(streetClear(...houseAt(u, -8.45), 0.33), 'behind the houses ' + u)
    assert.ok(!streetClear(...houseAt(u, -8), 0.33))
  }
  const lane = region.roads.find((f) => f.id === 'w359825691')!.points
  for (let i = 1; i < 4; i++)
    for (let t = 0; t < 1; t += 0.05) {
      const at: Vec2 = [lane[i - 1][0] + (lane[i][0] - lane[i - 1][0]) * t, lane[i - 1][1] + (lane[i][1] - lane[i - 1][1]) * t]
      assert.ok(streetClear(...at, 0.4), 'lane ' + at)
    }
})
