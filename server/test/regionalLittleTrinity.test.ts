import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import shop from '../../client/src/three/blocks/w103654295'
import terrace, { house, upperLights } from '../../client/src/three/blocks/w103654296'
import trinity from '../../client/src/three/blocks/w112080980'
import { Kit } from '../../client/src/three/kit'
import { gateBorder } from '../../client/src/three/regional/gardenBorder'
import { sidneyMarquee } from '../../client/src/three/regional/gardenMarquee'
import {
  axisU,
  gardenWalls,
  gateHalf,
  inGarden,
  littleTrinitySolids,
  lowWalls,
  onFront,
} from '../../client/src/three/regional/littleTrinityPlan'
import { scenery } from '../../client/src/three/regional/scenery'
import { length, nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

/** Paint a model and keep its flat faces in map metres. */
function capture(paint: (k: Kit, b: Feature) => unknown, id: string, scope: 'building' | 'district') {
  const k = new Kit(scope),
    base = () => (k as unknown as { base: Matrix4 }).base
  const faces: { points: Vector3[]; normal: Vector3; tint: string }[] = [],
    signs: string[] = []
  let count = 0
  k.place = (_level, draw) => draw()
  k.tri = (a, b, c, tint) => {
    count++
    const points = [a, b, c].map((v) => new Vector3(...v).applyMatrix4(base()))
    assert.ok(
      points.every((v) => v.toArray().every(Number.isFinite)),
      tint
    )
    const normal = points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0]))
    faces.push({ points, normal: normal.normalize(), tint })
  }
  k.box = (x, y, z, w, h, d, tint) => {
    count += 12
    assert.ok([x, y, z].every(Number.isFinite) && Math.min(w, h, d) > 0, tint + ' ' + [x, y, z, w, h, d])
  }
  k.cyl = (x, y, z, a, b, h, tint, sides = 12) => {
    count += sides * 4
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0, tint)
  }
  k.rod = (x, y, z, u, v, w, r, tint, sides = 8) => {
    count += sides * 4
    assert.ok(r > 0 && Math.hypot(u - x, v - y, w - z) > 0, tint)
  }
  k.ball = () => (count += 80)
  k.sign = (_x, _y, _z, _w, _h, text) => signs.push(text)
  paint(k, site(id))
  return { faces, signs, count }
}

test('The garden walls close the plot and leave both pavements free', () => {
  // Side walls, low walls, piers and the shut gate leave no gap for a walker.
  const [left, right] = lowWalls
  assert.ok(Math.abs(left[1] - (axisU - gateHalf)) < 0.01 && Math.abs(right[0] - (axisU + gateHalf)) < 0.01)
  for (const { line } of gardenWalls.slice(0, 2)) assert.ok(line.length >= 2)
  const probe = (u: number, v: number) => streetClear(...inGarden(u, v), 0.3)
  assert.ok(!probe(axisU, 22.2))
  for (const v of [2, 6, 12, 16, 20]) {
    const walls = [-1, 1].map((s) => {
      for (let d = 0; d < 9; d += 0.1) if (!probe(axisU + s * d, v)) return d
      return 9
    })
    assert.ok(
      walls.every((d) => d < 8.5),
      'open side at ' + v
    )
  }
  // Park Street and Jesus Lane keep their carriageways and 1.1 m beside them.
  const roads = region.roads.filter((r) => r.id === 'w3992990' || r.id === 'w53580498')
  assert.equal(roads.length, 2)
  for (const s of littleTrinitySolids) {
    if (/bollard/.test(s.id)) continue
    const gap = Math.min(
      ...roads.flatMap((r) =>
        r.points.slice(1).map((q, i) => Math.sqrt(nearest(...s.centre, r.points[i], q)) - roadWidth(r) / 2)
      )
    )
    assert.ok(gap > 0.8, s.id + ' ' + gap.toFixed(2))
  }
})

test('Little Trinity, No. 18 and the terrace are complete, with roofs that face the sky', () => {
  for (const [model, most, tint] of [
    [trinity, 60000, /^slate:/],
    [shop, 25000, /^#6c6d6e|^glass:#7f/],
    [terrace, 25000, /^slate:/],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const { faces, count, signs } = capture((k, b) => assert.equal(model.mass!(k, b), true), model.id, scope)
      assert.ok(count < most, model.name + ' ' + count)
      const roof = faces.filter((f) => tint.test(f.tint))
      assert.ok(roof.length > 3, model.name)
      for (const f of roof) assert.ok(f.normal.y > 0.15, model.name + ' ' + f.points.map((v) => v.toArray()))
      if (model === shop) assert.deepEqual(signs, [])
    }
})

test('Nos. 19 to 22 are five equal houses round the bend of the lane', () => {
  const p = site(terrace.id).points
  const front = length(p[0], p[1]) + length(p[1], p[2])
  assert.ok(Math.abs(front - 5 * house) < 0.05)
  assert.equal(upperLights.length, 20)
  // Each sash keeps a pier beside it, at the bend as well.
  const row = upperLights.filter((o) => o.sill < 5)
  for (let i = 1; i < row.length; i++) assert.ok(row[i].x - row[i - 1].x > row[i].w + 1.5)
  const bend = length(p[0], p[1])
  assert.ok(upperLights.every((o) => Math.abs(o.x - bend) > o.w / 2 + 0.2))
  for (const [s, i] of [
    [0, 0],
    [bend, 1],
    [front, 2],
  ])
    assert.ok(length(onFront(s, 0), p[i] as Vec2) < 0.02)
})

test('The three houses have clear cameras. The marquee and the shrubs have no pin', () => {
  for (const m of [trinity, shop, terrace]) assert.ok(streetClear(m.view[0], m.view[1], 0.36), m.name)
  for (const [t, most] of [
    [sidneyMarquee, 1000],
    [gateBorder, 5000],
  ] as const) {
    assert.equal(scenery.get(t.id), t.paint)
    const { count, faces, signs } = capture(t.paint, t.id, 'district')
    assert.ok(count < most, t.id + ' ' + count)
    assert.deepEqual(signs, [])
    assert.ok(faces.filter((f) => f.normal.y > 0.5).length >= 4)
  }
})
