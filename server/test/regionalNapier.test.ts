import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import corner from '../../client/src/three/blocks/w137144557'
import opposite from '../../client/src/three/blocks/w137144564'
import mews from '../../client/src/three/blocks/w137144578'
import tower from '../../client/src/three/blocks/w137144585'
import eight from '../../client/src/three/blocks/w137144588'
import yard from '../../client/src/three/blocks/w137144591'
import ten from '../../client/src/three/blocks/w137144592'
import church from '../../client/src/three/blocks/w137145303'
import row from '../../client/src/three/blocks/w172137382'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { churchPoint, flintWalls } from '../../client/src/three/regional/christChurchPlan'
import * as plan from '../../client/src/three/regional/napierPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed, and the lowest and highest top. */
const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [church, 60000, 20, 24],
  [row, 25000, 8.5, 10.5],
  [yard, 25000, 5.3, 6],
  [tower, 25000, 7.4, 7.9],
  [mews, 25000, 8.5, 9],
  [eight, 25000, 10.9, 11.4],
  [ten, 25000, 10.9, 11.4],
  [corner, 25000, 8.6, 9.1],
  [opposite, 25000, 9, 9.5],
]

test('Christ Church and the buildings round Cobble Yard are sound, light and as high as surveyed', () => {
  for (const [model, limit, low, high] of models) {
    const site = region.buildings.find((f) => f.id === model.id)!
    const k = new Kit('building')
    let size = 0,
      top = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as number[][]) {
        assert.ok(p.every(Number.isFinite), model.id)
        top = Math.max(top, p[1])
      }
      assert.doesNotMatch(args[3], /NaN|undefined/)
      size++
      return tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(args.slice(0, 6).every((n) => Number.isFinite(n)), model.id) // prettier-ignore
      size += 12
      return box.apply(k, args)
    }
    model.mass!(k, site as never)
    assert.ok(size > 500 && size < limit, `${model.id} has ${size} triangles`)
    if (model !== church) assert.ok(top > low - 0.7 && top < high, `${model.id} is ${top} m high`)
  }
})

const walk = (from: Vec2, to: Vec2, radius = 0.33) => {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.25)
  return Array.from({ length: n + 1 }, (_, i) =>
    [0, 1].map((a) => from[a] + ((to[a] - from[a]) * i) / n)
  ).every(([x, z]) => streetClear(x, z, radius))
}

test('Both passages of Napier Street lead through, and their walls are solid', () => {
  const at = (u: number, v: number) => plan.on(plan.row, u, v)
  const mid = (plan.arch.from + plan.arch.to) / 2
  assert.ok(walk(at(mid, -1), at(mid, 12)), 'the arch to Cobble Yard is closed')
  assert.ok(walk(at(2, -1), at(2, 7.4)), 'the way under the bridge is closed')
  for (const [
    u,
    v,
  ] of [[plan.arch.from - 0.1, 3], [plan.arch.to + 0.1, 3], [10, 0.1], [25, 0.1], [plan.lane.to + 0.1, 4]]) // prettier-ignore
    assert.ok(!streetClear(...at(u, v), 0.33), `one walks through the wall at ${u}, ${v}`)
  const court = (u: number, v: number) => plan.on(plan.court, u, v)
  assert.ok(walk(court(11.5, -10), court(11.5, 11.5)), 'the court is closed')
  for (const [u, v] of plan.posts) assert.ok(!streetClear(...court(u, v), 0.33))
})

test('Christ Church stands behind solid flint walls and an open forecourt', () => {
  for (const wall of flintWalls)
    for (let i = 1; i < wall.length; i++) {
      const [a, b] = [wall[i - 1], wall[i]]
      for (const t of [0.2, 0.5, 0.8])
        assert.ok(!streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.33))
    }
  assert.ok(walk(churchPoint(0, -14), churchPoint(0, -7)), 'one cannot reach the porch')
  for (const [u, v] of [[0, 10], [-7, 10], [7, 10], [0, 0]]) assert.ok(!streetClear(...churchPoint(u, v), 0.33)) // prettier-ignore
})
