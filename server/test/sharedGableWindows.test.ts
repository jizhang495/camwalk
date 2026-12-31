import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sharedGableWindow } from '../../client/src/three/regional/homeVilla'
import type { CrossRoof } from '../../client/src/three/regional/homeVillaPlan'
import type { FrontGable } from '../../client/src/three/regional/homeVillaTypes'

const roof: CrossRoof = { u0: 2, u1: 10, front: 0, base: 6.8, low: 6.9, apex: 10.5, within: [0, 12] }
const gable: FrontGable = { wide: 8, shared: true, pairedWindow: [1, 2, 1.2, 3, 0.4] }

test('each house owns one opening clear of the party pier and its roof slope', () => {
  const left = sharedGableWindow({ ...roof, cut: 1 }, gable)
  const right = sharedGableWindow({ ...roof, cut: 0 }, gable)
  assert.ok(left && right)
  const centre = (roof.u0 + roof.u1) / 2
  assert.ok(left.x < centre && right.x > centre)
  assert.ok(Math.abs(right.x - left.x - (right.w + left.w) / 2 - 1.2) < 1e-6)
  assert.equal(left.top, right.top)
  for (const window of [left, right]) {
    const reach = Math.abs(window.x - centre) + window.w / 2
    const slope = roof.apex - (roof.apex - roof.low) * (reach / (centre - roof.u0))
    assert.ok(window.top > window.low && window.top < slope)
    assert.equal(window.lights, 2)
  }
})

test('short and narrow gables leave the wall intact if a light cannot fit', () => {
  for (const cut of [0, 1] as const) {
    assert.equal(sharedGableWindow({ ...roof, cut, apex: 7.3 }, gable), undefined)
    assert.equal(sharedGableWindow({ ...roof, cut, u1: 3.8 }, gable), undefined)
    const steep = sharedGableWindow({ ...roof, cut, u1: 7, apex: 11 }, gable)
    assert.ok(steep && steep.top > steep.low && steep.top < 8.4)
  }
})

test('an unpaired roof or ordinary gable window does not request paired lights', () => {
  assert.equal(sharedGableWindow(roof, gable), undefined)
  assert.equal(sharedGableWindow({ ...roof, cut: 1 }, { wide: 8, window: [1, 2] }), undefined)
})
