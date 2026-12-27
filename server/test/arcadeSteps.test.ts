import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { escalator } from '../../client/src/three/grandArcade/courtFixtures'
import { movingSteps } from '../../client/src/three/grandArcade/EscalatorSteps'
import {
  advanceEscalators,
  escalatorBelt,
  escalatorHeight,
  escalatorTread,
} from '../../client/src/three/grandArcade/escalators'
import { jlEscalators } from '../../client/src/three/grandArcade/jlPlan'

// Also exercise a reversed bank and a landing below arcade ground level.
const pairs = [escalator, { ...jlEscalators[0], up: -1 as const }]

test('A passenger stays on the same moving tread from one comb to the other', () => {
  for (const e of pairs) {
    for (const u of [-e.track / 2, e.track / 2]) {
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

test('Both lanes match the physics clock before Three uploads the instance matrices', () => {
  const matrix = new Matrix4()
  const step = new Vector3()
  for (const e of pairs) {
    const mesh = movingSteps(e)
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
