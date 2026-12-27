import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import { escalator } from '../../client/src/three/grandArcade/courtFixtures'
import {
  advanceEscalators,
  escalatorBelt,
  escalatorHeight,
  escalatorLocal,
  escalatorPoint,
  escalatorTime,
  escalatorTread,
  treadCentre,
  treadHeight,
} from '../../client/src/three/grandArcade/escalators'
import { jlEscalators } from '../../client/src/three/grandArcade/jlPlan'
import { libraryEscalators } from '../../client/src/three/grandArcade/libraryPlan'
import { movingStep, restingFeet, rideStep, visitingFeet } from '../../client/src/three/grandArcade/riding'
import { castleEscalator } from '../../client/src/three/grandArcade/upperCourt'
import { axisHeight, gravity, halfHeight, pedestrian, radius } from '../../client/src/three/motor'

test('Both soles settle on one moving step, even with the ankles just behind a riser', () => {
  for (const e of [escalator, castleEscalator, jlEscalators[2], ...libraryEscalators]) {
    for (const u of e.lanes) {
      const dir = Math.sign(escalatorBelt(e, u, 0))
      const yaw = hallYaw + e.yaw + (dir > 0 ? Math.PI : 0)
      // Cover a complete pitch, including either side of the nosing.
      for (let i = -100; i <= 100; i++) {
        const along = (i * e.pitch) / 200
        const [x, z] = hallPoint(...escalatorPoint(e, u, along))
        const belt = movingStep({ x, y: arcadeFloor + escalatorHeight(e, along), z, yaw, pitch: 0 })
        assert.ok(belt)
        const step = restingFeet(belt, yaw)
        const [, foot] = escalatorLocal(
          e,
          ...hallLocal(x + step.x - 0.055 * Math.sin(yaw), z + step.z - 0.055 * Math.cos(yaw))
        )
        assert.ok(Math.hypot(step.x, step.z) < e.pitch / 2 + 0.0002)
        for (const offset of [-0.11, 0, 0.11])
          assert.ok(Math.abs(arcadeFloor + escalatorTread(e, u, foot + offset) - step.y) < 0.0001)
      }
    }
  }
})

test('A visitor stays on one tread when observed on alternate sides of a moving nosing', () => {
  const e = jlEscalators[3]
  for (const dir of [-1, 1]) {
    const visit = visitingFeet()
    const lane = (dir * e.track * e.up) / 2
    const yaw = hallYaw + e.yaw + (dir > 0 ? Math.PI : 0)
    const start = escalatorTime()
    const speed = dir * e.speed
    const first = treadCentre(e, speed, 0)
    const centre = () => first + speed * (escalatorTime() - start)
    const edge = () => centre() + e.pitch / 2 - 0.055 * dir
    function observe(along = edge(), u = lane, jump = 0) {
      const [x, z] = hallPoint(...escalatorPoint(e, u, along))
      const y = arcadeFloor + escalatorHeight(e, along) + jump
      const pose = Object.freeze({ x, y, z, yaw, pitch: 0 })
      return visit(movingStep(pose), y, yaw)
    }

    for (let frame = 0; frame < 180; frame++) {
      const along = edge() + (frame % 2 ? 0.02 : -0.02)
      const step = observe(along)
      if (frame < 6) assert.equal(step, undefined)
      if (frame > 6) {
        assert.ok(step)
        const [x, z] = hallPoint(...escalatorPoint(e, lane, along))
        const [, foot] = escalatorLocal(e, ...hallLocal(x + step.x, z + step.z))
        assert.ok(Math.abs(foot + 0.055 * dir - centre()) < 1e-6)
        assert.ok(Math.abs(step.y - arcadeFloor - treadHeight(e, centre())) < 1e-6)
      }
      advanceEscalators(1 / 60)
    }

    // Walking at 240 fps covers only a few millimetres per frame.
    for (let i = 1; i <= 120; i++) {
      if (i % 4 === 0) advanceEscalators(1 / 60)
      const step = observe(edge() + (dir * 1.6 * i) / 240)
      if (i > 16) assert.equal(step, undefined)
    }
    function settle() {
      assert.equal(observe(), undefined)
      advanceEscalators(0.12)
      assert.ok(observe())
    }
    settle()
    assert.equal(observe(edge(), lane + 0.03), undefined)
    settle()
    assert.equal(observe(edge(), -lane), undefined)
    settle()
    assert.equal(observe(edge(), lane, 0.12), undefined)
    settle()
    assert.equal(observe(dir * (e.comb + 0.1)), undefined)
    assert.equal(observe(), undefined)
    // A final interpolated walking packet and the next network
    // correction can together exceed the tolerance for a single step.
    advanceEscalators(0.12)
    assert.ok(observe(edge() + dir * 0.065))
    advanceEscalators(0.08)
    assert.ok(observe(edge() + dir * 0.09))
  }
})

