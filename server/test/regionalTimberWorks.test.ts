import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import chain from '../../client/src/three/blocks/w1005422102'
import mulberry from '../../client/src/three/blocks/w1005422103'
import substation from '../../client/src/three/blocks/w1024947009'
import store from '../../client/src/three/blocks/w1187687535'
import { build, Kit } from '../../client/src/three/kit'
import {
  at,
  cherry,
  links,
  neck,
  slabs,
  south,
  topOf,
  walnut,
} from '../../client/src/three/regional/timberWorksPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('The flats of Timber Works are whole and stay within their budgets', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [model, most, high] of [
    [chain, 60000, topOf(7)],
    [mulberry, 25000, topOf(4)],
    [store, 1000, 2.9],
    [substation, 1000, 4],
  ] as const) {
    let triangles = 0
    const { tri } = Kit.prototype
    const count = t.mock.method(Kit.prototype, 'tri', function (this: Kit, ...args: Parameters<Kit['tri']>) {
      assert.ok(args.slice(0, 3).flat().every(Number.isFinite), 'broken face of ' + args[3])
      triangles++
      return tri.apply(this, args)
    })
    const box = new T.Box3().setFromObject(build((k) => model.mass(k, site(model.id))))
    count.mock.restore()
    assert.ok(triangles < most, `${triangles} triangles in ${model.name}`)
    assert.ok(box.max.y > high - 1 && box.max.y < high + 3, `${model.name} is ${box.max.y} m high`)
  }
})

test('Both ways lead through the flats, and the walls beside them are closed', () => {
  for (const { u, v, passage } of links) {
    const middle = (v[0] + v[1]) / 2
    if (passage) {
      const [a, b] = passage
      for (let y = v[0] - 1.5; y < v[1] + 1.5; y += 0.4)
        for (const x of [a + 0.5, (a + b) / 2, b - 0.5]) assert.ok(streetClear(...at(x, y), 0.33), `${x}, ${y}`)
      assert.ok(!streetClear(...at(a - 1, middle), 0.33))
      assert.ok(!streetClear(...at(b + 1, middle), 0.33))
    } else assert.ok(!streetClear(...at((u[0] + u[1]) / 2, middle), 0.33))
  }
  // Open ground beside the glazed joints, and rooms behind them.
  for (const t of [south, cherry, walnut]) {
    const [a, b] = t.u
    assert.ok(streetClear(...at(b - 0.5, (neck.north + 14.2) / 2 + 0.6), 0.2), t.name)
    assert.ok(!streetClear(...at((a + b) / 2, 25), 0.33), t.name)
    assert.ok(!streetClear(...at((a + b) / 2, 5), 0.33), t.name)
  }
  for (const { u, v } of slabs) assert.ok(!streetClear(...at((u[0] + u[1]) / 2, (v[0] + v[1]) / 2), 0.33))
})
