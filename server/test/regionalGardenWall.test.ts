import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Ray, Triangle, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import { brickWall, weathered } from '../../client/src/three/regional/newHallRanges'
import { gardenWall } from '../../client/src/three/regional/placeParts'
import { walls } from '../../client/src/three/regional/places/plans/newHallForecourt'
import { rails } from '../../client/src/three/regional/places/plans/stPetersTerrace'

const brick = 'stock:#ab8364',
  stone = 'stone:#bfa789'

class Wall extends Kit {
  mesh: Triangle[] = []
  top: Triangle[] = []
  cap = stone
  boxes = 0
  cylinders = 0
  override cyl() {
    this.cylinders++
  }
  override box() {
    this.boxes++
  }
  override tri(...[a, b, c, tint, uv]: Parameters<Kit['tri']>) {
    const triangle = new Triangle(new Vector3(...a), new Vector3(...b), new Vector3(...c))
    assert.ok(triangle.getArea() > 1e-10, 'flat or invalid triangle')
    this.mesh.push(triangle)
    const normal = triangle.getNormal(new Vector3())
    if (normal.y > 0.5) {
      assert.equal(tint, this.cap, 'hidden brick face under the coping')
      this.top.push(triangle)
    }
    if (Math.abs(normal.y) < 1e-8) {
      assert.ok(uv, 'vertical surfaces need metric UVs')
      const [[u, v], [s, t], [x, y]] = uv
      const area = Math.abs((s - u) * (y - v) - (x - u) * (t - v)) / 2
      assert.ok(Math.abs(triangle.getArea() - area) < 1e-8, 'stretched brick or coping')
    }
  }
  surface(x: number, z: number) {
    const ray = new Ray(new Vector3(x, 100, z), new Vector3(0, -1, 0))
    for (const { a, b, c } of this.top) {
      const hit = ray.intersectTriangle(a, b, c, true, new Vector3())
      if (hit) return hit.y
    }
    assert.fail('Coping missing at ' + [x, z])
  }
}

// Every edge must have exactly one opposite, including the two overhangs,
// the underside and the returns at open ends.
function closed(k: Wall, line: Vec2[]) {
  let count = 0
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i],
      [a, b] = line[i - 1]
    count += Math.max(1, Math.round(Math.hypot(x - a, z - b) / 3))
  }
  assert.ok(k.mesh.length > 0 && k.mesh.length <= 24 * count, 'budget of two boxes per span')
  const edges = new Set<string>()
  for (const { a, b, c } of k.mesh) {
    const corners = [a, b, c].map((p) => p.toArray().join(','))
    corners.forEach((p, i) => {
      const edge = p + ' ' + corners[(i + 1) % 3]
      assert.ok(!edges.has(edge), 'duplicate face at ' + edge)
      edges.add(edge)
    })
  }
  for (const edge of edges) assert.ok(edges.has(edge.split(' ').reverse().join(' ')), 'open edge ' + edge)
}

function draw(line: Vec2[]) {
  const k = new Wall('building')
  gardenWall(k, line, 0.62, brick, stone)
  closed(k, line)
  return k
}

test('Both hands of a garden corner have continuous coping without overlap', () => {
  for (const s of [-1, 1]) {
    const k = draw([
      [0, 0],
      [3, 0],
      [3, 3 * s],
    ])
    assert.ok(Math.abs(k.surface(3.12, -0.11 * s) - 0.68) < 1e-8)
    const area = k.top.reduce((n, t) => n + t.getArea(), 0)
    assert.ok(Math.abs(area - 6 * 0.28) < 1e-8, 'area of the mitred coping')
  }
})

test('Acute, short, repeated and closed garden bends keep their caps upright', () => {
  const a: Vec2 = [0, 0],
    b: Vec2 = [3, 0]
  const paths: [line: Vec2[], spans: number][] = [
    [[a, b, b, [3.001, 0.001], [2, 0.2]], 2],
    [[a, b, [3.1, 0.05], [3, 0.2]], 3],
    [[a, b, [3, 2], [0, 2], a], 4],
  ]
  for (const [line, spans] of paths)
    for (const path of [line, [...line].reverse()]) {
      const k = draw(path)
      assert.equal(k.top.length, 2 * spans)
      for (const p of k.mesh.flatMap((t) => [t.a, t.b, t.c]))
        assert.ok(line.some(([x, z]) => Math.hypot(x - p.x, z - p.z) <= 0.210001))
    }
  const k = new Wall()
  gardenWall(k, [a, a, [0.001, 0]], 0.62, brick)
  assert.equal(k.boxes, 0)
  gardenWall(k, [a, b], 0.62, brick)
  assert.equal(k.boxes, 2)
  gardenWall(k, [a, b, a], 0.62, brick)
  assert.equal(k.boxes, 4)
})

test("The wall under St Peter's Terrace railings follows the terrain on both turns", () => {
  const k = new Wall()
  const line = rails[1]
  gardenWall(k, line, 0.62, brick, stone, 0.35)
  closed(k, line)
  for (const [x, z] of line.slice(1, -1)) {
    const y = k.surface(x, z)
    assert.ok(Math.abs(y - k.ground(x, z) - 0.68) < 1e-6)
  }
})

test('New Hall concrete coping meets the white brick turns without overlapping posts', () => {
  for (const { line, height } of walls) {
    const k = new Wall()
    k.cap = weathered
    brickWall(k, line, height)
    closed(k, line)
    assert.equal(k.cylinders, 0)
    for (const [x, z] of line.slice(1, -1))
      assert.ok(Math.abs(k.surface(x, z) - k.ground(x, z) - height - 0.06) < 1e-6)
  }
})
