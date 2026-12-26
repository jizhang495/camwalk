import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { foundationLevel } from '../../../client/src/three/foundations'
import type { Kit } from '../../../client/src/three/kit'
import { kelseyKerridge, parksidePools } from '../../../client/src/three/regional/fennersSports'
import { nearest, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'
import { Faces, look } from '../homeChecks'

const line = (id: string) => region.roads.find((f) => f.id === id)!.points
const path = line('w4235422')
const spur = line('w1014426429')

test('The asphalt passage and the short recess beside Parkside Pools are clear beneath the two halls', () => {
  const faces = new Faces('building')
  // The sign above the canopy uses a transparent backing.
  faces.sign = () => {}
  for (const [id, paint] of [
    ['w3986793', kelseyKerridge],
    ['w3986794', parksidePools],
  ] as const) {
    const site = region.buildings.find((f) => f.id === id)!
    faces.at(0, foundationLevel(site), 0, 0, () => assert.ok(paint(faces as unknown as Kit, site)))
  }
  for (const points of [path, spur]) {
    for (const [i, b] of points.slice(1).entries()) {
      const a = points[i]
      const n = Math.ceil(distance(a, b) / 0.5)
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n,
          x = a[0] + t * (b[0] - a[0]),
          z = a[1] + t * (b[1] - a[1])
        assert.ok(streetClear(x, z, 0.82), 'Mapped width blocked at ' + [x, z])
        const roof = look(faces, new Vector3(x, walkHeight(x, z) + 1, z), new Vector3(0, 1, 0))
        assert.ok(roof.front && roof.distance > 1.3 && roof.distance < 2.8, 'Bad soffit at ' + [x, z])
      }
    }
  }
  // The spur terminates at the screen. The pool behind it is still solid.
  const [[x, z], [u, v]] = spur
  assert.ok(streetClear(u, v, 0.55))
  assert.ok(!streetClear(2 * u - x, 2 * v - z))
})

test('Routes from Queen Anne Terrace to the path by Hughes Hall use the passage in both directions', () => {
  const front = line('w329668540').at(-1)!,
    rear = line('w1504423733')[1]
  for (const [from, to] of [
    [front, rear],
    [rear, front],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length && distance(route.at(-1)!, to) < 1)
    for (const point of [path[2], path[4], path[5]])
      assert.ok(
        route.slice(1).some((p, i) => nearest(...point, route[i], p) < 1.5 ** 2),
        'Missed the passage at ' + point
      )
  }
})
