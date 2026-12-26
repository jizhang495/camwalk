import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { foundationLevel } from '../../../client/src/three/foundations'
import type { Kit } from '../../../client/src/three/kit'
import { clearance, radius } from '../../../client/src/three/motor'
import eddington from '../../../client/src/three/regional/places/eddingtonMarketLane'
import madingley from '../../../client/src/three/regional/places/madingleyParkRide'
import { roadSection } from '../../../client/src/three/regional/roadSection'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'
import { Faces, look } from '../homeChecks'

const clear = (x: number, z: number, r = radius + clearance) => streetClear(x, z, r, false, walkHeight(x, z))
function bothWays(a: Vec2, b: Vec2) {
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length && distance(route.at(-1)!, to) < 1, 'Cannot reach ' + to)
    const length = route.reduce((sum, p, i) => sum + distance(i ? route[i - 1] : from, p), 0)
    assert.ok(length < distance(from, to) + 5, 'Detour from ' + from + ' to ' + to)
  }
}

test('The turn from Market Square passes under Block 2A and stays outside the shop wall', () => {
  const site = region.buildings.find((f) => f.id === 'w501347103')!
  const faces = new Faces('building')
  faces.at(0, foundationLevel(site), 0, 0, () => eddington.homes.w501347103(faces as unknown as Kit, site))
  const line = region.roads.find((f) => f.id === 'w1153597157')!.points
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i]
    for (let j = 0; j <= 100; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / 100
      const z = a[1] + ((b[1] - a[1]) * j) / 100
      assert.ok(clear(x, z, 0.82), 'Blocked turn at ' + [x, z])
    }
  }
  const [x, z] = line[1]
  const eye = new Vector3(x, walkHeight(x, z) + 1, z)
  const roof = look(faces, eye, new Vector3(0, 1, 0))
  assert.ok(roof.front && roof.distance > 2 && roof.distance < 4)
  assert.equal(look(faces, eye, new Vector3(-1, 0, 0)).distance, Infinity, 'Wall across the square')
  const wall = look(faces, eye, new Vector3(1, 0, 0))
  assert.ok(wall.front && wall.distance > 1.8 && wall.distance < 2.25)
  assert.ok(clear(x + wall.distance - 0.1, z, 0.05))
  assert.ok(!clear(x + wall.distance + 0.1, z, 0.05))
  bothWays([-2053.75, -1607.5], [-2050.7, -1621.9])
})

test('The flags to Eddington pass between the Park and Ride shelters in both directions', () => {
  const path = region.roads.find((f) => f.id === 'w502868517')!
  const flags = new Faces()
  for (let i = 0; i < path.points.length - 1; i++)
    madingley.ribbon(flags as unknown as Kit, path, i, roadSection(path, i))
  const paved = (x: number, z: number) => look(flags, new Vector3(x, 1, z), new Vector3(0, -1, 0)).front
  // Across the two pairs of posts, both shoulders need a continuous line.
  for (let i = 0; i <= 100; i++) {
    for (const r of [-0.45, 0, 0.45]) {
      const x = -2272.8 + (i / 100) * 2.19 + r * 0.73
      const z = -1218.98 - (i / 100) * 2.36 + r * 0.68
      assert.ok(paved(x, z) && clear(x, z), 'Gap in the approach at ' + [x, z])
    }
  }
  assert.ok(!paved(-2272.1, -1218.3) && !clear(-2272.1, -1218.3))
  bothWays(path.points[0], path.points.at(-1)!)
})
