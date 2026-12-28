import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { raisedFootway, roadSection } from '../../client/src/three/regional/footways'
import { roadFinish, walkFinish } from '../../client/src/three/regional/roadFinish'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'
import { surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'

const way = (id: string) => region.roads.find((f) => f.id === id)!

test('Walkers reach the signal crossing and pool without crossing or circling the railings', () => {
  const crossing = way('w3986795').points[0]
  const walk: Vec2 = [915.3, 207.3]
  const pool: Vec2 = [921.7, 219.76]
  for (const end of [walk, pool]) {
    for (const [a, b] of [
      [crossing, end],
      [end, crossing],
    ]) {
      const route = walkingRoute(a, b)
      assert.ok(route.length > 1)
      let distance = 0
      for (let i = 1; i < route.length; i++) {
        const [x, z] = route[i - 1]
        const [u, v] = route[i]
        assert.ok(!crossesWall(route[i - 1], route[i]))
        assert.ok(streetClear(u, v))
        distance += Math.hypot(u - x, v - z)
      }
      // Going to the far end of the guard and back adds over 20 m.
      assert.ok(distance < 40, String(distance))
    }
  }
})

test('The Donkey’s Common walk covers the parallel paths and drops at the signal crossing', () => {
  const road = way('w52614856')
  const paint = surfaceBuilder()
  const support = surfaceBuilder()
  for (const i of [4, 5])
    raisedFootway(
      road,
      i,
      1,
      roadSection(road, i),
      {
        tri(a, b, c, finish) {
          if (finish.startsWith('asphalt:')) paint.add(a, b, c)
        },
      },
      support.quad
    )
  const walk = paint.finish()
  const floor = support.finish()
  for (const [id, i] of [
    ['w1548317014', 0],
    ['w484357364', 0],
    ['w1069011492', 5],
  ] as const) {
    assert.equal(roadFinish(way(id), false, i), walkFinish(road.id, 4, 1))
    const { point, half } = roadSection(way(id), i)
    for (let j = 0; j <= 20; j++)
      for (const r of [-half, 0, half]) {
        const [x, , z] = point(j / 20, r, 0)
        const y = surfaceHeight(walk, x, z, -1)
        assert.ok(y > -0.021, 'Exposed path on ' + id + ' at ' + [x, z])
        assert.ok(Math.abs(surfaceHeight(floor, x, z, 0) - Math.max(0, y)) < 0.003)
      }
  }
  const [x, z] = way('w3986795').points.at(-1)!
  assert.equal(surfaceHeight(floor, x, z, 0), 0)
  // The branch alongside the pool stays outside the roadside tarmac.
  assert.match(roadFinish(way('w484357364'), false, 1), /^flags:/)
  const [u, , v] = roadSection(way('w484357364'), 1).point(0.2, 0, 0)
  assert.equal(surfaceHeight(walk, u, v, -1), -1)
})
