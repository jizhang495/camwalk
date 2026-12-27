import assert from 'node:assert/strict'
import { test } from 'node:test'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeHeight } from '../../client/src/three/grandArcade/collision'
import { cabinAt, escalators } from '../../client/src/three/grandArcade/decks'
import { escalatorLocal } from '../../client/src/three/grandArcade/escalators'
import { shopFixtures } from '../../client/src/three/grandArcade/retailLayout'
import { localShop } from '../../client/src/three/grandArcade/retailPlan'
import { shopLocal, type Shop } from '../../client/src/three/grandArcade/retailTypes'
import { shopVisitors } from '../../client/src/three/grandArcade/shopVisitors'
import { shopWalkers } from '../../client/src/three/grandArcade/shopWalkers'
import type { Visitor } from '../../client/src/three/grandArcade/visitor'
import { streetClear } from '../../client/src/three/streetPlan'

test('Arcade shoppers keep their identity and gait when the view returns to a room', () => {
  const walk = shopWalkers()
  const batch = walk(0)
  const ids = batch.slice()
  const previous = batch.map((v) => ({ ...v }))
  const paused = new Set<Visitor>()
  const moving = new Set<Visitor>()
  const rooms = new Set<string>()
  assert.ok(batch.some((v) => v.bag) && batch.some((v) => !v.bag))
  const radians = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))
  for (let tick = 1; tick <= 2200; tick++) {
    const frame = walk(tick / 10)
    assert.equal(frame, batch)
    assert.equal(frame.length, previous.length)
    for (let i = 0; i < frame.length; i++) {
      const v = frame[i],
        p = previous[i]
      assert.equal(v, ids[i])
      const dx = v.x - p.x,
        ds = v.s - p.s
      const distance = Math.hypot(dx, ds)
      const speed = (v.pace! + p.pace!) / 2
      rooms.add(v.section)
      assert.ok(distance < 0.16 && Math.abs(distance * 10 - speed) < 0.08)
      assert.ok(Math.abs(radians(v.yaw - p.yaw)) < 0.4)
      assert.ok(Math.abs(radians(v.stride! - p.stride!) - (distance * 2 * Math.PI) / 1.35) < 0.03)
      if (distance > 0.02) assert.ok(dx * Math.sin(v.yaw) - ds * Math.cos(v.yaw) > 0.96 * distance)
      if (v.action === 'browse') {
        assert.equal(v.pace, 0)
        paused.add(v)
      } else if (v.pace! > 0.7) moving.add(v)
      Object.assign(p, v)
    }
  }
  assert.equal(paused.size, batch.length)
  assert.equal(moving.size, batch.length)
  for (const room of [
    'hall',
    'court',
    'mall',
    'yard',
    'church',
    'north',
    'petty',
    'approaches',
    'lower',
    'ground',
    'first',
    'second',
    'third',
  ])
    assert.ok(rooms.has(room), room)
  walk(46003)
  assert.deepEqual(walk(220), previous)
})

test('Shoppers stay on the right deck and clear of fittings, stairs, lift wells and other visitors', () => {
  const walk = shopWalkers()
  function clear(a: Visitor, b: Visitor) {
    return Math.abs(a.base - b.base) > 1.75 || (a.x - b.x) ** 2 + (a.s - b.s) ** 2 > 0.76 ** 2
  }
  // More than one circuit of the longest route. At most 35 cm between
  // samples, with half a metre of clearance at each end of the segment.
  for (let tick = 0; tick < 880; tick++) {
    const frame = walk(tick / 4)
    for (let i = 0; i < frame.length; i++) {
      const v = frame[i]
      const [x, z] = hallPoint(v.x, v.s)
      const y = arcadeFloor + v.base
      const fail = (what: string) =>
        assert.fail(`Shopper ${i}, ${v.section} at ${tick / 4}s, ${v.x},${v.s} ${what}`)
      const floor = arcadeHeight(x, z, y)
      if (floor === undefined || Math.abs(floor - y) > 0.02) fail('missed floor')
      if (!streetClear(x, z, 0.5, false, y) || cabinAt(x, z, y)) fail('hit obstacle')
      for (const e of escalators) {
        if (v.base < e.base - 0.2 || v.base > e.base + e.rise + 0.2) continue
        const [u, d] = escalatorLocal(e, v.x, v.s)
        if (Math.abs(u) < e.width / 2 + 0.4 && Math.abs(d) < e.depth / 2 + 0.4) fail('entered ' + e.id)
      }
      for (const other of shopVisitors) if (!clear(v, other)) fail('overlapped ' + other.action)
      for (let j = 0; j < i; j++) if (!clear(v, frame[j])) fail('overlapped shopper ' + j)
    }
  }
})

test('Daytime shoppers walk through the open door, face the stock and return to the gallery', () => {
  const walk = shopWalkers()
  const rooms = new Map<Visitor, Shop>()
  const entered = new Set<Visitor>()
  const browsed = new Set<Visitor>()
  const left = new Set<Visitor>()
  const visitors = walk(0)
  for (let tick = 0; tick < 450; tick++) {
    walk(tick / 5)
    for (let i = 0; i < visitors.length; i++) {
      const v = visitors[i]
      if (i < walk.daytimeStart) {
        assert.ok(!v.section.startsWith('shop:'))
        continue
      }
      const room = localShop(v.x, v.s, v.base)
      if (!room) {
        const previous = rooms.get(v)
        if (previous) {
          assert.equal(v.section, previous.wing)
          if (browsed.has(v)) left.add(v)
        }
        continue
      }
      assert.equal(v.section, 'shop:' + room.id)
      assert.equal(rooms.get(v) ?? room, room)
      rooms.set(v, room)
      const [u, d] = shopLocal(room, v.x, v.s)
      const yaw = v.yaw - room.yaw
      if (d < 0.3) {
        assert.ok(Math.abs(u - room.door) < room.opening / 2 - 0.4, room.id)
        if (Math.cos(yaw) < 0) entered.add(v)
      }
      if (entered.has(v) && d > 3 && v.action === 'browse') {
        // The display or till should be within a short step straight ahead.
        const x = u + Math.sin(yaw)
        const z = d - Math.cos(yaw)
        if (shopFixtures(room).some((f) => Math.abs(x - f.u) < f.width / 2 && Math.abs(z - f.d) < f.depth / 2))
          browsed.add(v)
      }
    }
  }
  assert.equal(left.size, visitors.length - walk.daytimeStart)
  const shops = [...rooms.values()]
  assert.ok(shops.some((s) => s.id === 'mall-apple'))
  for (const wing of ['hall', 'court', 'mall', 'yard', 'church', 'petty'])
    assert.ok(
      shops.some((s) => s.wing === wing),
      wing
    )
  for (const level of [0, 1, 2]) assert.ok(shops.some((s) => s.level === level))
})
