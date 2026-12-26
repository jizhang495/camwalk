import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import cafe from '../../client/src/three/blocks/w134383282'
import corner from '../../client/src/three/blocks/w134383285'
import snacks from '../../client/src/three/blocks/w134383287'
import empty from '../../client/src/three/blocks/w134383288'
import vintage from '../../client/src/three/blocks/w134383289'
import flower1 from '../../client/src/three/blocks/w134386809'
import flower11 from '../../client/src/three/blocks/w134386816'
import caroline from '../../client/src/three/blocks/w134395070'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { lobby15 } from '../../client/src/three/regional/norfolkWestPlan'
import { bed, beside, from, posts, tables } from '../../client/src/three/regional/places/plans/norfolkStreetWest'
import { placeGuards } from '../../client/src/three/regional/places'
import { streetClear } from '../../client/src/three/streetPlan'

/** Highest point of each building over its ground floor. */
const tops: [BuildingDetail, number, number][] = [
  [cafe, 8, 8.8],
  [vintage, 11.6, 12.3],
  [empty, 12, 13],
  [snacks, 10.2, 10.8],
  [corner, 12.4, 13.2],
  [caroline, 10.3, 10.8],
  [flower1, 6, 6.8],
  [flower11, 10.4, 11],
]

test('The west end of Norfolk Street is sound, light and as high as the survey', (t) => {
  for (const [model, least, most] of tops)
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
        assert.doesNotMatch(args[3], /NaN|undefined/)
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id)
        assert.doesNotMatch(args[6], /NaN|undefined/)
        high = Math.max(high, args[1] + args[4] / 2)
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        high = Math.max(high, args[1] + args[5] / 2)
        cyl.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      t.diagnostic(`${model.name} ${scope}: ${size}, ${high.toFixed(2)} m`)
      assert.ok(size > 300 && size < 16000, model.id + ' has ' + size)
      assert.ok(high > least && high < most, model.id + ' is ' + high)
    }
})

test('The pavement passes the shops, and the bed, the hatch and the posts stop a walker', () => {
  // Along the fronts from Caroline Place to the bed.
  for (let i = 0; i <= 30; i++) assert.ok(streetClear(...from(-i, -0.75), 0.3), 'front ' + i)
  const inside = ([x, z]: [number, number], ring: [number, number][]) =>
    ring.every(([u, v], i) => {
      const [a, b] = ring[(i + 1) % ring.length]
      return (a - u) * (z - v) - (b - v) * (x - u) > 0 === (a - u) * (ring[(i + 2) % ring.length][1] - v) - (b - v) * (ring[(i + 2) % ring.length][0] - u) > 0
    })
  const solid = (p: [number, number]) => placeGuards.some((g) => g.id.startsWith('norfolkStreetWest-') && inside(p, g.points as [number, number][]))
  assert.ok(solid([(bed[0][0] + bed[2][0]) / 2, (bed[0][1] + bed[2][1]) / 2]))
  assert.ok(solid(from(0.15, 4.4)))
  for (const p of posts) assert.ok(solid(p))
  // The way between the tables and the way round the corner stay open.
  assert.ok(!solid(from(1.7, 5)))
  for (const s of [-0.5, 2.9, 6.5]) assert.ok(!solid(beside(s, 2.2)))
  for (const [p] of tables) assert.ok(solid(p))
  // One can step up to the door of 15-17 between its windows, but not through them.
  const [a, b] = region.buildings.find((f) => f.id === corner.id)!.points.slice(1, 3)
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  const door = (along: number, inward: number) => streetClear(a[0] + x * along + z * inward, a[1] + z * along - x * inward, 0.3)
  assert.ok(door((lobby15.left + lobby15.right) / 2, 0.6))
  for (const u of [1.5, 5.6]) assert.ok(!door(u, 0.1))
})
