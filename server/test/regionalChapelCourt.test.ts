import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import RAPIER from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import {
  axis,
  chapelCourtOpen,
  cloister,
  eastAt,
  library,
  northAt,
  northRange,
  porch,
  stepFoot,
  turret,
  walk,
  westAt,
} from '../../client/src/three/regional/chapelCourtPlan'
import { bastionAt, courtFloors, flight, polar } from '../../client/src/three/regional/chapelCourtLevels'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

let world: RAPIER.World, motor: ReturnType<typeof pedestrian>
let body: RAPIER.RigidBody, capsule: RAPIER.Collider
before(async () => {
  await RAPIER.init()
  world = new RAPIER.World({ x: 0, y: -20, z: 0 })
  motor = pedestrian(world)
  cityCollision().attach(world, RAPIER)
  body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased())
  capsule = world.createCollider(RAPIER.ColliderDesc.capsule(halfHeight, radius), body)
  world.step()
})
after(() => {
  motor.dispose()
  world.free()
})

function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [u, v] of line.slice(1)) {
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 3.5) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z)
      assert.ok(Math.abs(gap) < 0.12, `${about} is ${gap} m off the floor at ${p.x},${p.z}`)
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.15, `${about} stops at ${p.x},${p.z} before ${u},${v}`)
  }
  return p
}
const lengths = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)

test('People walk through the library porch, the archway and every arch of the cloister', () => {
  for (const [site, open] of chapelCourtOpen) {
    assert.equal(openGround.get(site), open, site.id)
    for (const line of open.walks) {
      stroll(line, site.id)
      for (const p of line) assert.ok(streetClear(...p, 0.33), `${site.id} is closed at ${p}`)
    }
  }
})

test('Routes lead through the archway and up the steps of the cloister', () => {
  for (const [site, i] of [
    [northRange, 0],
    [cloister, 1],
  ] as const) {
    const line = chapelCourtOpen.get(site)!.walks[i]
    for (const [from, to] of [
      [line[0], line.at(-1)!],
      [line.at(-1)!, line[0]],
    ]) {
      const route = walkingRoute(from, to)
      assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.1, site.id)
      assert.ok(lengths(route) < lengths(line) + 2.5, `${site.id} ${lengths(route)} ${lengths(line)}`)
    }
  }
})

test('Piers, the stair turret and the inner wall stay solid', () => {
  const { pair, half, front } = porch
  for (const s of [-1, 1])
    for (const u of [(pair[0] + pair[1]) / 2, half - 0.4])
      assert.ok(!streetClear(...westAt(axis + s * u, front - 0.6), 0.1), 'porch pier ' + s * u)
  assert.ok(!streetClear(...westAt(turret.u, turret.v), 0.1))
  walk.arches.slice(1).forEach((u, i) => {
    const between = (u + walk.arches[i]) / 2
    assert.ok(!streetClear(...eastAt(between, -walk.wall / 2), 0.1), 'cloister pier ' + i)
  })
  assert.ok(!streetClear(...eastAt(12, -walk.back - 0.8), 0.1))
  assert.ok(library.points.length > 30)
})

test('The floor of the cloister and its steps stand above the ground', () => {
  for (let u = 1.2; u < walk.steps[1]; u += 0.8) {
    for (let v = -walk.back + 0.2; v < 0; v += 0.6)
      assert.ok(terrainHeight(...eastAt(u, v)) < walk.floor - 0.03, `ground at ${u}, ${v}`)
    // The slope for the feet never dips below the paving.
    for (let v = 0.1; v < stepFoot; v += 0.3) {
      const p = eastAt(u, v)
      assert.ok(walkHeight(...p) > terrainHeight(...p) - 0.02, `steps at ${u}, ${v}`)
    }
  }
})

test('The raised lawns and paths of the court cover the ground and can be climbed', () => {
  for (const { way, corners } of courtFloors) {
    const [a, b, c, d] = corners
    for (const s of [0.1, 0.5, 0.9])
      for (const t of [0.1, 0.5, 0.9]) {
        const p = [0, 1, 2].map((i) => (1 - t) * ((1 - s) * a[i] + s * b[i]) + t * ((1 - s) * d[i] + s * c[i]))
        const gap = p[1] - terrainHeight(p[0], p[2])
        assert.ok(gap > -0.035 && gap < 0.62, `${way} at ${p} is ${gap} m above the ground`)
      }
  }
  const lines: [string, Vec2[]][] = [
    ['north steps', [northAt(15.35, 29), northAt(15.35, 22), northAt(15.28, -11)]],
    ['path to the library', [northAt(15.35, 22), northAt(6, 22), northAt(0.9, 22)]],
    ['east steps', [polar(5.5, 0), polar(10.3, 0), polar(10.3, -30), polar(10, -44), polar(8.4, -60)]],
    ['south steps', [polar(5.5, 70), polar(10.5, 70), polar(12.5, 60)]],
    [
      'bastion',
      [polar(10.4, 0), bastionAt(0.3, 1.6), bastionAt(0.3, -0.8), bastionAt(0.3, 1.6), polar(12.6, 40)],
    ],
    ['steps to Second Court', [polar(5.8, 118), flight.foot, flight.head, [-34.7, -488.2]]],
  ]
  for (const [name, line] of lines) {
    stroll(line, name)
    const [from, to] = [line[0], line.at(-1)!]
    const route = walkingRoute(from, to)
    assert.ok(route.length > 1 && lengths(route) < lengths(line) + 4, name + ' has a detour')
  }
})
