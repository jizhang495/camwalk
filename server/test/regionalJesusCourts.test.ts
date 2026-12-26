import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3, type Matrix4 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import gatehouse from '../../client/src/three/blocks/w161063724'
import hall from '../../client/src/three/blocks/w161063719'
import library from '../../client/src/three/blocks/w161063728'
import north from '../../client/src/three/blocks/w161063732'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { archAt, arcade, cloister, jesusSolids, walks } from '../../client/src/three/regional/jesusPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
/** Every corner of the sheets and the middle of every piece in map space, with the triangles they cost. */
function measure(model: BuildingDetail, b: Feature) {
  const k = new Kit('building'),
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
    assert.ok(h > 0)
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
/** How far the model may stand out over its outline: strings, sills, bays and stacks. */
function within(b: Feature, points: { p: Vector3 }[], margin: number) {
  const xs = b.points.map((p) => p[0]),
    zs = b.points.map((p) => p[1])
  for (const { p } of points)
    assert.ok(
      p.x > Math.min(...xs) - margin &&
        p.x < Math.max(...xs) + margin &&
        p.z > Math.min(...zs) - margin &&
        p.z < Math.max(...zs) + margin,
      b.id + ' leaves its outline at ' + p.toArray().map((v) => v.toFixed(1))
    )
}

test('The gate tower ends the Chimney with stepped battlements on all four sides', () => {
  const b = site(gatehouse.id),
    { triangles, points } = measure(gatehouse, b)
  assert.ok(triangles < 60000, triangles + ' triangles')
  assert.ok(streetClear(gatehouse.view[0], gatehouse.view[1], 0.45))
  // The roof of the lodge wing meets the slope of the library a little beyond the outline.
  within(b, points, 1.6)
  // Three merlons stand on the front and three towards the court.
  const tall = points.filter(({ p }) => p.y > 14.6 && p.y < 15).map(({ p }) => p.z)
  assert.ok(tall.some((z) => z > -562) && tall.some((z) => z < -569))
  assert.ok(Math.max(...points.map(({ p }) => p.y)) < 21.5)
})

test('The ranges behind the gate share one datum and stay inside their outlines', () => {
  for (const [model, limit, peak] of [
    [north, 40000, 15],
    [library, 40000, 15.2],
  ] as const) {
    const b = site(model.id),
      { triangles, points } = measure(model, b)
    assert.ok(triangles < limit, model.id + ' has ' + triangles + ' triangles')
    assert.ok(streetClear(model.view[0], model.view[1], 0.45), model.id + ' has a blocked view')
    within(b, points, 1.2)
    assert.ok(Math.max(...points.map(({ p }) => p.y)) < peak)
    assert.equal(model.partOf, gatehouse.id)
  }
})

test('The Hall carries its cupola and four open walks with every arch clear', () => {
  const { triangles, points } = measure(hall, site(hall.id))
  assert.ok(triangles < 60000, triangles + ' triangles')
  assert.ok(Math.max(...points.map(({ p }) => p.y)) < 17.5)
  assert.ok(points.some(({ p }) => p.y > 16))
  const inside = ({ points }: { points: Vec2[] }, [x, z]: Vec2) => {
    const turns = points.map(([a, b], i) => {
      const [c, d] = points[(i + 1) % points.length]
      return (c - a) * (z - b) - (d - b) * (x - a)
    })
    return turns.every((t) => t >= 0) || turns.every((t) => t <= 0)
  }
  const stopped = (p: Vec2) => jesusSolids.some((s) => inside(s, p))
  for (const { a, b, arches } of Object.values(walks)) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      out: Vec2 = [(b[1] - a[1]) / w, -(b[0] - a[0]) / w]
    const at = (x: number): Vec2 => [
      a[0] + ((b[0] - a[0]) * x) / w + (out[0] * arcade.thick) / 2,
      a[1] + ((b[1] - a[1]) * x) / w + (out[1] * arcade.thick) / 2,
    ]
    for (let i = 0; i < arches; i++) {
      const x = archAt(w, arches, i)
      for (const s of [-0.8, 0, 0.8]) assert.ok(!stopped(at(x + s)), 'an arch is blocked')
      assert.ok(stopped(at(x + arcade.half + 0.2)), 'a pier is missing')
    }
  }
  assert.ok(!stopped([(cloister[0][0] + cloister[2][0]) / 2, (cloister[0][1] + cloister[2][1]) / 2]))
})
