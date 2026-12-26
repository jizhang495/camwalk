import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { places } from '../../client/src/three/regional/places'
import grounds from '../../client/src/three/regional/places/westRoadGrounds'
import plan, * as parts from '../../client/src/three/regional/places/plans/westRoadGrounds'
import { forty, onMap, thirtyEight } from '../../client/src/three/regional/westRoadHousesPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const apart = ([x, z]: Vec2, [u, v]: Vec2) => Math.hypot(x - u, z - v)

test('The grounds round West Road Concert Hall are finite, light and inside their bounds', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const k = new Kit()
  for (const _ of grounds.paint(k)) continue
  const group = k.finish()
  let faces = 0
  group.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    const { index, attributes } = o.geometry as T.BufferGeometry
    assert.ok(attributes.position.array.every(Number.isFinite), o.name)
    faces += ((index?.count ?? attributes.position.count) / 3) * (o instanceof T.InstancedMesh ? o.count : 1)
  })
  assert.ok(faces < 60_000, `${faces} triangles`)
  const { min, max } = new T.Box3().setFromObject(group),
    [left, back, right, forward] = places.get('westRoadGrounds')!.bounds!
  const gaps = [min.x - left, min.z - back, right - max.x, forward - max.z]
  assert.ok(
    gaps.every((gap) => gap >= 0 && gap < 4),
    [min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join(', ')
  )
})

test('Trees, cars and hedges leave the mapped ways open', () => {
  for (const id of [
    'w112682550',
    'w138996708',
    'w138996712',
    'w138996719',
    'w138996720',
    'w138996729',
    'w138996731',
    'w138996733',
    'w138996736',
    'w139002987',
    'w132558194',
  ]) {
    const { points } = region.roads.find((f) => f.id === id)!
    points.slice(1).forEach((b, i) => {
      const n = Math.ceil(apart(points[i], b))
      for (let j = 0; j <= n; j++) {
        const [x, z] = [0, 1].map((m) => points[i][m] + ((b[m] - points[i][m]) * j) / n)
        for (const [a, c, , crown] of plan.trees)
          assert.ok(apart([x, z], [a, c]) > 0.9, `${id} ${a},${c} ${crown}`)
        for (const [name, ring] of plan.solids)
          for (const p of ring) assert.ok(apart([x, z], p) > 0.7, `${id} ${name}`)
      }
    })
  }
})

test('Walkers reach the doors and go round what stands outside', () => {
  for (const [name, from, to] of [
    ['door of 40 Grange Road', [-825.6, 226.5], onMap(forty)(-3.9, -6.8)],
    ['north side of 38 Grange Road', [-825.6, 226.5], onMap(thirtyEight)(1, -7.2)],
    ['cloister', [-825.6, 226.5], [-797, 226.2]],
    ['library', [-825.6, 226.5], [-807.7, 207.6]],
    ['yard of the hall', [-728.2, 152], [-714.6, 162.8]],
    ['17 West Road', [-728.2, 152], [-703.6, 235.8]],
    ['canopy of the hall', [-661.1, 145], [-670.5, 170]],
  ] as [string, Vec2, Vec2][]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length > 1, name + ' has no route')
    assert.ok(apart(route.at(-1)!, to) < 1.6, `${name}: ends ${apart(route.at(-1)!, to).toFixed(1)} m short`)
  }
  for (const [at] of [...parts.cars, ...parts.lamps]) assert.ok(!streetClear(...at, 0.33), at.join())
  for (const [name, line] of [...parts.hedges, ['fence', parts.fence], ['railing', parts.railing]] as [
    string,
    Vec2[],
  ][])
    line.slice(1).forEach((b, i) => {
      const [[a, c], [x, z]] = [line[i], b],
        [u, v] = [(a + x) / 2, (c + z) / 2],
        d = apart([a, c], [x, z])
      const side = ([(z - c) / d, (a - x) / d] as const).map((n) => n * 1.2)
      assert.ok(
        crossesWall([u - side[0], v - side[1]], [u + side[0], v + side[1]]) || !streetClear(u, v, 0.33),
        name
      )
    })
  // The boxes of the walled store meet the drawn walls on the north and the east.
  const inStore = plan.solids.find(([name]) => name === 'store')![1]
  assert.ok(!streetClear((inStore[0][0] + inStore[2][0]) / 2, (inStore[0][1] + inStore[2][1]) / 2, 0.33))
})
