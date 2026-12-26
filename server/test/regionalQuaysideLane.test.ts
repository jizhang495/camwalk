import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import hotel from '../../client/src/three/blocks/r18226032'
import odd from '../../client/src/three/blocks/w165739069'
import even from '../../client/src/three/blocks/w165739070'
import synagogue from '../../client/src/three/blocks/w207703969'
import five from '../../client/src/three/blocks/w296485517'
import wyng from '../../client/src/three/blocks/w482007153'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import {
  evenRow,
  flights,
  hotelId,
  laneOpen,
  oddRow,
  railings,
  treads,
} from '../../client/src/three/regional/quaysideLanePlan'
import { occupies } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('New Jordan’s Yard stays open through the hotel from Jordan’s Yard to Park Street', () => {
  const f = site(hotelId),
    open = laneOpen.get(f)!
  assert.equal(open.walks.length, 3)
  const clear = (a: number[], b: number[], what: string) => {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)
    for (let i = 0; i <= n; i++) {
      const [x, z] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
      assert.ok(!occupies(x, z, f, 0.45), `${what} is blocked at ${x.toFixed(1)}, ${z.toFixed(1)}`)
    }
  }
  for (const walk of open.walks) for (let i = 0; i + 1 < walk.length; i++) clear(walk[i], walk[i + 1], 'A way')
  // The mapped paths of the yard run through the same openings.
  for (const id of [
    'w1376789931',
    'w1376789933',
    'w1376789935',
    'w1414963739',
    'w1414963740',
    'w1414963741',
    'w1414963742',
  ]) {
    const { points } = region.roads.find((r) => r.id === id)!
    for (let i = 0; i + 1 < points.length; i++) clear(points[i], points[i + 1], id)
  }
})

test('steps lead down from every door of Portugal Street and no railing crosses them', () => {
  for (const row of [oddRow, evenRow]) {
    for (const x of row.doors) assert.ok(flights(row).some(({ l, r }) => x - 0.5 > l && x + 0.5 < r))
    for (const flight of flights(row)) {
      const steps = treads(row, flight)
      assert.ok(steps.length >= 2 && steps.length <= 7)
      for (let i = 1; i < steps.length; i++) assert.ok(steps[i - 1].y - steps[i].y < 0.2)
      for (const line of railings(row))
        for (const [x] of line) assert.ok(x < flight.l || x > flight.r, 'A railing stands on the steps')
    }
    // A bay never stands on the steps.
    for (const { x } of row.bays)
      for (const { l, r } of flights(row)) assert.ok(x + row.bay.half < l || x - row.bay.half > r)
  }
})

const budgets: [BuildingDetail, number, number][] = [
  [hotel, 60000, 19],
  [wyng, 30000, 14.5],
  [odd, 30000, 14],
  [even, 25000, 14],
  [synagogue, 12000, 11],
  [five, 12000, 7.5],
]
test('the models round Thompson’s Lane and Park Street are finite and within their budget', () => {
  for (const [model, limit, tall] of budgets) {
    const { id } = model,
      k = new Kit('building'),
      base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      assert.ok(p.toArray().every(Number.isFinite), id + ' has a point that is not finite')
      top = Math.max(top, p.y)
    }
    k.tri = (...corners) => {
      for (const p of corners.slice(0, 3)) reach(...(p as [number, number, number]))
      triangles++
    }
    k.box = (x, y, z, w, h, d) => {
      assert.ok(Math.min(w, h, d) > 0, `${id} has a box without a size: ${[x, y, z, w, h, d]}`)
      reach(x, y, z)
      triangles += 12
    }
    k.cyl = (x, y, z, _t, _b, h, _c, sides = 12) => {
      assert.ok(h > 0, id + ' has a cylinder without a height')
      reach(x, y, z)
      triangles += sides * 4
    }
    k.ball = (x, y, z) => {
      reach(x, y, z)
      triangles += 80
    }
    k.sign = () => void (triangles += 2)
    k.mountSign = () => void (triangles += 2)
    assert.ok(model.mass!(k, site(id)), id)
    assert.ok(top > 4 && top < tall, id + ' height ' + top.toFixed(1))
    assert.ok(triangles < limit, id + ' has ' + triangles)
    // Paving, plants and railings on the real ground.
    const street = new Kit()
    street.sign = street.mountSign = () => {}
    street.place(foundationLevel(site(id)), () => model.mass!(street, site(id)))
    if (process.env.COUNT) console.log(id, triangles, top.toFixed(1))
  }
})
