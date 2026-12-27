import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, Raycaster, Vector3 } from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { escalator } from '../../client/src/three/grandArcade/courtFixtures'
import { escalatorBank } from '../../client/src/three/grandArcade/courtFurniture'
import { movingSteps } from '../../client/src/three/grandArcade/EscalatorSteps'
import {
  advanceEscalators,
  escalatorBelt,
  escalatorHeight,
  escalatorTread,
} from '../../client/src/three/grandArcade/escalators'
import { jlEscalators } from '../../client/src/three/grandArcade/jlPlan'
import { libraryEscalators } from '../../client/src/three/grandArcade/libraryPlan'
import { build, disposeGroup } from '../../client/src/three/kit'

// Also exercise a reversed bank and a landing below arcade ground level.
const banks = [escalator, { ...jlEscalators[0], up: -1 as const }, ...libraryEscalators]

test('Each library flight has one uphill lane stacked in the same well', (t) => {
  assert.equal(libraryEscalators.length, 2)
  const [lower, upper] = libraryEscalators
  assert.equal(upper.base, lower.base + lower.rise)
  const [ox, oz] = hallPoint(0, 0)
  const room = build((k) =>
    k.at(ox, arcadeFloor, oz, hallYaw, () => {
      for (const e of libraryEscalators) escalatorBank(k, e)
    })
  )
  t.after(() => disposeGroup(room))
  room.updateMatrixWorld()
  // The underside of the upper flight hides its treads from a rider below.
  const [x, z] = hallPoint(lower.x, lower.s)
  const eye = new Vector3(x, arcadeFloor + escalatorHeight(lower, 0) + 1.62, z)
  const [hit] = new Raycaster(eye, new Vector3(0, 1, 0)).intersectObject(room)
  assert.ok(hit && hit.distance > 1)
  assert.notEqual(hit.object.name, upper.id + '-steps')
  for (const e of libraryEscalators) {
    assert.deepEqual([e.x, e.s, e.yaw], [lower.x, lower.s, lower.yaw])
    assert.deepEqual(e.lanes, [0])
    for (const u of [-e.track / 2, 0, e.track / 2]) assert.equal(escalatorBelt(e, u, 0), e.speed)
    assert.equal(escalatorBelt(e, e.track, 0), 0)
    const mesh = room.getObjectByName(e.id + '-steps')
    assert.ok(mesh instanceof InstancedMesh)
    assert.equal(mesh.count, e.count + 1)
    // The moving steps belong to the library section, including on
    // the upper run. Catch up with the clock only on re-entering it.
    const version = mesh.instanceMatrix.version
    room.visible = false
    advanceEscalators(0.1)
    room.updateMatrixWorld()
    assert.equal(mesh.instanceMatrix.version, version)
    room.visible = true
    room.updateMatrixWorld()
    assert.equal(mesh.instanceMatrix.version, version + 1)
  }
})

test('A passenger stays on the same moving tread from one comb to the other', () => {
  for (const e of banks) {
    if (!e.single) {
      assert.deepEqual(e.lanes, [-e.track / 2, e.track / 2])
      assert.equal(escalatorBelt(e, 0, 0), 0)
      assert.equal(escalatorBelt(e, e.track / 2, 0), e.up * e.speed)
      assert.equal(escalatorBelt(e, -e.track / 2, 0), -e.up * e.speed)
    }
    for (const u of e.lanes) {
      const speed = escalatorBelt(e, u, 0)
      const start = Math.sign(speed) * (e.pitch / 2 - e.comb)
      for (let tick = 0; tick / 60 <= (2 * e.comb - e.pitch) / e.speed; tick++) {
        const time = tick / 60
        const centre = start + speed * time
        const height = escalatorHeight(e, centre) + 0.013
        // Include a shoe exactly on the leading edge, with the rounding
        // error of converting between a world position and local metres.
        const edge = Math.max(-e.comb, Math.fround(300 + centre - e.pitch / 2) - 300)
        for (const foot of [edge, centre - 0.43 * e.pitch, centre + 0.43 * e.pitch])
          assert.ok(Math.abs(escalatorTread(e, u, foot, time) - height) < 1e-6)
      }
      for (const z of [-e.comb - 0.1, e.comb + 0.1])
        assert.equal(escalatorTread(e, u, z), escalatorHeight(e, z))
    }
  }
})

test('Every lane matches the physics clock before Three uploads the instance matrices', () => {
  const matrix = new Matrix4()
  const step = new Vector3()
  for (const e of banks) {
    const mesh = movingSteps(e)
    assert.equal(mesh.count, (e.single ? 1 : 2) * (e.count + 1))
    const start = Array.from({ length: mesh.count }, (_, i) => {
      mesh.getMatrixAt(i, matrix)
      return step.setFromMatrixPosition(matrix).z
    })
    let time = 0
    // Frames may repeat or catch up on multiple ticks, including a
    // flight that re-enters view after several full pitches of travel.
    for (const ticks of [1, 0, 3, 40, 2, 211, 1]) {
      const version = mesh.instanceMatrix.version
      for (let i = 0; i < ticks; i++) advanceEscalators(1 / 60)
      time += ticks / 60
      mesh.updateMatrixWorld()
      assert.equal(mesh.instanceMatrix.version, version + Number(ticks > 0))
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix)
        const { x, y, z } = step.setFromMatrixPosition(matrix)
        assert.ok(e.lanes.some((lane) => Math.abs(x - lane) < 1e-6))
        const travel = escalatorBelt(e, x, 0) * time
        const wraps = (start[i] + travel - z) / e.pitch
        assert.ok(Math.abs(wraps - Math.round(wraps)) < 2e-6)
        for (const foot of [z - 0.45 * e.pitch, z + 0.45 * e.pitch]) {
          if (Math.abs(foot) > e.comb) continue
          assert.ok(Math.abs(escalatorTread(e, x, foot) - e.base - y) < 1e-6)
        }
      }
    }
    mesh.dispose()
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
})
