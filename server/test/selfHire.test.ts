import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Pose } from '@camwalk/shared'
import { millBerth, millGate } from '../../client/src/three/life/millBerth'
import { berthBusy, puntMode, togglePunt, updatePunt } from '../../client/src/three/life/selfHire'

const { x, z, yaw } = millBerth
const s = Math.sin(yaw),
  c = Math.cos(yaw)
const atGate = (offset = 0): Pose => ({
  x: x + 4.11 * s + offset * c,
  z: z + 4.11 * c - offset * s,
  y: millGate.height,
  yaw,
  pitch: 0,
})
function move(p: Pose, steps: number, forward = 0, turn = 0) {
  for (let i = 0; i < steps; i++)
    updatePunt(p, 4 * (turn * c - forward * s), -4 * (turn * s + forward * c), forward, turn, 1 / 60)
}
function board() {
  const p = atGate()
  move(p, 38, 1)
  assert.equal(puntMode(p), 'berth')
  togglePunt(p)
  assert.equal(puntMode(p), 'helm')
  return p
}

test('Only a walker entering through the open gate can board. The pole is on the stern deck.', () => {
  for (const p of [atGate(0.74), { ...atGate(), y: 1.2 }]) {
    move(p, 1, 1)
    assert.equal(p.punt, undefined)
  }
  const p = atGate()
  move(p, 1, -1)
  assert.equal(puntMode(p), undefined)
  move(p, 90, 1)
  assert.equal(puntMode(p), 'deck')
  assert.equal(p.y, 0.115)
  togglePunt(p)
  assert.equal(p.punt?.control, false)
  move(p, 50, -1)
  assert.equal(puntMode(p), 'berth')
  move(p, 50, -1)
  assert.equal(p.punt, undefined)
  assert.ok(Math.abs(p.y - millGate.height) < 1e-6)
})

test('A tap plants one stroke, coasts, and S brings the stern back to the gate', () => {
  const p = board()
  const b = p.punt!
  const gap = () => Math.hypot(b.x - x, b.z - z)
  move(p, 1, 1)
  move(p, 45)
  assert.equal(b.drive, 1)
  assert.ok(b.stroke > 0 && b.speed > 0)
  move(p, 90)
  assert.equal(b.drive, 0)
  const speed = b.speed
  move(p, 10)
  assert.ok(b.speed > 0 && b.speed < speed)
  assert.ok(gap() > 1.6)
  move(p, 60, -1)
  assert.ok(b.speed < 0 && b.drive === -1)
  for (let i = 0; i < 360 && gap() > 0.5; i++) move(p, 1, -1)
  assert.equal(puntMode(p), 'moor')
  togglePunt(p)
  assert.equal(gap(), 0)
  assert.equal(b.speed, 0)
  move(p, 60, -1)
  assert.equal(p.punt, undefined)
})

test('Steering follows the hull while looking around, releasing the pole keeps feet on deck', () => {
  const p = board()
  const b = p.punt!
  move(p, 358, 1) // Clear both neighbouring hulls before turning.
  p.yaw += 0.3
  move(p, 40, 0, 1)
  assert.ok(b.yaw < yaw - 0.28 && b.steer > 0.9)
  assert.ok(Math.abs(p.yaw - b.yaw - 0.3) < 0.00001)
  assert.equal(p.bodyYaw, b.yaw)
  move(p, 52, 0, -1)
  assert.ok(b.yaw > yaw && b.steer < -0.9)
  togglePunt(p)
  assert.equal(b.control, false)
  assert.equal(b.drive, 0)
  assert.equal(puntMode(p), 'till')
  move(p, 300, -1, 1)
  assert.ok(p.punt)
  assert.ok(Math.hypot(p.x - b.x, p.z - b.z) < 3.5)
  togglePunt(p)
  assert.equal(b.control, true)
  assert.equal(p.yaw, b.yaw)
})

test('A second walker waits for the previous hire to clear the landing', () => {
  const first = board(),
    next = atGate()
  const visitors = new Set([{ current: first }])
  const step = () => updatePunt(next, -2 * s, -2 * c, 1, 0, 1 / 60, visitors)
  assert.ok(berthBusy(visitors))
  assert.equal(step(), undefined)
  assert.equal(next.punt, undefined)
  move(first, 360, 1)
  assert.equal(berthBusy(visitors), false)
  assert.equal(step(), 'boarded')
})
