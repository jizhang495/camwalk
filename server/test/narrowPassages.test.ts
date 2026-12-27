import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { clearance, gravity, halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { followRoute } from '../../client/src/three/navigation'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const floor = (id: string) => openGround.get(region.buildings.find((f) => f.id === id)!)!
const ground = (p: Vec2) => walkHeight(...p, terrainHeight(...p))
const room = radius + clearance

function check(path: Vec2[], sides: [Vec2, Vec2][] = []) {
  let length = 0
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i]
    const d = distance(a, b)
    length += d
    const n = Math.max(1, Math.ceil(d / 0.025))
    for (let j = 0; j <= n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n
      const z = a[1] + ((b[1] - a[1]) * j) / n
      assert.ok(streetClear(x, z, room, false, ground([x, z])), 'Wall at ' + [x, z])
      for (const [p, q] of sides) assert.ok(nearest(x, z, p, q) >= room ** 2, 'Side exit at ' + [x, z])
    }
  }
  return length
}

test('The guide takes a walker through the openings and their approaches in both directions', async () => {
  const [south, north] = way('w1098930163')
  const [street, court] = floor('w865475152').walks[0]
  const walks: [string, Vec2, Vec2, number][] = [
    ['Ravensworth Gardens', [1268.4, 871.4], [1266.5, 879.94], 8.75],
    ['Wellbrook Way', south, north, distance(south, north)],
    ['Norfolk Street', street, court, distance(street, court)],
    ['Ravensworth bends', way('w893732804')[0], way('w893732802')[0], 22],
    ['Wellbrook junction', [-1908, -2814.8], [-1893, -2828.1], 23.7],
    ['Norfolk yard', [1426.22, -57.22], [1430.48, -71.3], 16.3],
  ]
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
  const motor = pedestrian(world)
  try {
    cityCollision().attach(world, R)
    const body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
    const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
    for (const [name, a, b, length] of walks) {
      for (const [from, to] of [
        [a, b],
        [b, a],
      ]) {
        const p = { ...spawn('parade', 0), x: from[0], z: from[1], y: ground(from) + 0.02 }
        const path = walkingRoute(from, to, p.y)
        assert.ok(path.length > 1 && distance(path.at(-1)!, to) < 1.2, name + ' pin')
        assert.ok(check(path) < length + 4, name + ' detour')
        motor.place(body, p)
        world.step()
        const steer = followRoute(p, to, undefined, path)
        for (let tick = 0; ; tick++) {
          assert.ok(tick < 600, name + ' timed out')
          const move = steer.step(p, 4, world.timestep)
          if (typeof move === 'string') {
            assert.equal(move, 'arrived', name)
            assert.ok(distance([p.x, p.z], to) < 1.2, name + ' stopped short')
            break
          }
          motor.move(body, capsule, p, move.x, move.z, false)
          world.step()
          assert.ok(streetClear(p.x, p.z, room, false, p.y), name + ' clearance')
        }
      }
    }
  } finally {
    motor.dispose()
    world.free()
  }
})

test('A projected grid step cannot leave the south Ravensworth passage through either long wall', () => {
  const [a, b, c, d] = floor('w134668655').ceilings[0]
  // The two pins are one grid step apart with a thin partition between them.
  const inside: Vec2 = [1265.827718, 886.088132]
  const outside: Vec2 = [1266, 884.4]
  assert.ok(!streetClear(1265.885, 885.525, room))
  for (const [from, to] of [
    [inside, outside],
    [outside, inside],
  ]) {
    const path = walkingRoute(from, to, ground(from))
    assert.ok(path.length > 1 && distance(path.at(-1)!, to) < 1.2)
    check(path, [
      [a, d],
      [b, c],
    ])
  }
})
