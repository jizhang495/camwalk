import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import chapel from '../../client/src/three/blocks/w134241457'
import flats from '../../client/src/three/blocks/w134271465'
import dance from '../../client/src/three/blocks/w32543572'
import hall from '../../client/src/three/blocks/w37841224'
import linnettHouse from '../../client/src/three/blocks/w50926432'
import { Kit } from '../../client/src/three/kit'
import {
  chapelPoint,
  linnettPoint,
  studioPoint,
  sturtonEdges,
  terraceLevel,
} from '../../client/src/three/regional/sturtonHallsPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const models: BuildingDetail[] = [chapel, hall, linnettHouse, dance, flats]

test('The larger buildings of Sturton Street are sound and light', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0,
        high = 0
      const { tri, box } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][]) {
          assert.ok(p.every(Number.isFinite), model.id)
          high = Math.max(high, p[1])
        }
        assert.doesNotMatch(args[3], /NaN|undefined/)
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id)
        assert.doesNotMatch(args[6], /NaN|undefined/)
        size += 12
        box.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(size > 1000 && size < 25000, model.id + ' has ' + size)
      assert.ok(high > 4 && high < 11.5, model.id + ' is ' + high)
    }
})

test('People can stand where each view is taken from', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

const walk = (point: (u: number, d: number) => Vec2, places: Vec2[]) => {
  for (const [u, d] of places) assert.ok(streetClear(...point(u, d), 0.4), u + ' ' + d)
}
test('The way under Linnett House and its notch stay open', () => {
  walk(linnettPoint, [
    [-1, -1],
    [-1, 1],
    [-1, 7],
    [-1, 13],
    [-1, 15],
    [4, 0.8],
    [9.1, 1.5],
  ])
  assert.ok(!streetClear(...linnettPoint(4, 5), 0.4))
  assert.ok(!streetClear(...linnettPoint(16, 3), 0.4))
})

test('The terrace of the dance studio is reached by its ramp and its steps', () => {
  walk(studioPoint, [
    [6.6, 31],
    [6.6, 25],
    [6.6, 19],
    [6.6, 4],
    [6.4, 1.4],
    [3.6, 1.4],
    [2, 1.4],
  ])
  for (const [u, v] of [
    [6.6, 19],
    [6.6, 4],
    [7, 1.4],
  ])
    assert.ok(Math.abs(walkHeight(...studioPoint(u, v)) - terraceLevel) < 0.05, u + ' ' + v)
  assert.ok(terraceLevel - walkHeight(...studioPoint(2, 1.4)) > 0.3)
  // Nobody walks through the wall of the terrace or the glass.
  assert.ok(!streetClear(...studioPoint(4.9, 12), 0.2))
  assert.ok(!streetClear(...studioPoint(12, 20), 0.4))
})

test('The forecourt of the chapel leads to both doors', () => {
  walk(chapelPoint, [
    [4, -12],
    [4, -1],
    [9.1, -0.5],
    [9.1, 8],
    [9.1, 17],
  ])
  assert.equal(new Set(sturtonEdges.map((f) => f.id)).size, sturtonEdges.length)
  for (const { points } of sturtonEdges) {
    const mid = (i: 0 | 1) => points.reduce((sum, p) => sum + p[i], 0) / points.length
    assert.ok(!streetClear(mid(0), mid(1), 0.2))
  }
})

test('The pavement slopes into the chapel drive without a step', () => {
  // Cross the back of the asphalt, clear of the kerb and both gate posts.
  const at = (d: number) => walkHeight(...chapelPoint(4, d))
  for (let i = 0; i < 9; i++) {
    const d = -14.9 + i / 10
    assert.ok(Math.abs(at(d) - at(d + 0.1)) < 0.03, 'step at ' + d)
  }
})
