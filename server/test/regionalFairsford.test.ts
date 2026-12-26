import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { homes, onRow, paintHome } from '../../client/src/three/regional/fairsford'
import { cornerDoor, paintCorner } from '../../client/src/three/regional/fairsfordCorner'
import plan, { fences, lamps, railing } from '../../client/src/three/regional/places/plans/fairsford'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const corner = 'w52115633'
const ids = [...Object.keys(homes), corner]

test('Every home of Fairsford Place is closed from above and light enough', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const id of ids) {
    const k = new Kit('building'),
      b = site(id)
    if (id === corner) paintCorner(k, b)
    else paintHome(k, b, homes[id])
    const group = k.finish()
    group.updateMatrixWorld()
    let triangles = 0
    group.traverse((o) => {
      if (!(o instanceof T.Mesh)) return
      const { index, attributes } = o.geometry as T.BufferGeometry
      triangles += ((index ?? attributes.position).count / 3) * (o instanceof T.InstancedMesh ? o.count : 1)
    })
    assert.ok(triangles < 5000, `${id} has ${triangles} triangles`)
    // One-sided faces, so a slope that is wound the wrong way counts as a hole.
    if (id !== corner) {
      const { row, at } = homes[id]
      const [a, z] = at
      for (let u = a + 0.35; u < z - 0.3; u += 0.5)
        for (let v = 0.4; v < row.deep - 0.3; v += 0.5) {
          const [x, y] = onRow(row, u, -v)
          const hit = new T.Raycaster(new T.Vector3(x, 30, y), new T.Vector3(0, -1, 0)).intersectObject(
            group
          )[0]
          assert.ok(hit && hit.point.y > 6.2, `${id} is open at ${u.toFixed(1)}, ${v.toFixed(1)}`)
        }
    }
    disposeGroup(group)
  }
})

test('A walker reaches every front door from Abbey Walk', () => {
  const start: Vec2 = [1560.7, -179.3]
  const doors = Object.entries(homes).map(([id, { row, at, door }]): [string, Vec2] => [
    id,
    onRow(row, at[0] + door, 0.75),
  ])
  for (const [id, door] of [...doors, [corner, cornerDoor] as [string, Vec2]]) {
    assert.ok(streetClear(...door, 0.33), id + ' has a blocked door')
    const route = walkingRoute(start, door)
    const long = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    // Routes follow the lane. The last steps cross open paving.
    const last = route.at(-1)
    assert.ok(last && distance(last, door) < 2.2, `${id}: the way to ${door} ends at ${last}`)
    for (let t = 0; t <= 1; t += 0.1)
      assert.ok(
        streetClear(last[0] + (door[0] - last[0]) * t, last[1] + (door[1] - last[1]) * t, 0.33),
        id + ' has something in front of its door'
      )
    assert.ok(long < 1.35 * distance(start, door) + 8, `${id} is ${long.toFixed(0)} m away`)
  }
})

test('Fences, railings and lamps stop a walker, and homes are drawn once', () => {
  for (const line of [railing, ...fences])
    line.slice(1).forEach((b, i) => {
      const a = line[i]
      for (const t of [0.2, 0.5, 0.8])
        assert.ok(!streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.33), 'Open at ' + a)
    })
  for (const { at } of lamps) assert.ok(!streetClear(...at, 0.33))
  assert.equal(new Set(ids).size, 21)
  for (const id of plan.homes) assert.ok(homes[id], id)
})
