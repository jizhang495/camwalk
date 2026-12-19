import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, Vector3 } from 'three'
import { saxCase, saxYaw } from '@camwalk/shared'
import { coinFlight, tipCoins } from '../../client/src/three/life/tipCoins'

test('Player tips wait for the arm swing and give a single landing cue, even after a frame skip', () => {
  const tips = tipCoins()
  try {
    tips.fromPlayer({ ...saxCase, z: saxCase.z - 2, y: 0, yaw: Math.PI, pitch: 0 }, 0, false)
    tips.update(0.2)
    assert.ok(!tips.group.visible)
    assert.equal(tips.update(0.4), false)
    assert.ok(tips.group.visible)
    assert.equal(tips.update(0.4 + coinFlight), true)
    assert.equal(tips.update(0.45 + coinFlight), false)
    tips.toss(saxCase.x, 1, saxCase.z - 2, 2)
    assert.equal(tips.update(10), false)
  } finally {
    tips.dispose()
  }
})

test('Tips bounce inside the case and stay without a timer or continuous uploads', () => {
  const tips = tipCoins()
  try {
    const [mesh] = tips.group.children
    assert.ok(mesh instanceof InstancedMesh)
    const matrix = new Matrix4()
    const height = (age: number) => {
      tips.update(age)
      mesh.getMatrixAt(0, matrix)
      return matrix.elements[13]
    }
    assert.ok(!tips.group.visible)
    tips.toss(saxCase.x + 0.6, 1.25, saxCase.z - 1, 0)
    assert.equal(height(0), 1.25)
    assert.ok(height(0.18) > 1.25)
    const landing = height(coinFlight)
    assert.ok(Math.abs(landing - 0.103) < 1e-5)
    assert.ok(height(coinFlight + 0.08) > landing)
    assert.equal(height(1), landing)
    const version = mesh.instanceMatrix.version
    assert.equal(height(600), landing)
    assert.equal(mesh.count, 1)
    assert.equal(mesh.instanceMatrix.version, version)
  } finally {
    tips.dispose()
  }
})

test('The eleventh tip replaces only the oldest coin, including when players and NPCs alternate', () => {
  const tips = tipCoins()
  try {
    const [mesh] = tips.group.children
    assert.ok(mesh instanceof InstancedMesh)
    const matrix = new Matrix4()
    const up = new Vector3(0, 1, 0)
    const recent: Vector3[] = []
    for (let i = 0; i < 100; i++) {
      if (i % 2) tips.fromPlayer({ ...saxCase, y: 0, yaw: 0, pitch: 0 }, 2 * i, false)
      else tips.toss(saxCase.x - 1, 1, saxCase.z, 2 * i)
      tips.update(2 * i + 1.5)
      assert.equal(mesh.count, Math.min(i + 1, 10))
      const resting = Array.from({ length: mesh.count }, (_, j) => {
        mesh.getMatrixAt(j, matrix)
        return new Vector3().setFromMatrixPosition(matrix)
      })
      if (recent.length === 10) {
        const oldest = recent.shift()!
        assert.ok(!resting.some((p) => p.equals(oldest)))
      }
      for (const coin of recent) assert.ok(resting.some((p) => p.equals(coin)))
      const added = resting.find((p) => recent.every((other) => p.distanceTo(other) > 0.048))
      assert.ok(added)
      const local = added
        .clone()
        .sub(new Vector3(saxCase.x, 0, saxCase.z))
        .applyAxisAngle(up, -saxYaw)
      assert.ok(Math.abs(local.x) < 0.43 && Math.abs(local.z) < 0.11)
      recent.push(added)
    }
  } finally {
    tips.dispose()
  }
})
