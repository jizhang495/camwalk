import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { Kit } from '../../client/src/three/kit'
import { nearGround } from '../../client/src/three/nearGround'
import {
  atLibrary,
  deep,
  economicsSolids,
  fence,
  hall,
  libraryDoor,
  middle,
  paving,
  pier,
  piers,
  porch,
  steps,
  terrace,
  underside,
} from '../../client/src/three/regional/economicsPlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The middle of the Austin Robinson Building stands on piers. People walk from the
// court to both main doors below it, and through a gate to the path on the west side.
let world: R.World
before(async () => {
  await R.init()
  world = new R.World({ x: 0, y: -20, z: 0 })
  cityCollision().attach(world, R)
  nearGround(world, ...hall(5, 5))
  world.step()
})
after(() => world?.free())

const ways: Record<string, [Vec2, Vec2]> = {
  'from the court to the west path': [hall(6, -1.5), hall(5.2, 11.4)],
  'to the door of the faculty': [hall(7, -1.5), hall(2, 6.05)],
  'to the library doors': [hall(6, -1.5), hall(9.8, 4.9)],
}

test('The covered space is open from the court to both doors and to the path behind', () => {
  for (const [name, [a, b]] of Object.entries(ways)) {
    for (const [p, q] of [
      [a, b],
      [b, a],
    ]) {
      const line = walkingRoute(p, q)
      assert.ok(line.length > 1, `No route ${name}`)
      const total = line.slice(1).reduce((sum, v, i) => sum + distance(line[i], v), 0)
      const end = distance(line[line.length - 1], q)
      assert.ok(end < 1.2, `The way ${name} ends ${end.toFixed(1)} m short`)
      const direct = Math.hypot(p[0] - q[0], p[1] - q[1])
      assert.ok(
        total < direct + 6,
        `The way ${name} is ${total.toFixed(1)} m instead of ${direct.toFixed(1)} m`
      )
    }
  }
})

test('Piers, fence and porch stop a walker', () => {
  for (const [u, v] of piers) assert.ok(!streetClear(...hall(u + pier / 2, v + pier / 2)), `pier ${u}`)
  for (const [from, to] of fence.runs) assert.ok(!streetClear(...hall((from + to) / 2, fence.v)))
  assert.ok(!streetClear(...terrace((porch.from + porch.to) / 2, porch.out / 2)))
  // The box for returned books and the rails before the library doors.
  const { wide, box, rail } = libraryDoor
  assert.ok(!streetClear(...atLibrary(-wide / 2 - box.before, box.out - box.d / 2), 0))
  for (const s of [-1, 1]) assert.ok(!streetClear(...atLibrary(s * (wide / 2 + rail.aside), rail.out / 2), 0))
  // The gateway itself, and the middle of the space, stay clear.
  for (const p of [hall(5.2, fence.v), hall(6, 5), hall(6, 0.3)]) assert.ok(streetClear(...p), p.join())
})

test('No part of the three ranges is turned inside out', async () => {
  for (const id of ['w26378137', 'w132558143', 'w132558227']) {
    const { default: model } = await import(`../../client/src/three/blocks/${id}.ts`),
      k = new Kit()
    k.box = (...args) => assert.ok(Math.min(...args.slice(3, 6).map(Number)) > 0, id + ': ' + args.join())
    assert.ok(model.mass(k, region.buildings.find((b) => b.id === id)!))
  }
})

test('The storeys above leave more than three metres of headroom', () => {
  for (const [u, v] of [
    [6, 1],
    [6, 5],
    [4, 8.5],
  ]) {
    const [x, z] = hall(u, v)
    const floor = walkHeight(x, z)
    assert.ok(underside - floor > 3, `${(underside - floor).toFixed(2)} m`)
    const up = world.castRay(new R.Ray({ x, y: floor + 1, z }, { x: 0, y: 1, z: 0 }), 30, false)
    assert.ok(up && Math.abs(up.timeOfImpact + floor + 1 - underside) < 0.05, `ceiling ${up?.timeOfImpact}`)
  }
})

test('The paving is level and three low steps lead down to the west path', () => {
  for (const [u, v] of [
    [6, 0.2],
    [2, 6.05],
    [9.8, 4.9],
    [5.2, 9.7],
  ])
    assert.ok(Math.abs(walkHeight(...hall(u, v)) - paving) < 0.02, `${u}, ${v}`)
  const drop = paving - walkHeight(...hall(5.2, steps.foot + 0.2))
  assert.ok(drop > 0.2 && drop < 0.45, `${drop.toFixed(2)} m`)
  // No edge towards the court is higher than a walker can step over.
  for (const u of [0.5, 5, 10]) {
    const heights = Array.from({ length: 21 }, (_, i) => walkHeight(...hall(u, i * 0.1 - 1.9)))
    for (let i = 1; i < heights.length; i++) assert.ok(Math.abs(heights[i] - heights[i - 1]) < 0.12)
  }
})

test('Nothing solid stands on the mapped path beside the west wall', () => {
  const way = region.roads.find((r) => r.id === 'w132558195')!
  for (const { id, centre } of economicsSolids)
    for (let i = 1; i < way.points.length; i++) {
      const gap = Math.sqrt(nearest(centre[0], centre[1], way.points[i - 1], way.points[i]))
      assert.ok(gap > 1.1, `${id} is ${gap.toFixed(2)} m from the path`)
    }
  // The covered space ends inside its mapped outline.
  const ring = region.buildings.find((b) => b.id === middle)!.points
  const edge = Math.min(...ring.map((a, i) => nearest(...hall(5, deep), a, ring[(i + 1) % ring.length])))
  assert.ok(Math.sqrt(edge) < 0.35)
})
