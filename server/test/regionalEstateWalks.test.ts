import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { estate, headroom, openGround } from '../../client/src/three/regional/estatePlan'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { openRings } from '../../client/src/three/regional/openings'
import { nevilleTrees } from '../../client/src/three/regional/nevilleGrounds'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The stairs of the flats on Lichfield Road and Neville Road are open to both sides. A person
// walks in beside the flight, past the store and out below the bridge.
let world: R.World, body: R.RigidBody, capsule: R.Collider, motor: ReturnType<typeof pedestrian>
before(async () => {
  await R.init()
  world = new R.World({ x: 0, y: -20, z: 0 })
  cityCollision().attach(world, R)
  body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  motor = pedestrian(world)
  world.step()
})
after(() => {
  motor?.dispose()
  world?.free()
})

// Homes with an open passage are in the same list. regionalHomeWalks.test.ts walks through those.
const blocks = [...openGround]
  .filter(([site]) => site.id in estate)
  .map(([site, parts]) => ({ id: site.id, site, ...parts }))
const lengths = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)
/** Walks along straight lines and has to keep to them. */
function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [i, [u, v]] of line.entries()) {
    if (!i) continue
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 1.5) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.1, about + ' leaves the ground')
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.12, `${about} stops ${i} at ${p.x},${p.z}`)
  }
  return p
}
/** Is there a wall at this place? The ground below it and the storey above it do not count. */
function walled(x: number, y: number, z: number) {
  const near = world.projectPoint(
    { x, y, z },
    false,
    undefined,
    undefined,
    undefined,
    undefined,
    (c) => c.shapeType() !== R.ShapeType.HeightField
  )
  return !!near && Math.hypot(near.point.x - x, near.point.y - y, near.point.z - z) < 0.02
}

test('People walk through every stair passage of the estate in both directions', () => {
  assert.deepEqual(blocks.map((b) => b.id).sort(), Object.keys(estate).sort())
  for (const { id, walks } of blocks) {
    const [line] = walks
    stroll(line, id)
    stroll(line.slice().reverse(), id + ' back')
    // The outline leaves only 0.9 m below this bridge. A person fits, but the
    // planner wants more room and leads round the block.
    if (id === 'w173044319') continue
    // Route planning takes the same way, not the one round the block.
    for (const [from, to] of [
      [line[0], line.at(-1)!],
      [line.at(-1)!, line[0]],
    ]) {
      const route = walkingRoute(from, to)
      assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.1, id)
      assert.ok(lengths(route) < lengths(line) + 2.5, `${id} ${lengths(route)} ${lengths(line)}`)
    }
  }
})

test('The mapped paths run below the bridges', () => {
  for (const [way, id] of [
    ['w173044331', 'w173045549'],
    ['w173045556', 'w173045550'],
    ['w1276413598', 'w173047011'],
  ]) {
    const { points } = region.roads.find((f) => f.id === way)!
    const outline = region.buildings.find((b) => b.id === id)!.points
    // The piece from 1.5 m before the outline to 1.5 m behind it.
    const near: Vec2[] = []
    for (let i = 1; i < points.length; i++)
      for (let t = 0; t < 1; t += 0.02) {
        const [a, b] = [points[i - 1], points[i]]
        const p: Vec2 = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
        const ground = outline.some((q, j) => nearest(...p, q, outline[(j + 1) % outline.length]) < 1.5 ** 2)
        if (ground) near.push(p)
      }
    assert.ok(distance(near[0], near.at(-1)!) > 3, way)
    for (const p of near) assert.ok(streetClear(...p, 0.33), `${way} is closed at ${p}`)
    for (const [from, to] of [
      [near[0], near.at(-1)!],
      [near.at(-1)!, near[0]],
    ]) {
      stroll([from, to], way)
      const route = walkingRoute(from, to)
      assert.ok(route.length > 1 && lengths(route) < distance(from, to) + 2, way)
    }
  }
})

test('The paths among the flats on Neville Road stay open from end to end', () => {
  for (const way of ['w171774820', 'w171774826', 'w171774827']) {
    const { points } = region.roads.find((f) => f.id === way)!
    // The last one is drawn along the very wall of 39–49, so only its route is tested.
    if (way !== 'w171774827') for (const line of [points, points.slice().reverse()]) stroll(line, way)
    for (const [i, to] of points.entries()) {
      if (!i) continue
      for (const [a, b] of [
        [points[i - 1], to],
        [to, points[i - 1]],
      ]) {
        const route = walkingRoute(a, b)
        assert.ok(route.length > 1 && lengths(route) < 1.15 * distance(a, b) + 2, `${way} ${i}`)
      }
    }
  }
  for (const { at, block } of nevilleTrees) {
    assert.ok(!streetClear(...at), block + ' has a tree without a trunk')
    for (const f of region.roads)
      for (const [i, p] of f.points.entries())
        if (i) assert.ok(nearest(...at, f.points[i - 1], p) > 1.2 ** 2, `${block} ${at} stands on ${f.id}`)
  }
})

test('The storey above stops a jump, and the walls beside a passage stay solid', () => {
  for (const { id, site, walks, solid } of blocks) {
    const p = stroll(walks[0].slice(0, 3), id)
    const [x, z] = [p.x, p.z]
    let top = 0
    for (let i = 0; i < 60; i++) {
      motor.move(body, capsule, p, 0, 0, i === 0)
      world.step()
      top = Math.max(top, p.y)
    }
    const under = foundationLevel(site) + headroom
    assert.ok(top - walkHeight(x, z) > 0.3, id + ' has no room to jump')
    assert.ok(top + 2 * (halfHeight + radius) < under + 0.03, id + ' jumps through the ceiling')
    // Flight, store, both halves of the bar and the unit behind the bridge.
    assert.equal(solid.length, 5)
    for (const ring of solid) {
      const middle: Vec2 = [0, 1].map((i) => ring.reduce((s, q) => s + q[i], 0) / ring.length) as Vec2
      assert.ok(!streetClear(...middle), id)
      for (const [i, a] of ring.entries()) {
        const b = ring[(i + 1) % ring.length]
        const [u, v] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        assert.ok(walled(u, walkHeight(u, v) + 1, v), id + ' has a gap in its walls')
      }
    }
  }
})

test('Every other building near the estate is as solid as its outline', () => {
  let count = 0
  for (const b of region.buildings) {
    if (b.id in estate || !blocks.some(({ site }) => distance(b.points[0], site.points[0]) < 90)) continue
    // The front of a home which stands back is open ground. See regionalHomeWalks.
    if (homePlans.get(b.id)?.some((home) => home.options.setBack)) continue
    // Some models have a smaller ground floor than the map, with tests of their own.
    if (openRings.has(b.id)) continue
    count++
    for (const [i, p] of b.points.entries()) {
      const q = b.points[(i + 1) % b.points.length]
      const [x, z] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
      assert.ok(!streetClear(x, z, 0.05), b.id)
      for (const y of [0.4, 1.2, 3])
        assert.ok(walled(x, walkHeight(x, z) + y, z), b.id + ' has a gap in its walls')
    }
  }
  assert.ok(count > 100, String(count))
})
