import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { cloister, gatehouse, piers, steps, toMap, tower } from '../../client/src/three/regional/newCourtPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// People walk from the Backs through the gate of New Court, along its cloister
// and on through the tower to the garden behind it.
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

const middle = (cloister.north + cloister.south) / 2
/** Walks along straight lines on the plan, at any gap from the floor below a hand. */
function stroll(about: string, ...plan: Vec2[]) {
  const line = plan.map(toMap),
    [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [i, [u, v]] of line.entries()) {
    if (!i) continue
    for (let n = Math.ceil((distance([p.x, p.z], [u, v]) / 4) * 60); n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z, p.y)
      // The edge of the paving stands up to 15 cm above the lawn.
      assert.ok(Math.abs(gap) < 0.19, `${about} is ${gap} m off the floor at ${[p.x, p.z]}`)
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.15, `${about} stops before ${plan[i]}`)
  }
}

test('The gate, the cloister and the tower of New Court are open to walkers', () => {
  const g = gatehouse.middle,
    lawn: Vec2 = [g, steps.foot + 3],
    garden: Vec2 = [tower.walk, tower.north - 3]
  stroll('The way in', lawn, [g, middle], [g, -9], [tower.walk, tower.south + 3], garden)
  stroll('The way out', [g, -9], [g, middle], lawn)
  const [w, e]: Vec2[] = [
    [cloister.west + 0.8, middle],
    [cloister.east - 0.8, middle],
  ]
  stroll('The cloister', w, [g, middle], e)
  // Every arch beside the court is open down to the grass.
  for (const side of [-1, 1] as const)
    for (const [i, u] of piers(side).slice(1).entries()) {
      const arch = (u + piers(side)[i]) / 2
      for (const v of [middle, -2, cloister.north, -4])
        assert.ok(streetClear(...toMap([arch, v]), 0.4), 'Arch ' + arch)
      if (i % 3 === 0) stroll('Arch ' + arch, [arch, middle], [arch, -5], [arch, middle])
    }
})

test('The tower, the gate and the cloister have a ceiling for the camera', () => {
  for (const [name, plan, low, high] of [
    ['tower', [tower.walk, (tower.north + tower.south) / 2], 2.4, 2.8],
    ['gate', [gatehouse.middle, (gatehouse.north + gatehouse.south) / 2], 6, 6.8],
    ['cloister', [(cloister.west + gatehouse.west) / 2, middle], 4.4, 4.9],
  ] as [string, Vec2, number, number][]) {
    const [x, z] = toMap(plan)
    const ray = new R.Ray({ x, y: walkHeight(x, z) + 1, z }, { x: 0, y: 1, z: 0 })
    const up = (world.castRay(ray, 30, true)?.timeOfImpact ?? Infinity) + 1
    assert.ok(up > low && up < high, `The ${name} is open up to ${up} m`)
  }
})

test('Routes lead through the gate and the tower', () => {
  const lengths = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)
  for (const plan of [
    [
      [gatehouse.middle, 9],
      [gatehouse.middle, -9],
    ],
    [
      [tower.walk, -14],
      [tower.walk, tower.north - 3],
    ],
    [
      [-30, middle],
      [30, middle],
    ],
  ] as Vec2[][]) {
    const [from, to] = plan.map(toMap)
    for (const [a, b] of [
      [from, to],
      [to, from],
    ]) {
      const route = walkingRoute(a, b)
      assert.ok(route.length > 1 && distance(route.at(-1)!, b) < 1.8, 'No route on ' + plan)
      assert.ok(lengths(route) < distance(a, b) + 6, `${lengths(route)} m on ${plan}`)
    }
  }
})

test('Walls, piers and windows of New Court stay solid', () => {
  for (const side of [-1, 1] as const) {
    const ends = piers(side)
    for (const [i, u] of ends.slice(1, -1).entries()) {
      assert.ok(!streetClear(...toMap([u, cloister.north]), 0), 'Pier ' + u)
      const window = (u + ends[i]) / 2
      assert.ok(!streetClear(...toMap([window, cloister.south - 0.3]), 0), 'Window ' + window)
    }
    assert.ok(!streetClear(...toMap([tower.walk + side * 3, -28]), 0), 'Tower')
    assert.ok(!streetClear(...toMap([side * 42, -10]), 0), 'Pavilion')
  }
})
