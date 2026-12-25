import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { pedestrian, halfHeight, radius } from '../../client/src/three/motor'
import {
  arcadeLevel,
  courtLevel,
  on,
  southRange,
  thirdCourtOpen,
  westBays,
  westFront,
  westPiers,
  westRange,
} from '../../client/src/three/regional/johnsThirdPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// Third Court at St John's has an open arcade under its west range and a
// passage through the south range. The way to the Bridge of Sighs leads
// through both.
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
function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [u, v] of line.slice(1)) {
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 1.5) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.12, `${about} leaves the ground at ${p.x},${p.z}`)
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.15, `${about} stops at ${p.x},${p.z}`)
  }
}
const way = (id: string) => region.roads.find((f) => f.id === id)!.points

test('People walk along the arcade, through the passage and on to the Bridge of Sighs', () => {
  for (const id of [westRange, southRange])
    for (const [i, walk] of thirdCourtOpen[id].walks.entries()) {
      stroll(walk, `${id} walk ${i}`)
      stroll(walk.slice().reverse(), `${id} walk ${i} back`)
    }
  const [bridge, passage] = ['w172186487', 'w158914010'].map(way)
  // The far end of the bridge belongs to New Court.
  const sighs: Vec2[] = [...bridge.slice(0, -1), [-124, -492.55]]
  // The flagged path from the middle of the court. Its other end is the gate of Second Court.
  const flags: Vec2 = [-90, -478.6]
  stroll([flags, ...sighs], 'the way to the bridge')
  stroll([...sighs.slice().reverse(), flags], 'the way back')
  stroll(passage, 'the mapped passage')
})

test('A route from the lane leads through the passage into the court', () => {
  const lane = way('w158914062').at(-1)!,
    court: Vec2 = [-90, -479]
  const route = walkingRoute(lane, court)
  const length = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
  assert.ok(route.length > 1 && distance(route.at(-1)!, court) < 1.2)
  assert.ok(length < 50, `the route takes ${length} m`)
})

test('The piers stand between open arches on a level floor', () => {
  for (const [l, r] of westPiers) assert.ok(!streetClear(...on(westFront, (l + r) / 2, -0.15)))
  for (const { x, open } of westBays) {
    assert.equal(streetClear(...on(westFront, x, -0.2), 0.3), open, `bay at ${x}`)
    if (open) assert.ok(Math.abs(walkHeight(...on(westFront, x, -1)) - arcadeLevel(x)) < 0.03)
  }
  assert.ok(Math.abs(arcadeLevel(18) - courtLevel) < 0.1)
})
