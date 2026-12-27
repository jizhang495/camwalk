import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import { reduceBuilding } from '../../tools/horizon/building'
import { reduceSilhouette } from '../../tools/horizon/silhouette'
import type { Point, RGB, TriangleSink } from '../../tools/horizon/types'

type Face = { points: Point[]; colour: RGB; projection: number }
function bake(k: Kit, b: Feature, full = false) {
  const faces: Face[] = []
  const receive: TriangleSink = (a, b, c, colour) => {
    assert([...a, ...b, ...c, ...colour].every(Number.isFinite))
    const projection = Math.abs((b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])) / 2
    faces.push({ points: [a, b, c], colour, projection })
  }
  if (full) reduceBuilding(k, b.id, 1.8, receive)
  else reduceSilhouette(k, b, 1.8, receive)
  return faces
}
const area = (faces: Face[]) => faces.reduce((sum, f) => sum + f.projection, 0)
const close = (a: number, b: number) => assert(Math.abs(a - b) < 1e-5, a + ' ≠ ' + b)

const yaw = 0.63,
  cos = Math.cos(yaw),
  sin = Math.sin(yaw)
const site: Feature = {
  id: 'terrace',
  tags: { building: 'house' },
  points: [
    [-6, -4],
    [0, -4],
    [6, -4],
    [6, 4],
    [-6, 4],
  ].map(([x, z]) => [130 + x * cos + z * sin, 55 + z * cos - x * sin]),
}
function house() {
  const k = new Kit()
  k.at(130, 7, 55, yaw, () => {
    k.box(0, 3, 0, 12, 6, 8, 'stock:#fff9eb')
    for (const side of [-1, 1]) {
      const a: Point = [-6, 6, 4 * side],
        b: Point = [6, 6, 4 * side]
      k.tri(a, b, [6, 9, 0], 'slate:#bcbcbc')
      k.tri(a, [6, 9, 0], [-6, 9, 0], 'slate:#bcbcbc')
      k.tri([6 * side, 6, -4], [6 * side, 6, 4], [6 * side, 9, 0], 'stock:#fff9eb')
    }
    for (const x of [-4, 0, 4]) k.box(x, 3, 4.02, 2.7, 4, 0.03, 'glass:#2c3945')
    for (let i = 0; i < 8; i++) k.box(i - 3.5, 2, 0, 0.4, 4, 3, 'matte:#888888')
  })
  return k
}

test('A rotated terrace keeps its surveyed eaves, gable ends and subdued glazed frontage', () => {
  const k = house(),
    coarse = bake(k, site)
  assert(coarse.length <= 25 && coarse.length < bake(k, site, true).length / 2)
  close(area(coarse), 96)
  const vertices = coarse.flatMap((f) => f.points)
  for (const side of [-1, 1]) {
    const x = 130 + side * 6 * cos,
      z = 55 - side * 6 * sin
    assert(vertices.some((p) => Math.hypot(p[0] - x, p[1] - 16, p[2] - z) < 1e-5))
    for (const dz of [-4, 4])
      assert(vertices.some((p) => Math.hypot(p[0] - x - dz * sin, p[1] - 13, p[2] - z - dz * cos) < 1e-5))
  }
  const wall = (side: number) =>
    coarse.find((f) =>
      f.points.every(([x, , z]) => Math.abs((x - 130) * sin + (z - 55) * cos - 4 * side) < 1e-5)
    )!
  assert(wall(1).colour[0] < wall(-1).colour[0] * 0.85)
  close(Math.min(...vertices.map((p) => p[1])), 7)
  assert.deepEqual(bake(k, site), coarse)
})

test('A projecting chimney stays distinct above the measured ridge', () => {
  const k = house()
  k.at(130, 7, 55, yaw, () => k.box(3, 9.2, 0, 0.69, 2, 0.82, 'brick:#ce8c79'))
  const out = bake(k, site)
  assert(out.length <= 30)
  const stack = out.flatMap((f) => f.points).filter((p) => p[1] > 16.01)
  assert(stack.length > 0)
  const source = bake(k, site, true)
    .flatMap((f) => f.points)
    .filter((p) => p[1] > 16.01)
  assert.deepEqual(stack, source)
  for (const [, y] of stack) close(y, 17.2)
})

test('An inner court stays open, with the surveyed walls at its rim', () => {
  const k = new Kit()
  const ring = (r: number): Vec2[] => [
    [-r, -r],
    [r, -r],
    [r, r],
    [-r, r],
  ]
  const b: Feature = { id: 'court', tags: {}, points: ring(10), holes: [ring(4)] }
  const [outer, hole] = [ring(10), ring(4)].map((row) => row.map((p) => new Vector2(...p)))
  const points = [...outer, ...hole].map((p): Point => [p.x, 8, p.y])
  for (const [i, j, l] of ShapeUtils.triangulateShape(outer, [hole]))
    k.tri(points[i], points[j], points[l], 'slate:#aaaaaa')
  for (const r of [4, 10])
    for (const side of [-1, 1]) {
      k.box(0, 4, r * side, 2 * r, 8, 0.12, 'stone:#fafafa')
      k.box(r * side, 4, 0, 0.12, 8, 2 * r, 'stone:#fafafa')
    }
  for (let i = -7; i < 8; i++) k.box(i, 2, 7, 0.4, 4, 2, 'stock:#f3ceba')
  const out = bake(k, b)
  close(area(out), 336)
  assert.equal(out.length, 24)
  assert.equal(
    out.filter((f) => f.points.every(([x, , z]) => Math.max(Math.abs(x), Math.abs(z)) === 4)).length,
    8
  )
})

test('Station, chapel and tower painters retain the full distant architecture', () => {
  const k = house()
  const landmarks: Feature[] = [
    { ...site, id: 'w5639400' },
    { ...site, tags: { building: 'chapel' } },
    { ...site, tags: { name: 'College Chapel', building: 'university' } },
    { ...site, tags: { man_made: 'tower' } },
  ]
  for (const b of landmarks) assert.deepEqual(bake(k, b), bake(k, b, true))
  k.cyl(130, 28, 55, 0, 2, 34, 'metal:#60666e')
  assert.deepEqual(bake(k, site), bake(k, site, true))
})

test('A duplicate or unpainted outline contributes no invented mass', () => {
  assert.deepEqual(bake(new Kit(), site), [])
})
