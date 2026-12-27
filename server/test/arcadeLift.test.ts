import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { Raycaster, Vector3 } from 'three'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import { arcadeSelfOpacity } from '../../client/src/three/grandArcade/cover'
import { first, second } from '../../client/src/three/grandArcade/levels'
import { libraryLiftHall } from '../../client/src/three/grandArcade/libraryLift'
import { libraryCeiling, libraryLift } from '../../client/src/three/grandArcade/libraryPlan'
import { liftCar } from '../../client/src/three/grandArcade/LiftCar'
import { liftMotion, type LiftMotion } from '../../client/src/three/grandArcade/liftMotion'
import {
  liftDepth,
  liftDoor,
  liftHead,
  liftHeight,
  liftLocal,
  liftPoint,
} from '../../client/src/three/grandArcade/liftPlan'
import { liftAction, makeLifts, passengerFloor, passengerLifts } from '../../client/src/three/grandArcade/lifts'
import { build, disposeGroup } from '../../client/src/three/kit'
import { gravity, halfHeight, pedestrian, radius } from '../../client/src/three/motor'

function advance(car: LiftMotion, seconds: number, sensors?: Parameters<LiftMotion['step']>[1]) {
  for (let i = 0; i < seconds * 60; i++) car.step(1 / 60, sensors)
}

test('A short chase camera can see out of the car at a stop and between floors', () => {
  for (const lift of makeLifts()) {
    const [x, z] = hallPoint(...liftPoint(lift, 0, -liftDepth / 2))
    for (let i = 0; i < lift.stops.length; i++) {
      const stop = lift.stops[i]
      const next = lift.stops[i + 1] ?? stop
      for (const h of [stop, (stop + next) / 2]) {
        const p = { x, z, y: arcadeFloor + h, yaw: 0, pitch: 0 }
        assert.equal(arcadeSelfOpacity(p, 0.71), 0, lift.name)
        assert.ok(Math.abs(arcadeSelfOpacity(p, 1.3) - 0.5) < 1e-6)
        assert.equal(arcadeSelfOpacity(p, 2), 1)
      }
    }
  }
  const outside = { x: 5.45, y: 0, z: -10, yaw: 0, pitch: 0 }
  assert.equal(arcadeSelfOpacity(outside, 0.71), 1)
})

test('Grand Arcade lifts answer calls independently and carry riders continuously through intervening floors', () => {
  const stops = [-4.25, 0, first, second]
  const car = liftMotion(stops, 1)
  const other = liftMotion(stops, 2)
  assert.equal(car.call(-1), false)
  assert.equal(car.choose(2), false)
  assert.ok(car.call(0))
  assert.ok(car.called(0))
  advance(car, 5)
  assert.ok(car.passable)
  assert.equal(car.called(0), false)
  assert.equal(car.y, stops[0])
  const rider = { occupied: true }
  assert.ok(car.call(2))
  advance(car, 5, rider)
  assert.ok(car.passable)
  assert.ok(car.choose(3))
  car.step(0.8, rider)
  const indicators = new Set<number>()
  let steps = 0
  while (car.phase === 'moving' && steps++ < 600) {
    const y = car.y
    indicators.add(car.indicator)
    assert.equal(car.open, 0)
    assert.equal(car.passable, false)
    car.step(1 / 60, rider)
    assert.ok(car.y > y && car.y - y < 0.05)
  }
  assert.ok(steps > 300)
  assert.deepEqual([...indicators], [0, 1, 2, 3])
  assert.ok(car.called(2), 'Passing a landing does not acknowledge a call')
  assert.equal(car.y, second)
  advance(car, 5, rider)
  assert.ok(car.passable)
  advance(car, 9)
  assert.equal(car.y, first, 'Queued call served after exit')
  assert.equal(car.called(2), false)
  assert.ok(car.passable)
  assert.equal(other.y, first)
  assert.equal(other.open, 0)
})

