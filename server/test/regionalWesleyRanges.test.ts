import assert from 'node:assert/strict'
import { test } from 'node:test'
import RAPIER from '@dimforge/rapier3d-compat'
import { Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import cafe from '../../client/src/three/blocks/w1211030517'
import webb from '../../client/src/three/blocks/w329732238'
import lodge from '../../client/src/three/blocks/w408942231'
import greenhalgh from '../../client/src/three/blocks/w408943016'
import { cityCollision } from '../../client/src/three/CitySurface'
import { Kit } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { followRoute, safeLanding } from '../../client/src/three/navigation'
import { deck, gardenAt, terrace } from '../../client/src/three/regional/wesleyRangesPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

type Point = [number, number, number]
const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('The ranges of Wesley House stay whole, within their height and within budget', () => {
  // Top of the stacks or of the roof above the foundation, and the most triangles.
  const limits: [typeof webb, number, number, number][] = [
    [webb, 14, 18, 60000],
    [cafe, 3.5, 4.4, 26000],
    [lodge, 13.5, 16, 26000],
    [greenhalgh, 11.3, 12.4, 25000],
  ]
  for (const [model, low, high, most] of limits) {
    assert.ok(streetClear(model.view[0], model.view[1], 0.45), `${model.name} view`)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope),
        { box, tri } = k
      let top = 0,
        faces = 0
      const note = (points: Point[]) => {
        for (const p of points) {
          const v = new Vector3(...p).applyMatrix4(k['base'])
          assert.ok(v.toArray().every(Number.isFinite), `${model.id} has a loose corner`)
          top = Math.max(top, v.y)
        }
      }
      k.tri = (a, b, c, ...rest) => {
        faces++
        note([a, b, c])
        tri.call(k, a, b, c, ...rest)
      }
      k.box = (x, y, z, w, h, d, ...rest) => {
        assert.ok(Math.min(w, h, d) > 0, `${model.id} has an empty ${rest[0]} box at ${[x, y, z]}`)
        faces += 12
        note([[x, y + h / 2, z]])
        box.call(k, x, y, z, w, h, d, ...rest)
      }
      assert.equal(model.mass!(k, site(model.id)), true)
      assert.ok(top > low && top < high, `${model.name} rises to ${top.toFixed(2)} m`)
      assert.ok(faces < most, `${model.name} has ${faces} triangles`)
    }
  }
})

test('A visitor climbs both flights of the café terrace and passes the new gable', async () => {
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
    const walks: [name: string, from: Vec2, to: Vec2, most: number, end?: number][] = [
      ['East steps', gardenAt(0.1, 16), gardenAt(0.3, 1.6), 19, deck],
      ['West steps', gardenAt(19.5, 16), gardenAt(19.3, 3.6), 19, deck],
      ['Under the pergola', gardenAt(0.1, 4), gardenAt(19.6, 6), 36, deck],
      ['Lawn path below the Greenhalgh Building', [318, -586.2], [343, -586], 34],
    ]
    for (const [name, from, to, most, level] of walks)
      for (const [a, b] of [
        [from, to],
        [to, from],
      ]) {
        const start = land(a),
          end = land(b)
        if (level && b === to) assert.ok(Math.abs(end.y - level) < 0.05, name + ' ends at ' + end.y)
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
    // The glass room and the balustrade stay shut.
    const { room, north } = terrace
    assert.ok(!streetClear(...gardenAt((room.east + room.west) / 2, 5)))
    assert.ok(streetClear(...gardenAt(10, 9.4)) && streetClear(...gardenAt(10, north + 1)))
  } finally {
    motor.dispose()
    world.free()
  }
})
