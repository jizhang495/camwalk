import assert from 'node:assert/strict'
import { test } from 'node:test'
import { first } from '../../client/src/three/grandArcade/levels'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { passVisitor } from '../../client/src/three/grandArcade/shopVisitors'
import type { Visitor } from '../../client/src/three/grandArcade/visitor'

function entrance(id: string) {
  const shop = shops.find((s) => s.id === id)!
  function player(offset: number, depth = 0.05) {
    const [x, s] = shopPoint(shop, shop.door + offset, depth)
    return { x, s, base: shop.base }
  }
  const visitor: Visitor = {
    ...player(0),
    section: `shop:${id}`,
    yaw: shop.yaw + Math.PI,
    action: 'walk',
    pace: 1.1,
  }
  return { visitor, player }
}

test('A shopper keeps the gap between two players at a doorway in either player order', () => {
  for (const id of ['hall-uniqlo', 'mall-apple', 'yard-upper-ellis']) {
    const { visitor, player } = entrance(id)
    for (const side of [-1, 1]) {
      const pair = [player(side * 0.53), player(-side * 0.53)]
      const pass = passVisitor()
      pass(visitor, [], 0)
      for (let i = 1; i <= 20; i++) {
        const pose = pass(visitor, pair, i / 20)
        assert.equal(pose.x, visitor.x, id)
        assert.equal(pose.s, visitor.s, id)
      }
    }
  }
})

test('A shopper can also move into an off-centre gap between two players', () => {
  const { visitor, player } = entrance('hall-uniqlo')
  const pair = [player(-0.3), player(0.85)]
  const pose = passVisitor()(visitor, pair, 0)
  for (const p of pair) assert.ok(Math.hypot(p.x - pose.x, p.s - pose.s) > 0.54)
})

test('A passing shopper steps aside smoothly for a player on the same floor and then returns', () => {
  const { visitor, player } = entrance('hall-uniqlo')
  const above = { ...player(0.53), base: first }
  const pass = passVisitor()
  assert.equal(pass(visitor, [above], 0), visitor)
  let last = 0
  for (let i = 1; i <= 40; i++) {
    const pose = pass(visitor, i <= 20 ? [above, player(-0.53)] : [above], i / 20)
    assert.equal(pose.sidestep, undefined)
    const offset = Math.hypot(pose.x - visitor.x, pose.s - visitor.s)
    assert.ok(Math.abs(offset - last) < 0.081)
    if (i === 20) assert.ok(offset > 0.28)
    last = offset
  }
  assert.equal(last, 0)
})

test('A browser finishes planting both feet before stepping back without changing stride', () => {
  const { visitor, player } = entrance('hall-uniqlo')
  const browser: Visitor = { ...visitor, action: 'browse', pace: 0, stride: 2.1 }
  const pass = passVisitor()
  pass(browser, [], 0)
  const initial = pass(browser, [player(0)], 0.05).sidestep
  assert.ok(initial)
  const { distance, progress } = initial
  assert.ok(Math.abs(distance) <= 0.325 && progress > 0 && progress < 0.5)
  // The player moves away while the leading shoe is still in the air.
  const next = pass(browser, [], 0.1).sidestep
  assert.ok(next)
  assert.equal(next.distance, distance)
  assert.ok(next.progress > progress)
  let returned = false
  for (let i = 3; i <= 20; i++) {
    const pose = pass(browser, [], i / 20)
    assert.equal(pose.action, 'browse')
    assert.equal(pose.pace, 0)
    assert.equal(pose.stride, browser.stride)
    if (pose.sidestep && pose.sidestep.distance * distance < 0) returned = true
  }
  assert.ok(returned)
  assert.equal(pass(browser, [], 1.05), browser)
})

test('A shopper leaves shoulder room for a player in a narrow upper doorway', () => {
  const { visitor, player } = entrance('yard-upper-ellis')
  const pose = passVisitor()(visitor, [player(0)], 1)
  const gap = Math.hypot(pose.x - visitor.x, pose.s - visitor.s)
  assert.ok(gap > 0.52 && gap < 0.61)
})

test('A shopper finishes turning past a player before crossing their path', () => {
  const { visitor, player } = entrance('mall-apple')
  const p = player(0, 0)
  const pass = passVisitor()
  for (let i = 0; i <= 14; i++) {
    const a = i * 0.1
    const position = player(0.5 * (1 - Math.cos(a)), -0.5 * Math.sin(a))
    const pose = pass({ ...visitor, ...position, yaw: visitor.yaw - Math.PI + a }, [p], i / 20)
    assert.ok(Math.hypot(pose.x - p.x, pose.s - p.s) > 0.52)
  }
})
