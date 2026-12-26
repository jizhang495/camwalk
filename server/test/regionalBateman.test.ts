import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import court from '../../client/src/three/blocks/w27539153'
import house from '../../client/src/three/blocks/w1229099907'
import { Kit } from '../../client/src/three/kit'
import { batemanId, courtPlan, piers, undercroft } from '../../client/src/three/regional/batemanPlan'
import { doorSteps } from '../../client/src/three/regional/zimbabwePlan'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('Bishop Bateman Court and Zimbabwe House are sound and within their budgets', () => {
  for (const [model, limit, top] of [
    [court, 60000, 13.6],
    [house, 16000, 11],
  ] as const) {
    const k = new Kit('building')
    let size = 0,
      high = 0
    const { tri, box, cyl } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as [number, number, number][]) {
        assert.ok(p.every(Number.isFinite), model.id)
        high = Math.max(high, p[1])
      }
      for (const p of args[4] ?? []) assert.ok(p.every(Number.isFinite), model.id)
      size++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id + ' box at ' + args.slice(0, 3))
      high = Math.max(high, args[1] + args[4] / 2)
      size += 12
      box.apply(k, args)
    }
    k.cyl = (...args) => {
      size += 4 * (args[7] ?? 12)
      cyl.apply(k, args)
    }
    assert.equal(model.mass!(k, site(model.id)), true)
    assert.ok(size < limit, model.id + ' has ' + size)
    assert.ok(Math.abs(high - top) < 0.6, model.id + ' is ' + high)
  }
})

test('people can walk behind the piers on Thompson’s Lane and up to the round shop, but not through them', () => {
  const { lane, round } = courtPlan(site(batemanId))!
  const { from, deep } = undercroft
  for (let q = from + 0.6; q < lane.end + 0.3; q += 0.3)
    assert.ok(streetClear(...lane.at(q, 1.2), 0.33), 'at ' + q)
  for (const [l, r] of piers) assert.ok(!streetClear(...lane.at((l + r) / 2, 0.3), 0.2))
  assert.ok(!streetClear(...lane.at(from + 3, deep + 0.1), 0.2))
  // The shop front stands back under the drum. In front of it the pavement is open.
  for (const turn of [-20, -5, 10]) {
    assert.ok(streetClear(...round(turn, 7), 0.3), 'before the shop at ' + turn)
    assert.ok(!streetClear(...round(turn, 6.3), 0.3), 'through the shop at ' + turn)
  }
})

test('the steps of Zimbabwe House are solid', () => {
  const p = site(house.id).points,
    { map } = axes(p[1], p[2])
  assert.ok(!streetClear(...map([1.5, -doorSteps.out + 0.2]), 0.1))
  assert.ok(streetClear(...map([1.5, -doorSteps.out - 0.5]), 0.33))
})
