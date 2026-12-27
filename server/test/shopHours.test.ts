import assert from 'node:assert/strict'
import { test } from 'node:test'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { jlEntrance, jlUpperEntrance } from '../../client/src/three/grandArcade/jlApproach'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopLocal, shopThreshold } from '../../client/src/three/grandArcade/retailTypes'
import {
  gateDepth,
  shopDoorMotion,
  shopGates,
  type ShopGate,
} from '../../client/src/three/grandArcade/shopHours'

const links = shopGates.filter((gate) => gate.room === 'approaches')
const night = { night: true, rain: false }
function at(gate: ShopGate, distance: number, side = 0, height = 0) {
  const c = Math.cos(gate.yaw),
    s = Math.sin(gate.yaw)
  const [x, z] = hallPoint(
    gate.x + side * c - (distance + gateDepth) * s,
    gate.s + side * s + (distance + gateDepth) * c
  )
  return { x, z, y: arcadeFloor + gate.base + height, yaw: 0, pitch: 0 }
}

test('Night doors match the clear openings of the shops and three John Lewis mall links', () => {
  const byId = new Map(shopGates.map((gate) => [gate.id, gate]))
  assert.equal(byId.size, shops.length + 3)
  for (const wing of ['hall', 'court', 'mall', 'yard', 'church', 'petty'])
    assert.ok(
      shopGates.some((gate) => gate.room === wing),
      wing
    )
  assert.equal(links.length, 3)
  for (const shop of shops) {
    const gate = byId.get(shop.id)!
    const [u, d] = shopLocal(shop, gate.x, gate.s)
    assert.ok(Math.abs(u - shop.door) < 1e-6 && Math.abs(d) < 1e-6, shop.id)
    assert.equal(gate.opening, shop.opening)
    assert.equal(gate.room, shop.wing)
    assert.equal(gate.base, shop.base)
    assert.equal(gate.head, shop.head)
    assert.deepEqual(gate.threshold, shopThreshold(shop))
    assert.ok(gate.pocket >= 0 && Math.abs(u) + gate.opening / 2 + gate.pocket <= shop.width / 2 + 1e-6)
    if (shop.id === 'hall-uniqlo') assert.ok(gate.opening / 2 + gate.pocket < 1.975, 'Inner pier')
  }
  for (const gate of links) {
    const [a, b] = gate.level ? jlUpperEntrance : jlEntrance
    const width = gate.opening / 2
    for (const [side, corner] of [
      [-width, a],
      [width, b],
    ] as const) {
      const p = at(gate, -gateDepth, side)
      const [x, z] = hallPoint(...corner)
      assert.ok(Math.hypot(x - p.x, z - p.z) < 1e-6)
    }
  }
})

test('An approaching walker opens either side before contact, even at a sprint or a slow frame rate', () => {
  for (const gate of shopGates) {
    const camera = at(gate, 20)
    for (const sign of [-1, 1]) {
      for (const [speed, dt] of [
        [4, 1 / 60],
        [12.8, 0.1],
      ]) {
        const advance = shopDoorMotion(gate)
        const actor = { current: at(gate, 6 * sign) }
        const scene =
          sign < 0 ? { ...night, listener: actor } : { ...night, walkers: new Map([['visitor', actor]]) }
        let predicted = false
        for (let d = 6; d > -2; d -= speed * dt) {
          actor.current = at(gate, d * sign, gate.opening / 2 - 0.3, 0.9)
          const open = advance(dt, camera, scene)
          if (d > 1.6 && open > 0) predicted = true
          if (Math.abs(d) < 0.65) assert.equal(open, 1, gate.id)
        }
        assert.ok(predicted, gate.id)
      }
    }
  }
})

test('A camera orbit or a visitor holds the doorway, and a change of time never interrupts a crossing', () => {
  const gate = links[1]
  const listener = { current: at(gate, 1.8) }
  const camera = at(gate, -1.8, 0, 3.5)
  const visitor = { current: at(gate, 0) }
  const walkers = new Map([['visitor', visitor]])
  const advance = shopDoorMotion(gate)
  assert.equal(advance(0.01, camera, { ...night, listener }), 1)
  const away = at(gate, -18)
  assert.equal(advance(3, away, { ...night, walkers }), 1)
  visitor.current = at(links[2], 0) // Same plan position, next floor.
  assert.equal(advance(1, away, { ...night, walkers }), 1)
  const closing = advance(0.4, away, { ...night, walkers })
  assert.ok(closing > 0 && closing < 1)
  visitor.current = at(gate, 1.4)
  const reversed = advance(0.016, away, { ...night, walkers })
  assert.ok(reversed > closing && reversed < closing + 0.1)
  assert.equal(advance(3, away, night), 0)
  assert.equal(advance(0.001, away, { ...night, night: false }), 1)
  listener.current = at(gate, 0)
  assert.equal(advance(3, away, { ...night, listener }), 1)
  assert.equal(advance(3, away, night), 0)
  assert.equal(advance(0, at(gate, 0, 0, 1.7), night), 1)
})

test('Parallel aisle traffic stays clear of the sensor, but a stride spanning the door is detected', () => {
  const gate = links[0]
  const advance = shopDoorMotion(gate)
  const camera = at(gate, -10)
  const listener = { current: at(gate, 1.8) }
  for (let u = -5; u <= 5; u += 0.5) {
    listener.current = at(gate, 1.8, u)
    assert.equal(advance(0.1, camera, { ...night, listener }), 0)
  }
  listener.current = at(gate, 1.8)
  assert.equal(advance(0.1, camera, { ...night, listener }), 0)
  listener.current = at(gate, -1.8)
  assert.equal(advance(0.3, camera, { ...night, listener }), 1)
})
