import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, Raycaster, Vector3 } from 'three'
import {
  arcadeFloor,
  arcadePoint,
  arcadeYaw,
  doorGuard,
  doorHalf,
  doorSide,
  hallPoint,
  hallYaw,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import { arcadeCrossing } from '../../client/src/three/grandArcade/crossing'
import { doorMotion, glassDoors } from '../../client/src/three/grandArcade/doors'
import { jlGlassDoors } from '../../client/src/three/grandArcade/JlDoors'
import { jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { disposeGroup } from '../../client/src/three/kit'
import { walkHeight } from '../../client/src/three/walkHeight'

function at(v: number, u = 0) {
  const [x, z] = arcadePoint(u, v - lobbyDepth)
  return { x, z, y: walkHeight(x, z), yaw: arcadeYaw, pitch: 0 }
}

test('Grand Arcade glass is transparent in both directions and parks clear of all three passages', (t) => {
  const { root, swing } = glassDoors()
  t.after(() => disposeGroup(root))
  const flank = (doorHalf + doorGuard.width + doorSide) / 2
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
    advance(dt, camera, { listener, walkers, night: false, rain: false })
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
  assert.equal(
    doorMotion(() => assert.fail('Sound on mount'))(0.01, at(0), { night: false, rain: false }),
    open
  )
})

test('Grand Arcade doors close with one cue after an exact hold interval', () => {
  const strokes: number[] = []
  const advance = doorMotion((opening, seconds) => {
    assert.equal(opening, false)
    strokes.push(seconds)
  })
  const scene = { night: false, rain: false }
  const open = Math.PI / 2
  assert.equal(advance(0.016, at(0), scene), open)
  assert.equal(advance(1.1, at(8), scene), open)
  assert.deepEqual(strokes, [])
  assert.ok(advance(0.016, at(8), scene) < open)
  assert.equal(advance(0.6, at(8), scene), 0)
  assert.deepEqual(strokes, [0.6])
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

test('Grand Arcade guidance requires a clear approach and yields to a change of intent', () => {
  const { step, cancel } = arcadeCrossing()
  const move = (p: ReturnType<typeof at>, f: number, strafe = 0) =>
    step(
      p,
      4 * (strafe * Math.cos(arcadeYaw) - f * Math.sin(arcadeYaw)),
      -4 * (strafe * Math.sin(arcadeYaw) + f * Math.cos(arcadeYaw)),
      f,
      4,
      1 / 60
    )
  const p = at(3)
  assert.equal(move(at(7), 1), undefined, 'Pavement')
  assert.equal(move(p, 0), undefined, 'Looking through the glass')
  assert.equal(move(p, 0, 1), undefined, 'Passing across the lobby')
  assert.equal(move(p, 1, 1), undefined, 'Moving diagonally across the doors')
  assert.equal(move(at(3, doorHalf + 0.2), 1), undefined, 'Facing a guard')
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
