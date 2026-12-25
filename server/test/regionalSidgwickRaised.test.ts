import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import {
  bay,
  courtLevel,
  courtTree,
  east,
  heights,
  inWing,
  north,
  onSteps,
  pierPlaces,
  plan,
  raisedCeilings,
  raisedFloors,
  raisedOpen,
  sculpture,
  south,
  stairs,
  stepsLong,
  wings,
  type Steps,
} from '../../client/src/three/regional/sidgwickRaisedPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const ids = [north, east, south]
const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const length = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)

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
const place = ([x, z]: Vec2) => {
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  return p
}
/** Walk along a line on the floor. Returns the place where the walker ends. */
function stroll(line: Vec2[], about: string, arrives = true) {
  const p = place(line[0])
  for (const [u, v] of line.slice(1)) {
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 1.6) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z)
      assert.ok(Math.abs(gap) < 0.13, `${about} is ${gap} m off the floor at ${p.x},${p.z}`)
    }
    if (arrives) assert.ok(distance([p.x, p.z], [u, v]) < 0.15, `${about} stops at ${p.x},${p.z}`)
  }
  return p
}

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
    this.check(args.slice(0, 6) as number[], 12)
    assert.ok(
      (args.slice(3, 6) as number[]).every((n) => n > 0),
      this.id + ' has an empty box ' + args.join()
    )
    return super.box(...args)
  }
  override cyl(...args: Parameters<Kit['cyl']>) {
    this.check(args.slice(0, 6) as number[], 48)
    return super.cyl(...args)
  }
}

test('The three wings are finite and stay within their budgets', async () => {
  for (const id of ids) {
    const { default: model } = await import(`../../client/src/three/blocks/${id}.ts`),
      site = region.buildings.find((b) => b.id === id)!,
      k = new Meter(id)
    rigid(k, foundationLevel(site), () => assert.ok(model.mass(k, site)))
    model.paint?.(k, site)
    assert.ok(k.triangles < 60000, id + ' has ' + k.triangles)
  }
})

test('The podium faces up, lies over the ground and its steps meet the ground', () => {
  for (const { way, corners } of raisedFloors) {
    const area = corners.reduce((sum, [x, , z], i) => {
      const [u, , v] = corners[(i + 1) % 4]
      return sum + z * u - x * v
    }, 0)
    assert.ok(area > 0.5, way + ' faces down')
    for (const [x, y, z] of corners) {
      const above = y - terrainHeight(x, z)
      assert.ok(above > 0 && above < 0.8, `${way} is ${above} m over the ground at ${x},${z}`)
    }
  }
  for (const [name, steps] of Object.entries(stairs) as [string, Steps][])
    for (const t of [0.1, 0.5, 0.9]) {
      const s = stepsLong(steps) * t,
        [head, foot, street] = [-0.3, steps.run + 0.1, steps.run + 0.6].map((out) =>
          walkHeight(...plan(...onSteps(steps, s, out)))
        )
      assert.ok(Math.abs(head - steps.top) < 0.02, `${name} steps start at ${head}`)
      assert.ok(Math.abs(foot - street) < 0.09, `${name} steps end ${foot - street} m over the ground`)
    }
})

test('People walk under every wing in both directions and up the steps on all sides', () => {
  for (const id of ids)
    for (const [i, walk] of raisedOpen[id].walks.entries()) {
      stroll(walk, `${id} walk ${i}`)
      stroll(walk.slice().reverse(), `${id} walk ${i} back`)
    }
  for (const [name, steps] of Object.entries(stairs) as [string, Steps][]) {
    const line = [-1.2, steps.run + 1.2].map((out) => plan(...onSteps(steps, stepsLong(steps) * 0.45, out)))
    stroll(line, `${name} steps down`)
    stroll(line.reverse(), `${name} steps up`)
  }
  // The mapped ramp beside the Austin Robinson Building.
  const ramp = way('w132558177')
  stroll(ramp, 'the ramp')
  stroll(ramp.slice().reverse(), 'the ramp back')
})

test('A route leads from the promenade through the court to the car park and back', () => {
  const [promenade, carPark] = [plan(34, -11.5), plan(45, 77)]
  for (const [from, to] of [
    [promenade, carPark],
    [carPark, promenade],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.2, 'No route')
    assert.ok(length(route) < 102, `the route takes ${length(route)} m`)
  }
})

test('The piers stop a walker and stand clear of the ways between them', () => {
  for (const name of Object.keys(wings) as (keyof typeof wings)[]) {
    const at = inWing(wings[name])
    for (const [x, z] of pierPlaces(name)) {
      assert.ok(!streetClear(...at(x, z)), `${name} pier at ${x}`)
      const free = x + bay(wings[name])
      if (name === 'north' && free < 30 && z > -4)
        assert.ok(streetClear(...at(free, z), 0.3), `${name} bay at ${free}`)
    }
  }
  const at = inWing(wings.north),
    x = 5 * bay(wings.north)
  const p = stroll([at(x, 2.5), at(x, -3)], 'the way into a pier', false)
  const reached = distance([p.x, p.z], at(x, -1.25))
  assert.ok(reached < 0.6, `The walker stops ${reached} m before the pier`)
  for (const { at } of [courtTree, ...sculpture]) assert.ok(!streetClear(...plan(...at)))
})

test('The storeys leave headroom over a walker who jumps', () => {
  assert.ok(raisedCeilings.every(({ low }) => low - courtLevel > 2.6) && heights.slabLow > heights.flat)
  const at = inWing(wings.south),
    p = place(at(7 * bay(wings.south), -4.4))
  let top = 0
  for (let i = 0; i < 120; i++) {
    motor.move(body, capsule, p, 0, 0, i === 10 && 'variable')
    world.step()
    top = Math.max(top, p.y - courtLevel)
  }
  assert.ok(top > 0.3 && top + 1.8 < heights.flat + 0.1, `A jump reaches ${top} m`)
  assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.1)
})
