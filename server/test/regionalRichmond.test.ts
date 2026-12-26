import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import johns from '../../client/src/three/blocks/w172404662'
import johnsWing from '../../client/src/three/blocks/w172404659'
import richmond from '../../client/src/three/blocks/w172405857'
import richmondWing from '../../client/src/three/blocks/w172405859'
import { Kit } from '../../client/src/three/kit'
import { richmondEdges } from '../../client/src/three/regional/richmondYards'
import { streetClear } from '../../client/src/three/streetPlan'

const models = [johns, johnsWing, richmond, richmondWing]
const limits: Record<string, number> = {
  w172404662: 14000,
  w172404659: 40000,
  w172405857: 14000,
  w172405859: 25000,
}

test('The two terraces are sound and within their budget', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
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
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id)
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      console.log(model.id, scope, size)
      assert.ok(size > 3000 && size < limits[model.id], model.id + ' has ' + size)
      assert.ok(high >= 8.5 && high < 9.5, model.id + ' is ' + high)
    }
})

test('The passage and the paths behind the houses stay open', () => {
  const ways = new Set(['w25751091', 'w25751103', 'w25751115'])
  for (const { id, points } of region.roads.filter((f) => ways.has(f.id)))
    points.slice(1).forEach((b: Vec2, i) => {
      const a = points[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
      for (let j = 1; j < n; j++) {
        const [x, z] = [0, 1].map((e) => a[e] + ((b[e] - a[e]) * j) / n) as Vec2
        for (const { points: ring, id: edge } of richmondEdges)
          for (const p of ring) assert.ok(Math.hypot(p[0] - x, p[1] - z) > 0.8, id + ' ' + edge)
        // The mapped line runs close to a wall under the houses. The middle of it is free.
        const free = [0, 0.3, -0.3, 0.6, -0.6].some((d) => {
          const l = Math.hypot(b[0] - a[0], b[1] - a[1])
          return streetClear(x - (d * (b[1] - a[1])) / l, z + (d * (b[0] - a[0])) / l, 0.33)
        })
        assert.ok(free, `${id} at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    })
  assert.equal(new Set(richmondEdges.map((f) => f.id)).size, richmondEdges.length)
})

test('People reach the door and the sash below the turrets', () => {
  // A step in front of each cut-off corner is free, the wall behind it is not.
  for (const [door, out] of [
    [
      [33.15, -727.53],
      [-0.957, 0.289],
    ],
    [
      [52.97, -716.13],
      [0.195, 0.981],
    ],
  ] as [Vec2, Vec2][]) {
    const at = (d: number) => [door[0] + d * out[0], door[1] + d * out[1]] as const
    assert.ok(streetClear(...at(0.42), 0.33), 'step ' + door)
    assert.ok(!streetClear(...at(-0.2), 0.33), 'wall ' + door)
  }
})
