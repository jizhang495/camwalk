import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3, type Matrix4 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import chapel from '../../client/src/three/blocks/w161063775'
import lodge from '../../client/src/three/blocks/w161063781'
import range from '../../client/src/three/blocks/w161063735'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { passage, rangeStack, rangeWall, wayHole } from '../../client/src/three/regional/jesusRange'
import { streetClear } from '../../client/src/three/streetPlan'

type Face = { p: Vector3[]; tint: string; up: number }
/** Sheets in map space, with everything else counted as triangles. */
function measure(model: BuildingDetail) {
  const site = region.buildings.find((b) => b.id === model.id)!,
    k = new Kit('building'),
    faces: Face[] = [],
    pieces: { p: Vector3; tint: string }[] = []
  let triangles = 0
  const at = (x: number, y: number, z: number) =>
    new Vector3(x, y, z).applyMatrix4((k as unknown as { base: Matrix4 }).base)
  const add = (x: number, y: number, z: number, tint: string, cost: number) => {
    triangles += cost
    pieces.push({ p: at(x, y, z), tint })
  }
  k.box = (x, y, z, w, h, d, tint) => {
    assert.ok(Math.min(w, h, d) > 0, `${model.id} has an empty box of ${tint}`)
    add(x, y, z, tint, 12)
  }
  k.cyl = (x, y, z, _a, _b, h, tint, sides = 12) => {
    assert.ok(h > 0)
    add(x, y, z, tint, 4 * sides)
  }
  k.rod = (x, y, z, u, v, w, _r, tint, sides = 8) => add((x + u) / 2, (y + v) / 2, (z + w) / 2, tint, 4 * sides)
  k.ball = (x, y, z, _a, _b, _c, tint) => add(x, y, z, tint, 80)
  k.tri = (a, b, c, tint) => {
    triangles++
    const p = [a, b, c].map((v) => at(...v)),
      n = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0]))
    faces.push({ p, tint, up: n.y / (n.length() || 1) })
  }
  assert.equal(model.mass!(k, site), true)
  for (const { p } of pieces) assert.ok(p.toArray().every(Number.isFinite), model.id)
  for (const f of faces) for (const p of f.p) assert.ok(p.toArray().every(Number.isFinite), model.id)
  return { site, triangles, faces, pieces }
}

test('The chapel has its tower, steep roof and narrow south transept at the surveyed heights', () => {
  const { faces, pieces, triangles } = measure(chapel)
  assert.ok(triangles < 60000, `${triangles} triangles`)
  // Slates face the sky and reach the ridge.
  const slates = faces.filter((f) => f.tint.startsWith('slate:'))
  assert.ok(slates.every((f) => f.up > 0.4))
  assert.equal(Math.max(...slates.flatMap((f) => f.p.map((p) => p.y))), 16.5)
  const stone = pieces.filter(({ tint }) => tint.startsWith('portland:'))
  // Merlons stand on all four sides of the crossing and nowhere else.
  const high = stone.filter(({ p }) => p.y > 23.5)
  assert.ok(high.length >= 40)
  assert.ok(high.every(({ p }) => p.x > 447 && p.x < 458.5 && p.z > -562 && p.z < -550.5))
  // Nothing tall stands on the planted strip beside the transept.
  assert.ok(
    ![...pieces, ...faces.flatMap((f) => f.p.map((p) => ({ p })))].some(
      ({ p }) => p.x > 458 && p.x < 462 && p.z > -550 && p.y > 3
    )
  )
})

test('The garden front and the long range keep to the parapet of the college and to their cost', () => {
  for (const [model, limit] of [
    [lodge, 25000],
    [range, 60000],
  ] as const) {
    const { triangles, faces } = measure(model)
    assert.ok(triangles < limit, `${model.id}: ${triangles} triangles`)
    const slates = faces.filter((f) => f.tint.startsWith('slate:'))
    assert.ok(slates.length >= 4 && slates.every((f) => f.up > 0.8), model.id)
    const walls = faces.filter(
      (f) => f.tint.startsWith('stock:') && f.tint !== rangeStack && Math.abs(f.up) < 0.01
    )
    const top = Math.max(...walls.flatMap((f) => f.p.map((p) => p.y)))
    assert.ok(top > 10.4 && top < 11.6, `${model.id} rises to ${top}`)
  }
  for (const model of [chapel, lodge, range])
    assert.ok(streetClear(model.view[0], model.view[1], 0.45), model.id)
})

test('A passage through the range stands open', () => {
  const k = new Kit('building'),
    way = { x: 5, half: 1.12, spring: 2.02, rise: 0.62 },
    top: Vec2[] = [
      [0, 9],
      [10, 9],
    ]
  const blocks: number[] = []
  const at = (v: number[]) => new Vector3(...v).applyMatrix4((k as unknown as { base: Matrix4 }).base).toArray()
  k.box = (x, y, z, w, h) => {
    const p = at([x, y, z])
    if (Math.abs(p[0] - way.x) < w / 2 && Math.abs(p[1] - 1.2) < h / 2) blocks.push(p[2])
  }
  k.tri = (...corners) => {
    const [a, b, c] = corners.slice(0, 3).map((v) => at(v as number[]))
    // A face of the wall across the opening would shut it.
    const xs = [a[0], b[0], c[0]],
      ys = [a[1], b[1], c[1]],
      flat = Math.abs(a[2] - b[2]) + Math.abs(a[2] - c[2]) < 1e-6
    assert.ok(
      !(flat && Math.min(...xs) < 4.5 && Math.max(...xs) > 5.5 && Math.min(...ys) < 1 && Math.max(...ys) > 1.4)
    )
  }
  rangeWall(k, 10, -0.1, top, 'stock:#ffffff', [], [wayHole(way, -0.1, 0.02)])
  passage(k, way, -0.1, 0.02, 'stock:#ffffff', { half: 1.4, high: 2.95, wall: 'plaster:#ffffff' })
  assert.deepEqual(blocks, [])
})
