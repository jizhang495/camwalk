import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import north from '../../client/src/three/blocks/w172407011'
import middle from '../../client/src/three/blocks/w172407007'
import south from '../../client/src/three/blocks/w172407008'
import { Kit } from '../../client/src/three/kit'
import {
  beaufortSolids,
  beside,
  hedges,
  limes,
  pergola,
  ranges,
} from '../../client/src/three/regional/beaufortPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models = { [south.id]: [south, 10.7], [middle.id]: [middle, 13.8], [north.id]: [north, 16.4] } as const

test('Beaufort Place is sound, within its budget and as high as the survey', () => {
  for (const [id, [model, height]] of Object.entries(models))
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === id)!
      const k = new Kit(scope)
      let size = 0,
        roof = 0
      const { tri, box, cyl } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][]) {
          assert.ok(p.every(Number.isFinite), id)
          if (args[3].startsWith('slate:')) roof = Math.max(roof, p[1])
        }
        for (const p of args[4] ?? []) assert.ok(p.every(Number.isFinite), id)
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, id + ' ' + args.slice(0, 7))
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      console.log(id, scope, size)
      assert.ok(size > 6000 && size < 34000, id + ' has ' + size)
      assert.ok(Math.abs(roof - height) < 0.5, id + ' is ' + roof)
    }
})

test('Walkers pass the pergola and the gaps of the garden, but not its walls and hedges', () => {
  const free = (p: Vec2) => streetClear(...p, 0.33)
  for (let o = 4; o < 9; o += 0.4) assert.ok(free(beside(pergola.t, o)), 'pergola ' + o)
  // To the entrance of each block, from the pavement.
  for (const t of [25, 59.3]) for (let o = 3.6; o < 11; o += 0.5) assert.ok(free(beside(t, o)), t + ' ' + o)
  for (const { t, u, near, far } of ranges)
    for (const o of [near + 0.1, far - 0.1]) assert.ok(!free(beside((t + u) / 2, o)))
  for (const { t, u, o } of hedges) assert.ok(!free(beside((t + u) / 2, o)))
  for (const p of limes) assert.ok(!free(beside(...p)))
  // The pavement stays as wide as it was.
  for (const { id, points } of beaufortSolids)
    for (const [x, z] of points)
      for (let t = 0; t < 83; t += 0.5) {
        const [u, v] = beside(t, 3)
        assert.ok(Math.hypot(x - u, z - v) > 0.7, id)
      }
})
