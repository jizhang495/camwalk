import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { Box3, DataTexture, Mesh, Texture, TextureLoader } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { jesusFloor, jesusOpen } from '../../client/src/three/regional/jesusPassagePlan'
import grounds from '../../client/src/three/regional/places/jesusCollege'
import drive from '../../client/src/three/regional/places/jesusDrive'
import orchard from '../../client/src/three/regional/places/jesusOrchard'
import plan from '../../client/src/three/regional/places/plans/jesusCollege'
import drivePlan from '../../client/src/three/regional/places/plans/jesusDrive'
import orchardPlan from '../../client/src/three/regional/places/plans/jesusOrchard'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The courts of Jesus College join through passages under their ranges.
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

const lengths = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)
const area = (ring: Vec2[]) =>
  Math.abs(
    ring.reduce((sum, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return sum + x * v - z * u
    }, 0)
  ) / 2
/** Walks along straight lines on the ground and has to keep to them. */
function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [u, v] of line.slice(1)) {
    for (let n = Math.ceil((distance([p.x, p.z], [u, v]) / 1.5) * 60); n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.12, about + ' leaves the ground')
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.12, `${about} stops at ${p.x},${p.z}`)
  }
}

test('People walk through every passage of the college in both directions', () => {
  const sites = region.buildings.filter(({ id }) => jesusOpen.has(id))
  assert.equal(sites.length, jesusOpen.size)
  for (const site of sites) {
    assert.ok(openGround.get(site), site.id)
    const { solid, walks } = jesusFloor(site),
      left = solid.reduce((sum, ring) => sum + area(ring), 0)
    assert.ok(left < area(site.points) && left > 0.6 * area(site.points), site.id)
    for (const line of walks) {
      stroll(line, site.id)
      stroll(line.slice().reverse(), site.id + ' back')
    }
  }
})

test('Routes lead from the Chimney through the courts to the avenue', () => {
  // The Chimney, Outer Court, the cloister, Pump Court, Chapel Court and the avenue.
  const stops: Vec2[] = [
    [403, -545],
    [406, -580],
    [427, -585.5],
    [446.9, -600],
    [466.4, -575.3],
    [545, -601.7],
  ]
  for (let i = 1; i < stops.length; i++)
    for (const [from, to] of [
      [stops[i - 1], stops[i]],
      [stops[i], stops[i - 1]],
    ]) {
      const route = walkingRoute(from, to)
      assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.5, `${from} to ${to}`)
      // Across the courts, not round the whole college.
      assert.ok(lengths(route) < 2 * distance(from, to) + 12, `${from} to ${to}: ${lengths(route)}`)
    }
})

test('The grounds stay inside their bounds and leave the drive, the gates and the paths open', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const [name, place, { bounds }, most] of [
    ['college', grounds, plan, 120_000],
    ['drive', drive, drivePlan, 45_000],
    ['orchard', orchard, orchardPlan, 25_000],
  ] as const) {
    const k = new Kit('district')
    for (const _ of place.paint(k) ?? []) continue
    const root = k.finish()
    t.after(() => disposeGroup(root))
    root.updateMatrixWorld(true)
    let triangles = 0
    root.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const g = o.geometry
      triangles += ((g.index?.count ?? g.attributes.position.count) / 3) * ((o as { count?: number }).count ?? 1)
    })
    assert.ok(triangles < most, `${name} has ${triangles} triangles`)
    const { min, max } = new Box3().setFromObject(root)
    const [left, back, right, forward] = bounds!
    const gaps = [min.x - left, min.z - back, right - max.x, forward - max.z]
    for (const gap of gaps) assert.ok(gap >= 0 && gap < 4, `${name} bounds ` + gaps.map((v) => v.toFixed(1)))
  }
  // The drive from Jesus Lane, the avenue, both sides of Chapel Court, the
  // path before the library, the one round the garages and the one that ends at the lane.
  const open = [
    'w161180038',
    'w27370197',
    'w27370196',
    'w27370198',
    'w161063845',
    'w86332914',
    'w161063843',
    'w92736314',
    'w86332936',
  ]
  for (const id of open) {
    const { points } = region.roads.find((f) => f.id === id)!
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.ceil(distance(a, b) / 0.5)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        if (p[0] < 640) assert.ok(streetClear(...p, 0.4), `${id} is closed at ${p}`)
      }
    }
  }
})
