import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { PuntPose } from '@camwalk/shared'
import { millBerth } from '../../client/src/three/life/millBerth'
import { puntRoutes } from '../../client/src/three/life/puntMotion'
import { overlapsGuide, puntSpace } from '../../client/src/three/life/puntSpace'
import { canFloat } from '../../client/src/three/life/puntWater'

function stopped(x: number, z: number, yaw: number): PuntPose {
  return { id: 0, x, z, yaw, control: true, drive: 0, speed: 0, steer: 0, phase: 0, stroke: 0, low: 0 }
}

test('The Mill Pond circuit stays on the water and leaves the launch and return lane clear', () => {
  const routes = puntRoutes(),
    space = puntSpace(routes)
  const { x, z, yaw } = millBerth
  for (let t = 0; t < routes[3].duration; t += 0.25) {
    space.clear()
    const guide = space.sample(3, t)
    assert.ok(canFloat(guide.x, guide.z, guide.yaw - Math.PI / 2))
    for (let d = 0; d < 50; d += 0.5) {
      const X = x - d * Math.sin(yaw),
        Z = z - d * Math.cos(yaw)
      assert.equal(overlapsGuide(X, Z, yaw), false)
      assert.equal(overlapsGuide(X, Z, yaw + Math.PI), false)
    }
  }
  space.clear()
})

test('A guide brakes before a stopped punt and resumes smoothly when the player leaves', () => {
  const routes = puntRoutes(),
    space = puntSpace(routes)
  const { x, z, yaw } = routes[1].sample(28)
  const player = stopped(x, z, yaw - Math.PI / 2)
  let last = { ...routes[1].sample(0) }
  for (let i = 0; i < 34 * 30; i++) {
    space.clear()
    const present = i < 30 * 30
    const guide = space.sample(1, i / 30, present ? player : undefined)
    assert.ok(Math.hypot(guide.x - last.x, guide.z - last.z) < 1.4 / 30)
    assert.ok(Math.abs(guide.speed - last.speed) < 0.06)
    if (present) assert.equal(overlapsGuide(x, z, player.yaw), false)
    if (i === 29 * 30) assert.equal(guide.speed, 0)
    last = { ...guide }
  }
  assert.ok(last.speed > 0.8)
  assert.ok(overlapsGuide(last.x, last.z, player.yaw))
  space.clear()
  assert.equal(overlapsGuide(last.x, last.z, player.yaw), false)
})

test('A guide reappearing on top of the hire punt waits behind it across the circuit seam', () => {
  const routes = puntRoutes(),
    space = puntSpace(routes)
  const { x, z, yaw } = routes[3].sample(0)
  const player = stopped(x, z, yaw - Math.PI / 2)
  for (let i = 0; i < 120; i++) {
    space.clear()
    const guide = space.sample(3, i / 30, player)
    assert.ok(Number.isFinite(guide.x + guide.z + guide.yaw))
    assert.equal(overlapsGuide(x, z, player.yaw), false)
  }
  space.clear()
})
