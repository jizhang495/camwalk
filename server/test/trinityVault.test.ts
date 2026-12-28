import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bridgeSection, camDeckHeight, camHeadroom, deckSteps } from '@camwalk/shared'
import * as T from 'three'
import { build, disposeGroup } from '../../client/src/three/kit'
import { trinityVault } from '../../client/src/three/TrinityVault'

const { point, w, height, top, bottom } = bridgeSection({ id: 'w166155996' })

test('Trinity retains the standing punt channel between two low side arches and solid piers', () => {
  for (const t of [0.13, 0.875]) {
    const crown = camHeadroom(...point(t, 0))
    assert.ok(crown > 1.9 && crown < 2.3)
  }
  for (const t of [0.28, 0.73]) assert.equal(camHeadroom(...point(t, 0)), 0)
  // Reference the previous clearance chords to protect both asymmetric
  // edges of the passage, including oblique approaches and reversing.
  const old = top.map((deck, i) => deck - 0.3 - 1.42 * ((2 * i) / deckSteps - 1) ** 2)
  for (const i of [7, 13]) {
    const edge = (i + (2.3 - old[i]) / (old[i + 1] - old[i])) / deckSteps
    assert.ok(Math.abs(camHeadroom(...point(edge, 0)) - 2.3) < 1e-10)
  }
  for (let i = 1; i < 4000; i++) {
    const t = i / 4000,
      index = Math.floor(t * deckSteps),
      before = old[index] + (old[index + 1] - old[index]) * (t * deckSteps - index)
    const clearance = camHeadroom(...point(t, 0))
    assert.equal(clearance >= 2.3, before >= 2.3, 'Navigation at ' + t)
    if (before >= 2.3) assert.ok(clearance >= before - 1e-8)
  }
})

test('Trinity keeps the surveyed walking grade above the rounded crown', () => {
  assert.equal(top.length, deckSteps + 1)
  for (const [i, expected] of [2.28, 2.6, 2.78, 2.73, 2.53].entries()) {
    assert.equal(height(i / 4), expected)
  }
  for (const [i, soffit] of bottom.entries()) {
    const t = i / (bottom.length - 1)
    const deck = height(t)
    assert.ok(deck - soffit >= 0.14)
    for (const offset of [-w, 0, w]) assert.ok(Math.abs(camDeckHeight(...point(t, offset))! - deck) < 1e-8)
  }
})

test('Trinity stonework follows the shared soffits from both faces and under all three crowns', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const model = build(trinityVault)
  t.after(() => disposeGroup(model))
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, 1, 0))
  for (let i = 1; i < bottom.length; i++) {
    const fraction = (i - 0.5) / (bottom.length - 1)
    for (const offset of [-w - 0.025, 0, w + 0.025]) {
      const [x, z] = point(fraction, offset)
      const clearance = camHeadroom(x, z)
      if (clearance < 0.25) continue
      ray.ray.origin.set(x, 0, z)
      const hit = ray.intersectObject(model)[0]
      assert.ok(hit && Math.abs(hit.point.y - clearance) < 0.0002, 'Stonework at ' + [fraction, offset])
    }
  }
})