test('A crossing walker reverses the lift doors and prevents departure until clear', () => {
  const car = liftMotion([0, first])
  car.step(0.8, { occupied: true })
  assert.ok(car.passable, 'A reconnect inside a parked car can exit')
  car.choose(1)
  car.step(0.4, { occupied: true })
  const closing = car.open
  assert.ok(closing > 0 && closing < 1)
  car.step(0.02, { blocked: true })
  assert.ok(car.open > closing && car.open < closing + 0.05)
  advance(car, 6, { occupied: true, blocked: true })
  assert.ok(car.passable)
  assert.equal(car.y, 0)
  advance(car, 6, { occupied: true })
  assert.equal(car.y, first)
  assert.ok(car.passable)
})

test('Central Library leaves and trims clear only the served landing on both sides', (t) => {
  const [x, z] = hallPoint(0, 0)
  const hall = build((k) => k.at(x, arcadeFloor, z, hallYaw, () => libraryLiftHall(k)))
  const motion = liftMotion(libraryLift.stops)
  const { root, update } = liftCar({ ...libraryLift, motion })
  t.after(() => {
    disposeGroup(root)
    disposeGroup(hall)
  })
  hall.updateMatrixWorld()
  const yaw = hallYaw + libraryLift.yaw
  const edge = liftDoor / 2 - 0.002
  for (const floor of libraryLift.stops.keys()) {
    assert.ok(floor === 0 ? motion.call(floor) : motion.choose(floor))
    motion.step(10, { occupied: true })
    update()
    root.updateMatrixWorld()
    for (const [i, y] of libraryLift.stops.entries()) {
      for (const side of [-1, 1]) {
        const direction = new Vector3(-side * Math.sin(yaw), 0, -side * Math.cos(yaw))
        for (const u of [-edge, 0, edge]) {
          const [x, z] = hallPoint(...liftPoint(libraryLift, u, side * 0.28))
          for (const h of [0.02, 1.2, liftHead - 0.02]) {
            const ray = new Raycaster(new Vector3(x, arcadeFloor + y + h, z), direction, 0, 0.56)
            assert.equal(ray.intersectObjects([hall, root]).length > 0, i !== floor)
          }
        }
      }
    }
  }
})

// Reuse the actual landings, shaft walls and door heads without loading
// the rest of the city's terrain, scenery or street furniture.
function landings(world: R.World) {
  const points: number[] = []
  arcadeSurfaces(
    () => {},
    ([x, z], [u, v], high, low, top = high, base = low) => {
      points.push(x, low, z, u, base, v, u, top, v, x, low, z, u, top, v, x, high, z)
    },
    (a, b, c) => points.push(...a, ...b, ...c),
    () => {}
  )
  const indices = Uint32Array.from({ length: points.length / 3 }, (_, i) => i)
  world.createCollider(R.ColliderDesc.trimesh(Float32Array.from(points), indices))
}

