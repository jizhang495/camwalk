import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import a from '../../client/src/three/blocks/w172403410'
import c from '../../client/src/three/blocks/w172403409'
import b from '../../client/src/three/blocks/w172403407'
import north from '../../client/src/three/blocks/w172405864'
import south from '../../client/src/three/blocks/w172403412'
import { Kit } from '../../client/src/three/kit'
import {
  block,
  courtLevel,
  courtRise,
  rows,
  stairAt,
  stepPoint,
  steps,
} from '../../client/src/three/regional/newParkPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('The 1996 houses are sound and within their budget', () => {
  for (const [model, limit] of [
    [a, 25000],
    [b, 14000],
    [c, 14000],
    [north, 40000],
    [south, 40000],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0
      const { tri, box, cyl, rod } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][])
          assert.ok(p.every(Number.isFinite), model.id)
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(
          args.slice(0, 6).every((n) => Number.isFinite(n)) && Math.min(args[3], args[4], args[5]) > 0,
          model.id
        )
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      k.rod = (...args) => {
        size += 4 * (args[8] ?? 8)
        rod.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      console.log(model.id, scope, size)
      assert.ok(size > 2000 && size < limit, `${model.id} has ${size}`)
    }
})

test('The curved steps lead to the doors of the forecourt', () => {
  const court = courtLevel + courtRise
  for (const turn of [-0.12, 0, 0.12]) {
    let last = walkHeight(...stepPoint(3.6, turn))
    for (let r = 3.5; r > 0.4; r -= 0.1) {
      const p = stepPoint(r, turn),
        y = walkHeight(...p)
      assert.ok(streetClear(...p, 0.33), `${turn} ${r.toFixed(1)}`)
      assert.ok(Math.abs(y - last) < 0.12, `${turn} ${r.toFixed(1)} ${y - last}`)
      last = y
    }
    assert.ok(Math.abs(last - court) < 0.01)
  }
  // In front of the splay, and of both long windows between the posts.
  const { a1, a2, b1, b2 } = block
  for (const [[x, z], [u, v]] of [
    [a1, a2],
    [b1, b2],
  ]) {
    const w = Math.hypot(u - x, v - z)
    const side = Math.sign((stepPoint(0, 0)[0] - x) * (v - z) - (stepPoint(0, 0)[1] - z) * (u - x))
    const p = [(x + u) / 2 + (side * 0.45 * (v - z)) / w, (z + v) / 2 - (side * 0.45 * (u - x)) / w] as const
    assert.ok(streetClear(...p, 0.33), 'window at ' + p)
    assert.ok(Math.abs(walkHeight(...p) - court) < 0.01, 'floor at ' + p)
  }
  assert.ok(!streetClear(...stepPoint(steps.top, steps.half + 0.1), 0.33))
})

test('Stairs, light wells and fronts stop walkers where they are drawn', () => {
  for (const r of Object.values(rows)) {
    for (const l of r.open) assert.ok(!streetClear(...r.at(stairAt(r, l), r.rail - 0.1), 0.33))
    for (let u = r.left + 0.5; u < r.right; u += 0.5) {
      assert.ok(!streetClear(...r.at(u, r.rail), 0.1), `rail ${u}`)
      assert.ok(streetClear(...r.at(u, r.rail + 0.5), 0.33), `pavement ${r.id} ${u}`)
    }
  }
})
