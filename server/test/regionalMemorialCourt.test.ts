import assert from 'node:assert/strict'
import { test } from 'node:test'
import RAPIER from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import { DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { disposeGroup, Kit, rigid } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { archAt, memorialFloors, memorialPassages, pines } from '../../client/src/three/regional/memorialPlan'
import { scotsPine } from '../../client/src/three/regional/scotsPine'
import court from '../../client/src/three/regional/places/memorialCourt'
import { walkHeight } from '../../client/src/three/walkHeight'

const ids = ['w139285980', 'w139285981', 'w98523434', 'w139285983']

test('The surveyed pines have a continuous trunk from ground to crown', () => {
  for (const pine of pines) {
    const k = new Kit()
    const edges = new Map<string, number>()
    let count = 0
    k.tri = (a, b, c, colour, uv, shade) => {
      if (!colour.startsWith('bark:')) return
      assert.ok(uv && uv.flat().every(Number.isFinite))
      const u = uv.map(([x]) => x)
      assert.ok(Math.max(...u) - Math.min(...u) < 0.1, 'bark UV crosses the seam backwards')
      assert.ok(shade?.every((v) => v > 0 && v < 1.5))
      count++
      for (const [p, q] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        if (Math.max(p[1], q[1]) < 0 || Math.min(p[1], q[1]) > 0.87 * pine.height) continue
        const edge = [p.join(), q.join()].sort().join('/')
        edges.set(edge, (edges.get(edge) ?? 0) + 1)
      }
    }
    scotsPine(k, pine.at, pine)
    assert.ok(count > 0 && count < 2000)
    assert.ok(edges.size > 0)
    for (const [key, uses] of edges) assert.equal(uses, 2, 'split or overlapping bark at ' + key)
  }
})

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

test('The four named Scott ranges are finite and stay within their budgets', async () => {
  for (const id of ids) {
    const { default: model } = await import(`../../client/src/three/blocks/${id}.ts`),
      site = region.buildings.find((b) => b.id === id)!,
      k = new Meter(id)
    rigid(k, foundationLevel(site), () => assert.ok(model.mass(k, site)))
    assert.ok(k.triangles < (id === ids[0] ? 60000 : 40000), id + ' has ' + k.triangles)
  }
})

test('The north roof meets the east wing and the library path sees the recessed door and sash', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const inspect = (id: string) => {
    const site = region.buildings.find((b) => b.id === id)!
    const k = new Kit('building')
    court.homes![id](k, site)
    const model = k.finish()
    t.after(() => disposeGroup(model))
    return (from: Vector3, direction: Vector3, finish: string) => {
      const hit = new Raycaster(from, direction.normalize()).intersectObject(model)[0]
      assert.ok(
        hit?.object instanceof Mesh && !Array.isArray(hit.object.material),
        id + ' at ' + from.toArray()
      )
      assert.equal(hit.object.material.name, finish, id + ' at ' + from.toArray())
      return hit.point
    }
  }
  const north = inspect('w98523435')
  // These points are inside the triangular valley between the two pitched roofs.
  for (const [x, z] of [
    [-496, -155.6],
    [-497, -155.1],
    [-494.8, -156.3],
  ]) {
    const p = north(new Vector3(x, 16, z), new Vector3(0, -1, 0), 'pantile')
    assert.ok(p.y > 6.35 && p.y < 9.8)
  }
  const ashby = inspect('w98523436')
  const eye = new Vector3(-569, 1.62, -121.4)
  ashby(eye, new Vector3(-548.6, 1.52, -138.41).sub(eye), 'glass')
  const centre = ashby(new Vector3(-554.67, 1.55, -136), new Vector3(0, 0, -1), 'matte')
  const pane = ashby(new Vector3(-554.77, 1.55, -136), new Vector3(0, 0, -1), 'glass')
  assert.ok(centre.z > pane.z + 0.01, 'The glazing bar stands in front of the glass')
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