test('A pedestrian can call, board, ride and walk out at every public lift landing', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
  landings(world)
  const cars = makeLifts()
  const bank = passengerLifts(world, R, () => {}, cars)
  const motor = pedestrian(world)
  const player = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), player)
  t.after(() => {
    bank.dispose()
    motor.dispose()
    world.free()
  })
  assert.equal(cars.length, 5)
  assert.ok(cars.some((car) => car.id === libraryLift.id))
  assert.ok(libraryLift.stops.at(-1)! + liftHeight + 0.14 <= libraryCeiling, 'Library car roof clearance')
  for (const lift of cars) {
    const { motion, stops, name } = lift
    const library = lift.id === libraryLift.id
    assert.equal(lift.labels[motion.floor], library ? '1' : 'G', name + ' entrance level')
    assert.equal(motion.y, stops[motion.floor])
    const yaw = hallYaw + lift.yaw
    const top = stops.length - 1
    function at(depth: number, floor: number) {
      const [x, z] = hallPoint(...liftPoint(lift, 0, depth))
      return { x, y: arcadeFloor + stops[floor], z, yaw, pitch: 0 }
    }
    const p = at(1.2, top)
    const depth = () => liftLocal(lift, ...hallLocal(p.x, p.z))[1]
    const walkers = new Map<string, { current: typeof p }>()
    motor.place(player, p)
    world.step()
    function walk(frames: number, speed = 0) {
      for (let i = 0; i < frames; i++) {
        const y = p.y
        if (bank.step(p, world.timestep, walkers)) {
          assert.ok(Math.abs(p.y - arcadeFloor - motion.y) < 0.025, name + ' rider lost the floor')
          motor.place(player, p)
        } else motor.move(player, capsule, p, speed * Math.sin(yaw), speed * Math.cos(yaw), false)
        world.step()
        assert.ok(Math.abs(p.y - y) < 0.055, name + ' discontinuity at ' + p.y)
      }
    }
    function arrive(floor: number) {
      for (let i = 0; i < 900 && (!motion.passable || motion.floor !== floor); i++) walk(1)
      assert.equal(motion.floor, floor, name)
      assert.ok(motion.passable, name)
      assert.ok(Math.abs(p.y - arcadeFloor - stops[floor]) < 0.025, name)
    }
    walk(30, -4)
    assert.ok(depth() >= radius && depth() < 0.4, name + ' closed shaft')
    assert.ok(bank.offer)
    assert.equal(bank.offer.lift, lift)
    assert.equal(bank.offer.landing, top)
    assert.ok(liftAction(bank.offer, top))
    arrive(top)
    // Stop on the way down at every floor. Ride all the way back up.
    for (let floor = top; floor >= 0; floor--) {
      const next = floor ? floor - 1 : top
      walk(48, -4)
      assert.ok(Math.abs(depth() + liftDepth - radius) < 0.05, name + ' cabin back at ' + lift.labels[floor])
      assert.ok(bank.offer?.inside)
      assert.ok(liftAction(bank.offer, next))
      walkers.set('crossing', { current: at(0, floor) })
      walk(60)
      assert.ok(motion.passable && motion.floor === floor, name + ' remote sill')
      walkers.clear()
      arrive(next)
      walk(28, 3)
      assert.ok(Math.abs(depth()) < 0.1, name + ' exiting')
      walk(240)
      assert.ok(motion.passable, name + ' local sill')
      walk(24, 3)
      assert.ok(depth() > 1 && !bank.offer?.inside, name + ' landing')
    }
    walk(250)
    const passer = at(1.45, top)
    passer.yaw += Math.PI / 2
    walkers.set('passer', { current: passer })
    walk(60)
    assert.ok(motion.idle, name + ' passing across the door')
    passer.yaw = yaw
    walk(60)
    assert.ok(motion.passable, name + ' visitor facing a parked car')
    walkers.clear()
    const other = at(-0.8, top)
    walkers.set('rider', { current: other })
    const shopper = { ...other, y: arcadeFloor + 0.525 }
    if (library) walkers.set('below', { current: shopper })
    other.y += (stops[top - 1] - stops[top]) / 2
    walk(1)
    assert.ok(Math.abs(motion.y + arcadeFloor - other.y) < 0.001, name + ' remote car')
    assert.equal(passengerFloor(shopper), undefined, 'A lower shop shares only the plan position')
    other.y = arcadeFloor + stops[top - 1]
    assert.equal(passengerFloor(other), arcadeFloor + motion.y, name + ' between interpolation and physics')
    walk(60)
    assert.ok(motion.passable && motion.floor === top - 1, name + ' remote arrival')
    walk(30, -4)
    assert.ok(depth() >= radius && depth() < 0.4, name + ' only the served landing opens')
    walkers.clear()
    walk(1)
    assert.equal(passengerFloor(other), undefined, name + ' observer released')
  }
})

test('An idle observer follows remote feet without displacing a local rider', () => {
  const car = liftMotion([0, first, second])
  car.call(1)
  car.step(0.05, { remoteY: first })
  advance(car, 1, { remoteY: second })
  assert.ok(car.called(1))
  assert.ok(car.passable)
  for (const remoteY of [9.5, 8.5, 8.5, 7.5]) {
    car.step(0.1, { remoteY })
    assert.equal(car.y, remoteY)
    assert.equal(car.open, 0)
  }
  advance(car, 4) // Lost connection between landings
  assert.equal(car.y, first)
  assert.ok(car.passable)
  assert.equal(car.called(1), false)
  advance(car, 2, { occupied: true, remoteY: 0 })
  assert.equal(car.y, first)
  assert.ok(car.passable)
})
