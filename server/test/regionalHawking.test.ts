import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3, type Matrix4 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import lodge from '../../client/src/three/blocks/w137040675'
import hawking from '../../client/src/three/blocks/w26378100'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
/** Corners of every sheet and the middle of every piece in map space, with the triangles they cost. */
function measure(model: BuildingDetail, b: Feature, scope: 'building' | 'district' = 'building') {
  const k = new Kit(scope),
    points: { p: Vector3; tint: string }[] = []
  let triangles = 0
  const add = (x: number, y: number, z: number, tint: string) => {
    const p = new Vector3(x, y, z).applyMatrix4((k as unknown as { base: Matrix4 }).base)
    assert.ok(p.toArray().every(Number.isFinite), model.id + ' has a broken coordinate')
    points.push({ p, tint })
  }
  k.box = (x, y, z, w, h, d, tint) => {
    assert.ok(Math.min(w, h, d) > 0, model.id + ' has an empty box of ' + tint)
    triangles += 12
    add(x, y, z, tint)
  }
  k.cyl = (x, y, z, _a, _b, h, tint, sides = 12) => {
    assert.ok(h > 0, model.id + ' has an empty cylinder of ' + tint)
    triangles += 4 * sides
    add(x, y, z, tint)
  }
  k.rod = (x, y, z, u, v, w, _r, tint, sides = 8) => {
    triangles += 4 * sides
    add((x + u) / 2, (y + v) / 2, (z + w) / 2, tint)
  }
  k.ball = (x, y, z, _a, _b, _c, tint) => {
    triangles += 80
    add(x, y, z, tint)
  }
  k.tri = (p, q, r, tint) => {
    triangles++
    for (const c of [p, q, r]) add(...c, tint)
  }
  assert.equal(model.mass!(k, b), true)
  return { triangles, points }
}

test('The Hawking Building and its lodge stay on their outlines and within the budget', () => {
  for (const [model, budget, margin, top] of [
    [hawking, 60000, 0.9, 17],
    [lodge, 25000, 1.8, 7.1],
  ] as [BuildingDetail, number, number, number][]) {
    const b = site(model.id),
      { triangles, points } = measure(model, b)
    assert.ok(triangles < budget, model.id + ' costs ' + triangles + ' triangles')
    const xs = b.points.map((p) => p[0]),
      zs = b.points.map((p) => p[1])
    for (const { p } of points)
      assert.ok(
        p.x > Math.min(...xs) - margin &&
          p.x < Math.max(...xs) + margin &&
          p.z > Math.min(...zs) - margin &&
          p.z < Math.max(...zs) + margin,
        model.id + ' leaves its outline at ' + p.toArray().map((v) => v.toFixed(1))
      )
    const high = Math.max(...points.map(({ p }) => p.y))
    assert.ok(high > top - 1.2 && high < top, model.id + ' is ' + high + ' m high')
  }
  // In the walk the grounds of the college come with the building.
  const walk = measure(hawking, site(hawking.id), 'district').triangles
  assert.ok(walk < 90000, 'With its grounds it costs ' + walk + ' triangles')
})

test('The walls, trees and tables leave the college paths and doors free', () => {
  for (const id of ['w137040696', 'w137040723']) {
    const line = region.roads.find((r) => r.id === id)!.points
    line.slice(1).forEach((b, i) => {
      const a = line[i],
        n = Math.ceil(distance(a, b) / 0.4)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        if (distance(p, line[0]) < 1 || distance(p, line[line.length - 1]) < 1) continue
        assert.ok(streetClear(...p, 0.3), id + ' is blocked at ' + p.map((v) => v.toFixed(1)))
      }
    })
  }
  for (const m of [hawking, lodge])
    assert.ok(streetClear(m.view[0], m.view[1], 0.45), m.id + ' has no room to stand')
  // From the path in the east to the north stair, the main entrance and the terrace.
  const from: Vec2 = [-509.6, 160]
  for (const [to, limit] of [
    [[-512.6, 159.7], 8],
    [[-510.6, 174.6], 22],
    [[-522.3, 194.6], 90],
  ] as [Vec2, number][]) {
    const route = walkingRoute(from, to)
    const long = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    assert.ok(route.length > 1 && long < limit, 'route to ' + to + ' takes ' + long.toFixed(1) + ' m')
  }
})
