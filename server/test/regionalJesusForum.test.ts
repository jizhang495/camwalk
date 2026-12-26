import assert from 'node:assert/strict'
import { test } from 'node:test'
import RAPIER from '@dimforge/rapier3d-compat'
import { Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import forum from '../../client/src/three/blocks/w112080986'
import wing from '../../client/src/three/blocks/w329732239'
import courts from '../../client/src/three/blocks/w86331874'
import { cityCollision } from '../../client/src/three/CitySurface'
import { Kit } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { followRoute, safeLanding } from '../../client/src/three/navigation'
import { forumAt, forumFloor, northRamp, terraceWalls } from '../../client/src/three/regional/jesusForumPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

type Point = [number, number, number]

test('The Forum, the terrace wing and the squash courts keep their height and budget', () => {
  // Top above the foundation and the most triangles.
  const limits: [typeof forum, number, number, number][] = [
    [forum, 5.9, 6.4, 40000],
    [wing, 10, 10.8, 25000],
    [courts, 6.5, 6.8, 6000],
  ]
  for (const [model, low, high, most] of limits)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope),
        { box, tri } = k
      let top = 0,
        faces = 0
      const note = (p: Point) => {
        const v = new Vector3(...p).applyMatrix4(k['base'])
        assert.ok(v.toArray().every(Number.isFinite), `${model.id} has a loose corner`)
        top = Math.max(top, v.y)
      }
      k.tri = (a, b, c, ...rest) => {
        faces++
        for (const p of [a, b, c]) note(p)
        tri.call(k, a, b, c, ...rest)
      }
      k.box = (x, y, z, w, h, d, ...rest) => {
        assert.ok(Math.min(w, h, d) > 0, `${model.id} has an empty ${rest[0]} box at ${[x, y, z]}`)
        faces += 12
        note([x, y + h / 2, z])
        box.call(k, x, y, z, w, h, d, ...rest)
      }
      const site = region.buildings.find((f) => f.id === model.id)!
      assert.equal(model.mass!(k, site), true)
      assert.ok(top > low && top < high, `${model.name} rises to ${top.toFixed(2)} m`)
      assert.ok(faces < most, `${model.name} has ${faces} triangles`)
    }
})

test('A visitor walks up to the north door of the Forum and between the walls to the terrace', async () => {
  for (const line of terraceWalls)
    for (let i = 1; i < line.length; i++) {
      const [[x, z], [u, v]] = [line[i - 1], line[i]]
      assert.ok(!streetClear((x + u) / 2, (z + v) / 2, 0.1), 'A wall is open at ' + [(x + u) / 2, (z + v) / 2])
    }
  await RAPIER.init()
  const world = new RAPIER.World({ x: 0, y: -20, z: 0 }),
    motor = pedestrian(world)
  cityCollision().attach(world, RAPIER)
  const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased()),
    capsule = world.createCollider(RAPIER.ColliderDesc.capsule(halfHeight, radius), body)
  world.step()
  const land = (pos: Vec2) => {
    const spot = safeLanding(world, RAPIER, body, pos)
    assert.ok(spot, 'No landing at ' + pos)
    return spot
  }
  try {
    const { foot, head, end } = northRamp
    const walks: [name: string, from: Vec2, to: Vec2, most: number, end?: number][] = [
      ['North ramp', forumAt(foot - 4, -1.6), forumAt((head + end) / 2, -1.05), 16, forumFloor],
      ['Path past the ramp', forumAt(8, -1.6), forumAt(27, -1.4), 24],
      ['Terrace', [249.2, -570], [251.6, -549.2], 25],
    ]
    for (const [name, from, to, most, level] of walks)
      for (const [a, b] of [
        [from, to],
        [to, from],
      ]) {
        const start = land(a),
          end = land(b)
        if (level && b === to) assert.ok(Math.abs(end.y - level) < 0.06, `${name} ends at ${end.y}`)
        const p = { x: start.x, y: start.y, z: start.z, yaw: 0, pitch: 0 }
        motor.place(body, p)
        world.step()
        const route = walkingRoute([p.x, p.z], [end.x, end.z], p.y, end.y)
        assert.ok(route.length, name + ' has no route')
        const metres = route.slice(1).reduce((sum, q, i) => sum + distance(route[i], q), 0)
        assert.ok(metres < most, `${name} takes ${metres.toFixed(1)} m`)
        const guide = followRoute(p, [end.x, end.z], end.y, route)
        for (let i = 0; ; i++) {
          assert.ok(i < 60 * 40, name + ' timed out at ' + [p.x, p.y, p.z])
          const step = guide.step(p, 4, world.timestep)
          if (typeof step === 'string') {
            assert.equal(step, 'arrived', name + ' stopped at ' + [p.x, p.y, p.z])
            break
          }
          motor.move(body, capsule, p, step.x, step.z, false)
          world.step()
          const gap = p.y - walkHeight(p.x, p.z, p.y)
          assert.ok(gap > -0.05 && gap < 0.13, `${name} is ${gap} m off the floor at ${[p.x, p.z]}`)
        }
        assert.ok(distance([p.x, p.z], [end.x, end.z]) < 1.5, name + ' stops short')
      }
  } finally {
    motor.dispose()
    world.free()
  }
})
