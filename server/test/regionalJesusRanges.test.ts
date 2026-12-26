import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3, type Matrix4 } from 'three'
import type { Feature } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import horder from '../../client/src/three/blocks/w161063739'
import carpenter from '../../client/src/three/blocks/w161063746'
import offices from '../../client/src/three/blocks/w161063751'
import waterhouse from '../../client/src/three/blocks/w161063754'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { jesusCourtSolids, screen } from '../../client/src/three/regional/jesusCourtsPlan'
import { regionalWalls } from '../../client/src/three/regional/regionalWalls'
import { streetClear } from '../../client/src/three/streetPlan'

/** Corners of all sheets and middles of all pieces over the foundation, with the triangles they cost. */
function measure(model: BuildingDetail) {
  const b: Feature = region.buildings.find((x) => x.id === model.id)!,
    k = new Kit('building'),
    points: Vector3[] = []
  let triangles = 0
  const add = (cost: number, ...at: [number, number, number][]) => {
    triangles += cost
    for (const p of at) {
      const v = new Vector3(...p).applyMatrix4((k as unknown as { base: Matrix4 }).base)
      assert.ok(v.toArray().every(Number.isFinite), model.id + ' has a broken coordinate')
      points.push(v)
    }
  }
  k.box = (x, y, z, w, h, d, tint) => {
    assert.ok(Math.min(w, h, d) > 0, model.id + ' has an empty box of ' + tint)
    add(12, [x, y, z])
  }
  k.cyl = (x, y, z, _a, _b, _h, _tint, sides = 12) => add(4 * sides, [x, y, z])
  k.rod = (x, y, z, u, v, w, _r, _tint, sides = 8) => add(4 * sides, [x, y, z], [u, v, w])
  k.ball = (x, y, z) => add(80, [x, y, z])
  k.tri = (p, q, r) => add(1, p, q, r)
  assert.equal(model.mass!(k, b), true)
  const xs = b.points.map((p) => p[0]),
    zs = b.points.map((p) => p[1]),
    margin = 1.4
  for (const p of points)
    assert.ok(
      p.x > Math.min(...xs) - margin &&
        p.x < Math.max(...xs) + margin &&
        p.z > Math.min(...zs) - margin &&
        p.z < Math.max(...zs) + margin,
      model.id + ' leaves its outline at ' + p.toArray().map((v) => v.toFixed(1))
    )
  return { triangles, top: Math.max(...points.map((p) => p.y)) + foundationLevel(b), points }
}

test('The younger courts of Jesus College keep to their outlines and heights', () => {
  // Highest point above the sea: merlons of the gate tower, vane of the turret, stacks and copper roof.
  const set: [BuildingDetail, number, number][] = [
    [carpenter, 60000, 19.8],
    [waterhouse, 40000, 26],
    [horder, 25000, 17.5],
    [offices, 25000, 9.6],
  ]
  for (const [model, limit, top] of set) {
    const m = measure(model)
    assert.ok(m.triangles < limit, `${model.id} has ${m.triangles} triangles`)
    assert.ok(Math.abs(m.top - top) < 1, `${model.id} reaches ${m.top.toFixed(1)} m`)
    assert.ok(streetClear(model.view[0], model.view[1], 0.45), model.id + ' has its camera in a wall')
  }
})

test('The iron screen shuts the lawn and leaves the footpath and the service yard open', () => {
  assert.ok(jesusCourtSolids.every((s) => regionalWalls.includes(s)))
  // Footpath at the east end, service yard, and the walk along the north side of the court.
  for (const z of [-643, -639, -635, -631, -627]) assert.ok(streetClear(515.25, z, 0.45), 'footpath at ' + z)
  for (const [x, z] of [
    [477.5, -637.5],
    [468, -637],
    [463, -630.4],
    [490, -627],
    // Way to the passage under the Waterhouse tower, past the smaller spruce.
    [422.4, -654.8],
    [423.2, -658],
  ])
    assert.ok(streetClear(x, z, 0.45), 'way at ' + [x, z])
  const middle = (screen.gate[0] + screen.gate[1]) / 2
  for (const x of [484, screen.gate[0], middle, 500, screen.to])
    assert.ok(!streetClear(x, screen.z, 0.3), 'screen at ' + x)
})
