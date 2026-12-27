import assert from 'node:assert/strict'
import { test } from 'node:test'
import { droppedPin } from '../../client/src/geo/arcadeMap'
import { arcadeStops } from '../../client/src/geo/arcadeStops'
import { distance, resolveWaypoint, searchWaypoints, walkingPlan } from '../../client/src/geo/walkingRoute'
import { arcadeFloor, hallLocal, hallPoint } from '../../client/src/three/arcadePlan'
import { shopBrowser } from '../../client/src/three/grandArcade/retailLayout'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopLocal, shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { arcadePath } from '../../client/src/three/grandArcade/routes'
import { radius } from '../../client/src/three/motor'
import { streetClear } from '../../client/src/three/streetPlan'

test('Each sales floor connects through its own door to the public gallery in both directions', () => {
  for (const shop of shops) {
    const { level, id, wing, door, depth } = shop
    const yard = wing === 'yard' || wing === 'church' || wing === 'petty'
    const court = yard
      ? level
        ? hallPoint(75.9, 99)
        : hallPoint(98, 102)
      : level
        ? hallPoint(13.75, 87)
        : hallPoint(0, 82)
    // Where space allows, try a side aisle behind the display islands.
    const { u, d } = shopBrowser(shop) ?? { u: door, d: depth / 2 }
    const pos = hallPoint(...shopPoint(shop, u, d))
    const outside = hallPoint(...shopPoint(shop, door, -1.2))
    assert.equal(droppedPin(pos, level)?.y, arcadeFloor + shop.base, id)
    const threshold = (offset: number) => ({ pos: hallPoint(...shopPoint(shop, door, offset)), level })
    assert.equal(arcadePath(threshold(-0.2), threshold(0.2)).length, 2, id + ' doubled back at door')
    for (const [a, b] of [
      [pos, court],
      [court, pos],
    ]) {
      const path = arcadePath({ pos: a, level }, { pos: b, level })
      assert.ok(path.length > 1 && path.every((p) => p.level === level), id)
      assert.equal((a === pos ? path[0] : path.at(-1))?.room, id)
      assert.ok(
        path.some((p) => distance(p.pos, outside) < 0.01),
        id
      )
      for (const [i, p] of path.entries()) {
        const q = path[i + 1]
        if (!q || (p.room !== id && q.room !== id)) continue
        const n = Math.ceil(distance(p.pos, q.pos) / 0.12)
        for (let j = 1; j < n; j++) {
          const x = p.pos[0] + ((q.pos[0] - p.pos[0]) * j) / n
          const z = p.pos[1] + ((q.pos[1] - p.pos[1]) * j) / n
          assert.ok(streetClear(x, z, radius, false, p.y), id)
        }
      }
    }
  }
})

test('The two Sports Direct sales floors at one map position use the public stairs', () => {
  const pos = hallPoint(106.5, 66.93)
  const lower = droppedPin(pos, 0)?.y
  const upper = droppedPin(pos, 1)?.y
  assert.ok(lower !== undefined && upper !== undefined && lower < upper)
  for (const [from, to] of [
    [lower, upper],
    [upper, lower],
  ]) {
    const { path, heights } = walkingPlan(pos, pos, from, to)
    assert.equal(heights?.[0], from)
    assert.equal(heights?.at(-1), to)
    assert.ok(
      path.some((p) => hallLocal(...p)[0] < 94),
      'Church Walk stair'
    )
  }
})

test('Named shops can be found once without adding all the doors to the default map', () => {
  assert.equal(resolveWaypoint('UNIQLO')?.name, 'UNIQLO')
  assert.equal(resolveWaypoint('UNIQLO')?.y, undefined)
  assert.equal(resolveWaypoint('UNIQLO mall entrance')?.name, 'UNIQLO mall entrance · Grand Arcade')
  assert.equal(resolveWaypoint('Sports Direct ground floor')?.name, 'Sports Direct ground floor · Lion Yard')
  assert.ok(arcadeStops.some((p) => p.searchOnly))
  for (const shop of shops) {
    if (!shop.name) continue
    const matches = arcadeStops.filter(
      (p) => p.level === shop.level && p.label.toLowerCase().startsWith(shop.name.toLowerCase())
    )
    assert.equal(matches.length, 1, shop.name)
    const [entry] = matches
    assert.equal(entry.level, shop.level, shop.name)
    const [u, d] = shopLocal(shop, ...hallLocal(...entry.pos))
    assert.ok(Math.abs(u - shop.door) < 0.01 && d < 0, shop.name)
    assert.ok(
      searchWaypoints(shop.name).some((p) => p.name === entry.name),
      shop.name
    )
  }
})
