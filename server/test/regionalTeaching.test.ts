import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import institute from '../../client/src/three/blocks/w26987089'
import { Kit } from '../../client/src/three/kit'
import {
  birches,
  block,
  boards,
  bridge,
  criminology,
  criminologyRing,
  garden,
  gravel,
  hall,
  inGarden,
  inHall,
  inner,
  lectures,
  pavilion,
  pool,
  terraceLevel,
  tower,
  wayColumns,
  wayFloors,
} from '../../client/src/three/regional/teachingPlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const outline = (id: string) => region.buildings.find((b) => b.id === id)!.points
const near = (a: Vec2, ring: Vec2[]) => Math.min(...ring.map((b) => Math.hypot(a[0] - b[0], a[1] - b[1])))
const nearWall = (a: Vec2, ring: Vec2[]) =>
  Math.sqrt(Math.min(...ring.map((b, i) => nearest(a[0], a[1], b, ring[(i + 1) % ring.length]))))

test('the institute and the lecture block stand on their mapped walls', () => {
  const institute = outline(criminology),
    ground = outline(lectures)
  for (const [u, v] of [
    [block.east, block.north],
    [block.east, block.south],
    [0, block.south],
    [0, block.north],
  ])
    assert.ok(near(inGarden(u, v), institute) < 0.3, `institute ${u},${v}`)
  for (const [u, v] of [
    [inner, 0],
    [hall.long, 0],
    [hall.long, hall.deep],
    [inner, hall.deep],
    [tower.west, -tower.out],
    [tower.east, -tower.out],
  ])
    assert.ok(near(inHall(u, v), ground) < 0.4, `hall ${u},${v}`)
  // The white box is smaller than the map draws it, against the same north wall.
  assert.ok(nearWall(inGarden(pavilion.west, pavilion.north), institute) < 0.3)
  assert.ok(criminologyRing.every((p) => nearWall(p, institute) < 3))
})

test('walkers pass under the west bay and over the garden bridge', () => {
  // Along the covered way, between the notice boards and the entrances.
  for (let v = -3; v <= hall.deep + 2; v += 0.5) {
    const [x, z] = inHall(5.2, v)
    assert.ok(streetClear(x, z, 0.3), `covered way at ${v}`)
    if (v > 2.4 && v < hall.deep) assert.ok(Math.abs(walkHeight(x, z) - terraceLevel) < 0.03, `floor at ${v}`)
  }
  for (let v = -3; v < 2.4; v += 0.25) {
    const [a, b] = [inHall(5.2, v), inHall(5.2, v + 0.25)].map((p) => walkHeight(...p))
    assert.ok(Math.abs(b - a) < 0.16, `slope at ${v}`)
  }
  const middle = (bridge.west + bridge.east) / 2
  for (let v = 0.5; v < 9; v += 0.5) assert.ok(streetClear(...inGarden(middle, v), 0.3), `bridge at ${v}`)
  assert.ok(streetClear(...inGarden(-5, 1.1), 0.25), 'porch')
  // The columns, the pool and the walls of both buildings stop people.
  for (const p of wayColumns) assert.ok(!streetClear(...inHall(...p), 0.1))
  for (const p of boards) assert.ok(!streetClear(...inHall(...p), 0.3))
  assert.ok(!streetClear(...inGarden(-5, 4), 0.1), 'lobby')
  assert.ok(!streetClear(...inGarden(pool.west + 1, 4), 0.1), 'pool')
})

test('the birches stand in the gravel, clear of the path between the buildings', () => {
  assert.equal(birches.length, 12)
  for (const [u, v] of birches) {
    assert.ok(u > gravel.west && u < gravel.east && v > gravel.north && v < gravel.south)
    assert.ok(Math.abs(terrainHeight(...inGarden(u, v)) - terrainHeight(...garden.at)) < 1)
  }
  for (const { corners } of wayFloors) assert.equal(corners.length, 4)
})

test('the institute with its garden stays within the budget of the walk', () => {
  const k = new Kit()
  let triangles = 0
  k.box = () => void (triangles += 12)
  k.cyl = (...args) => void (triangles += 4 * (args[7] ?? 12))
  k.rod = (...args) => void (triangles += 4 * (args[8] ?? 8))
  k.ball = () => void (triangles += 80)
  k.tri = () => void triangles++
  assert.ok(institute.mass!(k, region.buildings.find((b) => b.id === criminology)!))
  assert.ok(triangles > 40000 && triangles < 75000, `${triangles} triangles`)
})
