import assert from 'node:assert/strict'
import { test } from 'node:test'
import RAPIER from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { archAt, memorialFloors, memorialPassages } from '../../client/src/three/regional/memorialPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const ids = ['w139285980', 'w139285981', 'w98523434', 'w139285983']

class Meter extends Kit {
  triangles = 0
  constructor(readonly id: string) {
    super()
  }
  private check(values: number[], count: number) {
    assert.ok(values.every(Number.isFinite), this.id + ' has ' + values.join())
    this.triangles += count
  }
  override tri(...args: Parameters<Kit['tri']>) {
    this.check([args[0], args[1], args[2], args[4] ?? []].flat(2), 1)
    return super.tri(...args)
  }
  override box(...args: Parameters<Kit['box']>) {
    const [x, y, z, w, h, d] = args
    this.check([x, y, z, w, h, d], 12)
    assert.ok(w > 0 && h > 0 && d > 0, this.id + ' has an empty box ' + args.join())
    return super.box(...args)
  }
  override cyl(...args: Parameters<Kit['cyl']>) {
    this.check(args.slice(0, 6) as number[], 48)
    return super.cyl(...args)
  }
}

test('The four Scott ranges are finite and stay within their budgets', async () => {
  for (const id of ids) {
    const { default: model } = await import(`../../client/src/three/blocks/${id}.ts`),
      site = region.buildings.find((b) => b.id === id)!,
      k = new Meter(id)
    rigid(k, foundationLevel(site), () => assert.ok(model.mass(k, site)))
    assert.ok(k.triangles < (id === ids[0] ? 60000 : 40000), id + ' has ' + k.triangles)
  }
})

test('The front steps stand on the ground and meet it at both ends', () => {
  for (const { corners } of memorialFloors)
    for (const [x, y, z] of corners) {
      const above = y - terrainHeight(x, z)
      assert.ok(above > 0 && above < 0.45, above + ' at ' + [x, z])
    }
  const ends = [memorialFloors[0].corners, memorialFloors.at(-1)!.corners].map((c) =>
    Math.min(...c.map(([x, y, z]) => y - terrainHeight(x, z)))
  )
  for (const step of ends) assert.ok(step < 0.08, 'A step of ' + step)
})

test('People walk from the drive through the memorial arch and below the Ashby Court range', async () => {
  await RAPIER.init()
  const world = new RAPIER.World({ x: 0, y: -20, z: 0 })
  cityCollision().attach(world, RAPIER)
  const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased()),
    capsule = world.createCollider(RAPIER.ColliderDesc.capsule(halfHeight, radius), body),
    motor = pedestrian(world)
  world.step()
  try {
    // The vault of the arch stops the camera.
    const [x, z] = archAt(0, 0)
    const up = new RAPIER.Ray({ x, y: walkHeight(x, z) + 1, z }, { x: 0, y: 1, z: 0 })
    const vault = (world.castRay(up, 30, true)?.timeOfImpact ?? Infinity) + 1
    assert.ok(vault > 7.5 && vault < 8.3, 'The arch is open up to ' + vault + ' m')
    const [[, arch], [, ashby]] = memorialPassages
    const lines: [string, Vec2[]][] = [
      ['Arch', [[-466, -123.2], ...arch.walks[0].slice().sort((a, b) => b[0] - a[0]), [-506, -122.9]]],
      ['Ashby Court', ashby.walks[0]],
    ]
    for (const [name, line] of lines)
      for (const way of [line, line.slice().reverse()]) {
        const [x, z] = way[0],
          p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
        motor.place(body, p)
        world.step()
        for (const [u, v] of way.slice(1)) {
          for (let n = Math.ceil((distance([p.x, p.z], [u, v]) / 3) * 60); n > 0; n--) {
            motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
            world.step()
            assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.12, name + ' leaves the floor at ' + [p.x, p.z])
          }
          assert.ok(distance([p.x, p.z], [u, v]) < 0.12, name + ' stops at ' + [p.x, p.z])
        }
        const route = walkingRoute(way[0], way.at(-1)!),
          metres = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0),
          straight = way.slice(1).reduce((sum, b, i) => sum + distance(way[i], b), 0)
        assert.ok(route.length > 1 && metres < straight + 5, name + ' is led round, ' + metres + ' m')
      }
  } finally {
    motor.dispose()
    world.free()
  }
})
