import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Pose } from '@camwalk/shared'
import { city, type Vec2 } from '../../client/src/geo'
import { bridgeSection, raised } from '../../client/src/three/bridgeProfile'
import { anchorPunts, millBerth, millGate, mooredPunts } from '../../client/src/three/life/millBerth'
import { canFloat, puntClearance } from '../../client/src/three/life/puntWater'
import { togglePunt, updatePunt } from '../../client/src/three/life/selfHire'

test('The hire berth clears the landing but cannot back through it or through the moored fleets', () => {
  const { x, z, yaw } = millBerth
  assert.ok(canFloat(x, z, yaw))
  assert.equal(puntClearance(x, z), Infinity)
  assert.equal(canFloat(x + 0.04 * Math.sin(yaw), z + 0.04 * Math.cos(yaw), yaw), false)
  for (const p of mooredPunts) assert.equal(canFloat(p.x, p.z, p.yaw), false)
  for (const [x, z, angle] of anchorPunts) assert.equal(canFloat(x, z, angle - Math.PI / 2), false)
})

test('Both hull ends and the sides have to clear the banks', () => {
  assert.ok(canFloat(-225, -20, 0))
  assert.equal(canFloat(-225, -20, Math.PI / 2), false)
  // All four corners are in water but the bank below Queens’ catches the gunwale.
  assert.equal(canFloat(-172.6, 178.1, 0), false)
  assert.ok(canFloat(-172.8, 178.1, 0))
  assert.equal(canFloat(0, 0, 0), false)
  assert.equal(canFloat(-127, -450, 0), false) // Wren Bridge is outside the navigable reaches.
})

test('Each central arch admits the standing punter near its crown and blocks its low sides', () => {
  for (const bridge of city.bridges.filter(raised)) {
    const { point, angle } = bridgeSection(bridge)
    assert.ok(puntClearance(...point(0.5, 0)) >= 2.3, bridge.id)
    assert.ok(canFloat(...point(0.5, 0), angle), bridge.id)
    assert.equal(canFloat(...point(0.25, 0), angle), false, bridge.id)
  }
})

test('W, A and D take a player through all six arches and back to Mill Lane for a bow-first landing', () => {
  // Walk from the landing onto the till. Steer solely by the controller's inputs.
  const { x, z, yaw } = millBerth
  const s = Math.sin(yaw),
    c = Math.cos(yaw)
  const p: Pose = { x: x + 4 * s, z: z + 4 * c, y: millGate.height, yaw, pitch: 0 }
  for (let i = 0; i < 30; i++) updatePunt(p, -2 * s, -2 * c, 0, 0, 1 / 60)
  togglePunt(p)
  const boat = p.punt
  assert.ok(boat?.control)
  const outward: Vec2[] = [
    [x - 10 * s, z - 10 * c],
    [-137.6, 241],
    [-143.35, 232.28], // Silver Street
    [-167.51, 198.865], // Mathematical
    [-178, 179],
    [-201, 130],
    [-214, 94],
    [-225, 55],
    [-230.2, 23], // King's
    [-234, -53],
    [-236.8, -111.55], // Clare
    [-240, -199],
    [-242, -206], // Garret Hostel
    [-243, -240],
    [-249.53, -296.385], // Trinity
    [-244, -318],
    [-232, -345],
    [-219, -370],
    [-182, -383],
    [-158, -396],
    [-134, -417],
    [-130, -441],
  ]
  const route = [...outward, ...outward.slice(0, -1).reverse(), [x, z]]
  let crossings = 0,
    under = false
  for (const [index, [a, b]] of route.entries()) {
    let steps = 0
    const tolerance = index === route.length - 1 ? 0.9 : 2.25
    while (Math.hypot(boat.x - a, boat.z - b) > tolerance) {
      if (++steps > 90 * 60) assert.fail(`stuck before ${a},${b}`)
      const delta = Math.atan2(boat.x - a, boat.z - b) - boat.yaw
      const angle = Math.atan2(Math.sin(delta), Math.cos(delta))
      const turn = Math.abs(angle) < 0.04 ? 0 : -Math.sign(angle)
      updatePunt(p, 0, 0, Math.abs(angle) < 0.55 ? 1 : 0, turn, 1 / 60)
      const overhead = puntClearance(p.x, p.z) < Infinity
      if (overhead && !under) crossings++
      if (overhead) assert.ok(boat.low > 0.95, 'pole lowered before entering the arch')
      under = overhead
    }
  }
  assert.equal(crossings, 12)
  togglePunt(p)
  assert.equal(boat.control, false)
  assert.equal(boat.x, x)
  assert.equal(boat.z, z)
  assert.ok(Math.cos(boat.yaw - yaw) < -0.99)
  for (let i = 0; i < 300 && p.punt; i++) updatePunt(p, 2 * s, 2 * c, 0, 0, 1 / 60)
  assert.equal(p.punt, undefined)
  assert.ok(Math.abs(p.y - millGate.height) < 0.01)
})
