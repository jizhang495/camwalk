import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, PerspectiveCamera, Raycaster, Vector3 } from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { shopGlass } from '../../client/src/three/grandArcade/ShopDoors'
import { gateDepth, shopGates, type ShopGate } from '../../client/src/three/grandArcade/shopHours'
import { disposeGroup } from '../../client/src/three/kit'

const unit: ShopGate = {
  id: 'test-bay',
  level: 1,
  base: 5.12,
  room: 'mall',
  x: 33,
  s: 85,
  yaw: 0.224,
  opening: 2.42,
  head: 2.64,
  pocket: 1.4,
}
const night = { night: true, rain: false }

function setup(gate: ShopGate, ...others: ShopGate[]) {
  const [x, z] = hallPoint(gate.x, gate.s)
  const c = Math.cos(hallYaw + gate.yaw),
    s = Math.sin(hallYaw + gate.yaw)
  const origin = new Vector3(x, arcadeFloor + gate.base, z)
  const normal = new Vector3(s, 0, c)
  const tangent = new Vector3(c, 0, -s)
  function at(u: number, v: number, height = 1.61) {
    const p = origin
      .clone()
      .addScaledVector(tangent, u)
      .addScaledVector(normal, v - gateDepth)
    p.y += height
    return p
  }
  const { root, step } = shopGlass([gate, ...others])
  const model = { visible: true }
  const rooms = new Map([[gate.room, { model }]])
  const camera = new PerspectiveCamera(72, 1, 0.05, 120)
  function frame(v: number, dt: number, traffic = night) {
    camera.position.copy(at(0, v))
    camera.lookAt(at(0, 0))
    camera.updateMatrixWorld()
    step(dt, camera, traffic, rooms)
    root.updateMatrixWorld()
  }
  const parts = root.children as InstancedMesh[]
  function hits(u: number, side = 1) {
    return new Raycaster(at(u, side), normal.clone().multiplyScalar(-side)).intersectObject(root)
  }
  return { root, model, frame, parts, hits, origin, tangent, normal, camera, rooms, step }
}

test('Both faces of the shop doors close in glass and retract clear of the entire aperture', (t) => {
  const gate = { ...unit, pocket: 0.27 }
  const { root, parts, frame, hits } = setup(gate)
  t.after(() => disposeGroup(root))
  frame(6, 1)
  for (const side of [-1, 1]) {
    const glass = hits(side * 0.48, side)
    assert.ok(glass.length)
    for (const { object } of glass) {
      assert.ok(object instanceof InstancedMesh)
      assert.ok(!Array.isArray(object.material))
      assert.ok(object.material.transparent && !object.material.depthWrite)
    }
  }
  const versions = parts.map((p) => p.instanceMatrix.version)
  frame(6, 0.016)
  assert.deepEqual(
    parts.map((p) => p.instanceMatrix.version),
    versions
  )
  frame(-0.28, 0.016)
  for (const u of [-1.209, -0.42, 0, 0.42, 1.209]) assert.equal(hits(u).length, 0)
  frame(6, 1.39)
  assert.equal(hits(0.38).length, 0)
  assert.ok(hits(0.91).length)
  frame(6, 1)
  assert.ok(hits(0.38).length)
  frame(6, 0.016, { ...night, night: false })
  assert.equal(hits(0.38).length, 0)
})

test('Retracting leaves including dots and metal stay within the pocket at every shop width', (t) => {
  assert.ok(shopGates.some((g) => g.id === 'john-lewis-1'))
  for (const gate of [unit, { ...unit, pocket: 0.075 }, ...shopGates]) {
    const { root, parts, frame, origin, normal, tangent, model } = setup(gate)
    t.after(() => disposeGroup(root))
    const limit = gate.id === 'hall-uniqlo' ? 1.975 : gate.opening / 2 + gate.pocket
    const floor = Math.min(0, ...(gate.threshold ?? []))
    const matrix = new Matrix4(),
      p = new Vector3()
    for (const [v, dt] of [
      [6, 1],
      [1.49, 0.19],
      [0.08, 0.1],
    ]) {
      frame(v, dt)
      for (const part of parts) {
        const positions = part.geometry.getAttribute('position')
        assert.ok(part.count <= part.instanceMatrix.count)
        for (let i = 0; i < part.count; i++) {
          part.getMatrixAt(i, matrix)
          for (let j = 0; j < positions.count; j++) {
            p.fromBufferAttribute(positions, j).applyMatrix4(matrix).sub(origin)
            assert.ok(Math.abs(p.dot(tangent)) <= limit + 1e-4, gate.id)
            assert.ok(Math.abs(p.dot(normal) + gateDepth) < 0.022)
            assert.ok(p.y > floor && p.y < gate.head, gate.id)
            if (v < 1) assert.ok(Math.abs(p.dot(tangent)) > gate.opening / 2)
          }
        }
      }
    }
    if (!gate.pocket) assert.ok(parts.every((p) => p.count === 0))
    model.visible = false
    frame(6, 3)
    assert.ok(parts.every((p) => p.count === 0))
    model.visible = true
    frame(60, 3)
    assert.ok(parts.every((p) => p.count === 0))
    frame(6, 1)
    assert.ok(parts.every((p) => p.count > 0))
  }
})

test('The three batches draw only visible rooms and respect both XR eyes', (t) => {
  const neighbour: ShopGate = { ...unit, id: 'next', x: unit.x + 3, room: 'court' }
  const { root, parts, frame, camera, rooms, step } = setup(unit, neighbour)
  t.after(() => disposeGroup(root))
  frame(6, 1)
  const one = parts.map((p) => p.count)
  assert.equal(one.length, 3)
  assert.ok(one.every((n) => n > 0))
  rooms.set(neighbour.room, { model: { visible: true } })
  frame(6, 1)
  assert.deepEqual(
    parts.map((p) => p.count),
    one.map((n) => 2 * n)
  )
  camera.rotateY(Math.PI)
  camera.updateMatrixWorld()
  step(0.016, camera, night, rooms)
  assert.ok(parts.every((p) => !p.visible))
  step(0.016, camera, night, rooms, true)
  assert.deepEqual(
    parts.map((p) => p.count),
    one.map((n) => 2 * n)
  )
})