test('An idle rider keeps pace with the escalator through both flat sections and the incline', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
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
  const motor = pedestrian(world)
  const body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  t.after(() => {
    motor.dispose()
    world.free()
  })

  // Include the steepest flight and one directly below other moving belts.
  for (const e of [escalator, castleEscalator, jlEscalators[0], ...libraryEscalators]) {
    for (const centre of e.lanes) {
      const dir = Math.sign(escalatorBelt(e, centre, 0))
      const label = e.id + (dir > 0 ? ' up' : ' down')
      const yaw = hallYaw + e.yaw + (dir < 0 ? Math.PI : 0)
      const entry = -dir * (e.comb + 0.25)
      const [x, z] = hallPoint(...escalatorPoint(e, centre, entry))
      const p = { x, y: arcadeFloor + escalatorHeight(e, entry), z, yaw, pitch: 0 }
      const local = () => escalatorLocal(e, ...hallLocal(p.x, p.z))
      function walk() {
        motor.move(body, capsule, p, 3 * Math.sin(yaw), 3 * Math.cos(yaw), false)
        world.step()
      }
      motor.place(body, p)
      world.step()
      assert.equal(movingStep(p), undefined)
      for (let i = 0; i < 6; i++) walk()
      const [lane, start] = local()
      assert.ok(dir * start < -e.run / 2, label + ' lead-in')
      const dt = world.timestep
      const ticks = Math.ceil((e.comb - dir * start) / (e.speed * dt))
      // Checking only at the exit would miss a slide down the ramp or
      // a slow ascent followed by a sudden correction onto the landing.
      for (let tick = 1; tick <= ticks; tick++) {
        const belt = movingStep(p)
        assert.ok(belt && motor.supported, label + ' lost support')
        assert.equal(belt.pair, e, label)
        const y = p.y
        rideStep(body, p, belt, dt)
        world.step()
        const [u, along] = local()
        assert.ok(Math.abs(along - start - dir * tick * dt * e.speed) < 0.0001, label + ' drift')
        assert.ok(Math.abs(u - lane) < 0.0001, label + ' sideways drift')
        assert.ok(Math.abs(p.y - y) < 0.01, label + ' abrupt rise')
        const q = body.translation()
        assert.ok(Math.hypot(q.x - p.x, q.y - p.y - axisHeight, q.z - p.z) < 0.0001, label + ' body')
        assert.equal(
          world.intersectionWithShape(q, capsule.rotation(), capsule.shape, undefined, undefined, capsule),
          null,
          label
        )
        // Branch from the middle of the ride to check a manual jump,
        // then resume the uninterrupted journey to the exit comb.
        if (tick === Math.floor(ticks / 2)) {
          const resume = motor.mark(p)
          const feet = p.y
          motor.move(body, capsule, p, belt.x, belt.z, 'variable', false)
          world.step()
          assert.ok(!motor.supported && p.y > feet + 0.06, label + ' jump')
          resume(body, p)
          world.step()
        }
      }
      assert.equal(movingStep(p), undefined, label + ' release')
      for (let i = 0; i < 8; i++) walk()
      assert.ok(motor.supported && dir * local()[1] > e.comb + 0.35, label + ' exit')
      assert.ok(Math.abs(p.y - arcadeFloor - escalatorHeight(e, dir * e.comb)) < 0.005, label + ' landing')
    }
  }
})
