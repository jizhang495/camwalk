import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Line3, Mesh, Raycaster, Vector3 } from 'three'
import {
  arcadeFloor,
  arcadePoint,
  arcadeYaw,
  centreLeaf,
  doorApproach,
  doorHalf,
  doorLocal,
  doorScreenHalfDepth,
  doorScreenWidth,
  doorSide,
  doorSwingDepth,
  hallPoint,
  hallYaw,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import { cameraArm, cameraRadius } from '../../client/src/three/cameraArm'
import { gamepadControls } from '../../client/src/three/gamepad'
import { arcadeCrossing } from '../../client/src/three/grandArcade/crossing'
import { doorMotion, glassDoors } from '../../client/src/three/grandArcade/doors'
import { jlGlassDoors } from '../../client/src/three/grandArcade/JlDoors'
import { jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { disposeGroup } from '../../client/src/three/kit'
import { clearance, radius, standingEyeHeight } from '../../client/src/three/motor'
import { walkHeight } from '../../client/src/three/walkHeight'

function at(v: number, u = 0) {
  const [x, z] = arcadePoint(u, v - lobbyDepth)
  return { x, z, y: walkHeight(x, z), yaw: arcadeYaw, pitch: 0 }
}

test('Grand Arcade glass is transparent in both directions and parks clear of all three passages', (t) => {
  const { root, swing } = glassDoors()
  t.after(() => disposeGroup(root))
  const flank = (doorHalf + doorScreenWidth + doorSide) / 2
  for (const open of [false, true]) {
    swing(open ? Math.PI / 2 : 0)
    root.updateMatrixWorld()
    for (const side of [-1, 1]) {
      for (const u of [-flank, -0.35, 0.35, flank]) {
        const { x, z } = at(3 * side, u)
        const ray = new Raycaster(
          new Vector3(x, arcadeFloor + 1.62, z),
          new Vector3(-side * Math.sin(arcadeYaw), 0, -side * Math.cos(arcadeYaw))
        )
        const hits = ray.intersectObject(root)
        if (open) assert.equal(hits.length, 0)
        else {
          assert.ok(hits.length)
          for (const { object } of hits) {
            assert.ok(object instanceof Mesh)
            assert.ok(object.material.transparent && !object.material.depthWrite)
          }
        }
      }
    }
  }
})

test('Grand Arcade doors hold for a second walker and the actual camera, then reverse without jumping', () => {
  const changes: boolean[] = []
  const advance = doorMotion((opening) => changes.push(opening))
  const listener = { current: at(8) }
  const visitor = { current: at(-9) }
  const walkers = new Map([['visitor', visitor]])
  const frame = (dt: number, camera = at(10)) =>
    advance(dt, camera, { listener, walkers, night: false, rain: true })
  const open = Math.PI / 2
  assert.equal(frame(0.1), 0)
  listener.current = at(4)
  const partial = frame(0.3)
  assert.ok(0 < partial && partial < open)
  assert.equal(frame(0.46), open)
  visitor.current = at(-1, 2.8)
  listener.current = at(-8)
  assert.equal(frame(2), open)
  walkers.clear()
  assert.equal(frame(2, at(0.8)), open)
  assert.equal(frame(0.9), open)
  const closing = frame(0.3)
  assert.ok(closing > 0 && closing < open)
  listener.current = at(-3.4)
  const reversed = frame(0.016)
  assert.ok(reversed > closing && reversed < closing + 0.1)
  assert.equal(frame(0.8), open)
  listener.current = at(-8)
  assert.equal(frame(2), 0)
  assert.deepEqual(changes, [true, false, true], 'No stale closing cue after a suspended frame')
  // A late mount, remote warp or sudden turn can skip the approach.
  assert.equal(frame(0.001, at(1.8)), open)
  assert.equal(doorMotion(() => assert.fail('Sound on mount'))(0.01, at(0), { night: true, rain: false }), open)
})

test('Grand Arcade doors close with one cue after an exact hold interval', () => {
  const strokes: number[] = []
  const advance = doorMotion((opening, seconds) => {
    assert.equal(opening, false)
    strokes.push(seconds)
  })
  const scene = { night: true, rain: false }
  const open = Math.PI / 2
  assert.equal(advance(0.016, at(0), scene), open)
  assert.equal(advance(1.1, at(8), scene), open)
  assert.deepEqual(strokes, [])
  assert.ok(advance(0.016, at(8), scene) < open)
  assert.equal(advance(0.6, at(8), scene), 0)
  assert.deepEqual(strokes, [0.6])
})

test('St Andrew’s doors rest open in clear daylight and still admit visitors in rain and at night', () => {
  const clear = { rain: false, night: false }
  const open = Math.PI / 2
  for (const weather of [
    { rain: true, night: false },
    { rain: false, night: true },
    { rain: true, night: true },
  ]) {
    const changes: boolean[] = []
    const advance = doorMotion((opening) => changes.push(opening))
    assert.equal(advance(0.016, at(12), clear), open)
    assert.equal(advance(4, at(12), clear), open)
    const closing = advance(0.3, at(12), weather)
    assert.ok(closing > 0 && closing < open)
    assert.equal(advance(0.31, at(12), weather), 0)
    const visitor = { current: at(6.65, -3) }
    const scene = { ...weather, walkers: new Map([['visitor', visitor]]) }
    const move = (v: number, u: number) => {
      visitor.current = at(v, u)
      return advance(1 / 60, at(12), scene)
    }
    for (let u = -3; u <= 3; u += 0.2) assert.equal(move(6.65, u), 0, 'Passing on the street')
    for (let v = -11; v <= 0; v += 12.8 / 60) {
      const angle = move(v, 0)
      if (v > -6) assert.ok(angle > 0, 'Anticipate a remote sprint')
      if (v > -1) assert.equal(angle, open, 'Admit the second walker')
    }
    assert.equal(advance(2, at(12), weather), 0)
    assert.ok(advance(0.1, at(12), clear) > 0)
    assert.equal(advance(0.6, at(12), clear), open)
    assert.deepEqual(changes, [false, true, true])
  }
})

test('A full sprint clears the four swinging leaves without slowing at either handover', (t) => {
  const { root, swing } = glassDoors()
  t.after(() => disposeGroup(root))
  const flank = (doorHalf + doorScreenWidth + doorSide) / 2
  const dt = 1 / 60,
    speed = 8 * 1.6
  const rail = new Line3(),
    nearest = new Vector3()
  for (const side of [-1, 1])
    for (const u of [-flank, 0, flank]) {
      const p = at(side * 13.4, u)
      const scene = { listener: { current: p }, night: true, rain: false }
      const advance = doorMotion(() => {})
      const crossing = arcadeCrossing()
      const forward = new Vector3(-side * Math.sin(arcadeYaw), 0, -side * Math.cos(arcadeYaw))
      const arm = cameraArm(new Vector3(), forward)
      let guided = false,
        resumed = false,
        early = false
      for (let i = 0; i < 120; i++) {
        const [, v] = doorLocal(p.x, p.z)
        const eye = new Vector3(p.x, p.y + standingEyeHeight, p.z)
        const camera = eye.clone().add(arm)
        const angle = advance(dt, camera, scene)
        if (angle > 0 && side * v > (side > 0 ? doorApproach.street : doorApproach.hall) + 2) early = true
        swing(angle)
        root.updateMatrixWorld()
        // Project the actual moving leaves onto the floor. Include a
        // half-thickness of bronze on each side of the glass.
        eye.y = camera.y = arcadeFloor
        for (const leaf of root.children) {
          leaf.localToWorld(rail.start.set(0, 0, 0))
          leaf.localToWorld(rail.end.set(centreLeaf.width, 0, 0))
          assert.ok(rail.closestPointToPoint(eye, true, nearest).distanceTo(eye) > radius + 0.025, 'Avatar')
          assert.ok(
            rail.closestPointToPoint(camera, true, nearest).distanceTo(camera) > cameraRadius + 0.025,
            'Camera'
          )
        }
        const dx = forward.x * speed,
          dz = forward.z * speed
        const step = crossing.step(p, dx, dz, 1, 0, dt)
        if (step) {
          assert.ok(!resumed)
          guided = true
        } else if (guided) {
          assert.ok(side * v < -(side > 0 ? 1.3 : doorSwingDepth + 0.48))
          resumed = true
        }
        const x = step?.x ?? dx,
          z = step?.z ?? dz
        assert.ok(Math.abs(Math.hypot(x, z) - speed) < 1e-8, 'Lost sprint speed at ' + v)
        p.x += x * dt
        p.z += z * dt
        p.y = walkHeight(p.x, p.z)
      }
      assert.ok(early && guided && resumed, 'Expected early opening, guidance and handover')
    }
})

test('Oblique and close starts clear the parked glass and both fixed sidelights at the requested pace', (t) => {
  const { root, swing } = glassDoors()
  t.after(() => disposeGroup(root))
  swing(Math.PI / 2)
  root.updateMatrixWorld()
  const rails = root.children.map(
    (leaf) =>
      new Line3(leaf.localToWorld(new Vector3()), leaf.localToWorld(new Vector3(centreLeaf.width, 0, 0)))
  )
  const point = new Vector3(),
    nearest = new Vector3()
  const dt = 1 / 60
  // Local x, signed depth and degrees off the approach axis. Include
  // starts within a stride of the tip and the back of a sidelight.
  const starts = [
    [2.5, 3.55, 30],
    [1.47, 2.05, 0],
    [1.75, 2.7, -30],
    [0.25, -3.59, 30],
    [2.075, -0.41, 30],
    [1.645, -0.435, -30],
  ]
  for (const [x, depth, degrees] of starts)
    for (const sign of [-1, 1])
      for (const speed of [4, 12.8]) {
        const p = at(depth, sign * x)
        p.yaw += (depth > 0 ? 0 : Math.PI) + (sign * degrees * Math.PI) / 180
        const dx = -speed * Math.sin(p.yaw),
          dz = -speed * Math.cos(p.yaw)
        const crossing = arcadeCrossing()
        for (let tick = 0; ; tick++) {
          assert.ok(tick < 120)
          const [u, v] = doorLocal(p.x, p.z)
          const label = [x, depth, degrees, sign, speed, u, v].join(' ')
          const gap = Math.hypot(
            Math.max(0, doorHalf - Math.abs(u), Math.abs(u) - doorHalf - doorScreenWidth),
            Math.max(0, Math.abs(v) - doorScreenHalfDepth)
          )
          assert.ok(gap > radius + clearance, 'Sidelight ' + label)
          point.set(p.x, arcadeFloor, p.z)
          for (const rail of rails)
            assert.ok(rail.closestPointToPoint(point, true, nearest).distanceTo(point) > radius + 0.025, label)
          const step = crossing.step(p, dx, dz, 1, 0, dt)
          if (!step) {
            assert.ok(depth > 0 ? v < -1.3 : v > doorSwingDepth + 0.48, 'Early handover ' + label)
            break
          }
          assert.ok(Math.abs(Math.hypot(step.x, step.z) - speed) < 1e-8, 'Changed speed ' + label)
          p.x += step.x * dt
          p.z += step.z * dt
          p.y = walkHeight(p.x, p.z)
        }
      }
})

for (const door of jlStreetEntrances) {
  test(`John Lewis ${door.id} street doors open into the guards and ignore other floors`, (t) => {
    const floor = arcadeFloor + door.base
    const yaw = hallYaw + door.yaw
    function position(v: number, u = 0, height = 0) {
      const [x, z] = hallPoint(...jlStreetPoint(door, u, door.doorZ + v))
      return { x, z, y: floor + height, yaw, pitch: 0 }
    }
    const changes: [boolean, string][] = []
    const { root, advance, swing } = jlGlassDoors(door, (opening, _, id) => changes.push([opening, id]))
    t.after(() => disposeGroup(root))
    const visitor = { current: position(0, 0, 5) }
    const scene = { night: false, rain: false, walkers: new Map([['visitor', visitor]]) }
    const frame = (dt: number, camera = position(-7)) => advance(dt, camera, scene)
    assert.equal(frame(0.016, position(0, 0, 5)), 0)
    visitor.current = position(3)
    assert.ok(frame(0.016) > 0)
    visitor.current = position(1)
    const open = Math.PI / 2
    assert.equal(frame(0.016), open)
    visitor.current = position(-8)
    assert.equal(frame(2, position(-0.6, 0, 1.62)), open)
    assert.equal(frame(1.1), open)
    assert.ok(frame(0.016) < open)
    assert.deepEqual(changes, [
      [true, door.id],
      [false, door.id],
    ])

    for (const angle of [0, open]) {
      swing(angle)
      root.updateMatrixWorld()
      for (const side of [-1, 1]) {
        const look = new Vector3(-side * Math.sin(yaw), 0, -side * Math.cos(yaw))
        for (const u of [-0.79, -0.34, 0.34, 0.79]) {
          const { x, z } = position(2 * side, u)
          const eye = new Vector3(x, floor + (angle ? 1.12 : 1.62), z)
          const hits = new Raycaster(eye, look).intersectObject(root)
          if (angle) assert.equal(hits.length, 0, 'Grips and glass clear the walking lane')
          else
            assert.ok(
              hits.length && hits.every(({ object }) => object instanceof Mesh && object.material.transparent)
            )
        }
      }
    }
    const latch = root.children[0].localToWorld(new Vector3(door.half / 2, 0, 0))
    assert.ok(latch.sub(root.position).dot(new Vector3(Math.sin(yaw), 0, Math.cos(yaw))) > 0)
  })
}

function guidance() {
  const { step, cancel } = arcadeCrossing()
  function move(p: ReturnType<typeof at>, f: number, strafe = 0) {
    const scale = 4 / Math.max(1, Math.hypot(f, strafe))
    const dx = (strafe * Math.cos(p.yaw) - f * Math.sin(p.yaw)) * scale
    const dz = (-strafe * Math.sin(p.yaw) - f * Math.cos(p.yaw)) * scale
    return step(p, dx, dz, f, strafe, 1 / 60)
  }
  return { move, cancel }
}

test('Grand Arcade guidance requires a clear approach and yields to a change of intent', () => {
  const { move, cancel } = guidance()
  const p = at(3)
  assert.equal(move(at(7), 1), undefined, 'Pavement')
  assert.equal(move(p, 0), undefined, 'Looking through the glass')
  assert.equal(move(p, 0, 1), undefined, 'Passing across the lobby')
  assert.equal(move(p, 1, 1), undefined, 'Moving diagonally across the doors')
  assert.equal(move(at(3, doorHalf + 0.2), 1), undefined, 'Facing a sidelight')
  assert.equal(move({ ...p, y: p.y + 0.5 }, 1), undefined, 'Airborne')
  assert.ok(move(p, 1))
  assert.ok(move(p, 0), 'Key release')
  assert.equal(move(p, -1), undefined, 'Reverse')
  assert.equal(move(p, 0), undefined)
  assert.ok(move(p, 1))
  assert.equal(move(p, 0, -1), undefined, 'Strafe')
  assert.ok(move(p, 1))
  assert.equal(move(p, 1, 1), undefined, 'Steer away while still holding forward')
  assert.ok(move(p, 1))
  cancel()
  assert.equal(move(p, 0), undefined, 'Pause or travel')
})

test('An offset approach leaves room for stick drift and yields immediately to a sidestep', () => {
  for (const sign of [-1, 1]) {
    const { move } = guidance()
    const p = at(4)
    p.yaw += (sign * Math.PI) / 9
    // Both walking directions still point within 25° of the passage.
    assert.ok(move(p, 1))
    assert.equal(move(p, 1, sign), undefined, sign > 0 ? 'W+D' : 'W+A')
    assert.equal(move(p, 1, sign), undefined, 'Re-engaged during a sidestep')

    const controls = gamepadControls()
    function stick(x: number, z: number) {
      const pad = {
        id: 'Xbox',
        connected: true,
        index: 0,
        mapping: 'standard',
        axes: [x, z],
        buttons: [],
      } as const
      controls.read([pad], false, true)
      return move(p, -controls.input.z, controls.input.x)
    }
    const offset = stick(sign * 0.1, -0.85)
    assert.ok(offset)
    const pace = 4 * Math.hypot(controls.input.x, controls.input.z)
    assert.ok(Math.abs(Math.hypot(offset.x, offset.z) - pace) < 1e-8)
    assert.equal(stick(sign * 0.48, -0.85), undefined)
    assert.ok(stick(0, -1))
    assert.ok(stick(0, 0), 'Coast on release')
    assert.equal(stick(0, 0.8), undefined, 'Reverse')
  }
})
