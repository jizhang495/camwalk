import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import johnsModel from '../../client/src/three/blocks/w172404658'
import { Kit } from '../../client/src/three/kit'
import {
  corners,
  johns,
  johnsGardens,
  parade,
  paradeGarden,
  parkParadeEdges,
  type Garden,
} from '../../client/src/three/regional/parkParadePlan'
import { paradeHouse } from '../../client/src/three/regional/parkParadeHouse'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('The houses are sound, keep their height and stay within their budget', () => {
  const models = [
    ...parade.map((h) => ({
      id: h.id,
      limit: h.no === 16 ? 12000 : 6000,
      paint: (k: Kit) => paradeHouse(k, site(h.id), h.no),
    })),
    { id: johnsModel.id, limit: 58000, paint: (k: Kit) => johnsModel.mass!(k, site(johnsModel.id)) },
  ]
  let total = 0
  for (const { id, limit, paint } of models)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let size = 0,
        high = 0
      const { tri, box, cyl } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][]) {
          assert.ok(p.every(Number.isFinite), id)
          high = Math.max(high, p[1])
        }
        for (const p of args[4] ?? []) assert.ok(p.every(Number.isFinite), id)
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, id + ' box ' + args.slice(0, 6).join(' '))
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      assert.equal(paint(k), true)
      if (scope === 'district') total += size
      if (process.env.SIZES) console.log(id, scope, size, high)
      assert.ok(size > 1500 && size < limit, id + ' has ' + size)
      assert.ok(high > 9 && high < 10, id + ' is ' + high)
    }
  if (process.env.SIZES) console.log('together', total)
})

const place = (g: Garden, x: number, z: number): Vec2 => {
  const d = [(g.b[0] - g.a[0]) / g.w, (g.b[1] - g.a[1]) / g.w]
  return [g.a[0] + x * d[0] - z * d[1], g.a[1] + x * d[1] + z * d[0]]
}
test('Every gate leads to its door, and the walls of bays and gardens stop a walker', () => {
  const gardens = [
    ...parade.map((h) => ({ h, g: paradeGarden(h, site(h.id).points) })),
    ...johnsGardens(site(johnsModel.id).points).map((g, i) => ({ h: johns[i], g })),
  ]
  for (const { h, g } of gardens) {
    const out = g.near + ((g.far - g.near) * g.gate) / g.w
    for (let z = 0.45; z < out + 0.6; z += 0.1)
      assert.ok(streetClear(...place(g, g.gate, z), 0.33), `${h.kind} ${h.no} path at ${z.toFixed(2)}`)
    assert.ok(!streetClear(...place(g, g.gate, -0.2), 0.33), h.no + ' door')
    const bay = h.hand > 0 ? 1.75 : g.w - 1.75
    for (const z of [0.4, 0.85]) assert.ok(!streetClear(...place(g, bay, z), 0.33), h.no + ' bay')
    assert.ok(!streetClear(...place(g, bay, out - 0.1), 0.33), h.no + ' garden wall')
  }
})

test('The side bay and the stack of No. 22 are solid, and the paths behind the houses stay open', () => {
  const h = parade.find((e) => e.no === 22)!,
    c = corners(site(h.id).points, h.hand)
  const l = Math.hypot(c.main[0] - c.left[0], c.main[1] - c.left[1]),
    e = [(c.main[0] - c.left[0]) / l, (c.main[1] - c.left[1]) / l]
  for (const [d, solid] of [
    [6.5, true],
    [3.7, true],
    [1.5, false],
  ] as const) {
    const at: Vec2 = [c.left[0] + d * e[0] + 0.5 * e[1], c.left[1] + d * e[1] - 0.5 * e[0]]
    assert.equal(!streetClear(...at, 0.3), solid, 'side of 22 at ' + d)
  }
  const edges = parkParadeEdges(region.buildings)
  assert.equal(new Set(edges.map((f) => f.id)).size, edges.length)
  const ways = new Set(['w25751103', 'w25751115', 'w356499916', 'w3992980', 'w143760228'])
  for (const { id, points } of region.roads.filter((f) => ways.has(f.id)))
    points.slice(1).forEach((b, i) => {
      const a = points[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
      for (let j = 0; j <= n; j++) {
        const [x, z] = [0, 1].map((q) => a[q] + ((b[q] - a[q]) * j) / n)
        for (const { points: ring, id: edge } of edges)
          for (const p of ring) assert.ok(Math.hypot(p[0] - x, p[1] - z) > 0.9, id + ' ' + edge)
      }
    })
})
