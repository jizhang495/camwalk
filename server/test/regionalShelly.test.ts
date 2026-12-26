import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { frameAt } from '../../client/src/three/regional/solidSpans'
import {
  bay,
  beds,
  footway,
  handrail,
  houses,
  leanRing,
  rails,
  zinc,
} from '../../client/src/three/regional/shellyPlan'
import { crossesWall, streetClear, yawOf } from '../../client/src/three/streetPlan'
import type { BuildingDetail } from '../../client/src/three/blocks/types'

const ids =
  `w192253139 w130065916 w192253138 w130065919 w130065918 w130065911 w130065920 w130065917 w147984433 w192260764
w192260759 w192260761 w147984438 w147549439 w192254243 w192254240 w192254241 w192254244 w192254246 w192254239`.split(
    /\s+/
  )
const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = await Promise.all(ids.map(async (id) => (await import(`../../client/src/three/blocks/${id}`)).default as BuildingDetail)) // prettier-ignore

test('Shelly Row and Albion Row stay finite and within their budget', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0,
        bad = 0
      const ok = (...n: number[]) => n.every(Number.isFinite) || bad++
      k.tri = (a, b, c) => (triangles++, void ok(...a, ...b, ...c))
      k.box = (x, y, z, w, h, d) => {
        triangles += 12
        ok(x, y, z, w, h, d)
        if (!(w > 0 && h > 0 && d > 0)) bad++
      }
      k.cyl = (x, y, z, a, b, h, _t, sides = 12) => ((triangles += sides * 4), void ok(x, y, z, a, b, h))
      k.rod = (a, b, c, d, e, f, r, _t, sides = 8) => ((triangles += sides * 4), void ok(a, b, c, d, e, f, r))
      k.ball = () => void (triangles += 80)
      k.sign = () => undefined
      assert.equal(model.mass!(k, site(model.id)), true, model.id)
      assert.equal(bad, 0, model.id + ' ' + scope)
      if (process.env.COUNT) console.log(model.id, scope, triangles)
      assert.ok(triangles < 36_000, `${model.id} has ${triangles}`)
    }
})

test('every part can be laid on the ground of the street', () => {
  for (const model of models)
    assert.doesNotThrow(() => model.mass!(new Kit('district'), site(model.id)), model.id)
})

/** Points every 0.4 m along a line. */
const walk = (line: Vec2[]) =>
  line.slice(1).flatMap((q, i) => {
    const p = line[i],
      n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.4)
    return Array.from(
      { length: n + 1 },
      (_, j): Vec2 => [p[0] + ((q[0] - p[0]) * j) / n, p[1] + ((q[1] - p[1]) * j) / n]
    )
  })
test('the footway before the houses stays open between the beds and the railing', () => {
  for (const p of walk(footway)) assert.ok(streetClear(...p, 0.3), 'footway at ' + p)
})

test('beds, bays, railings and rear rooms stop a walker', () => {
  for (const { inner, outer } of beds)
    for (let i = 0; i < inner.length; i++) {
      const [p, q] = [inner[i], outer[i]]
      assert.ok(!streetClear((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), 'bed at ' + q)
    }
  for (const line of rails)
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]],
        n = Math.hypot(q[0] - p[0], q[1] - p[1]),
        [u, v] = [-(q[1] - p[1]) / n, (q[0] - p[0]) / n],
        [x, z] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
      assert.ok(crossesWall([x - u, z - v], [x + u, z + v]), 'rail at ' + [x, z])
    }
  for (const h of Object.values(houses)) {
    const [a, b] = h.front,
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    if ((h.out ?? bay.out) > 0.2)
      assert.ok(!streetClear(...frameAt(a, yawOf(a, b))(h.left ? 1 : w - 1, 0.3), 0.1), 'bay')
    const ring = leanRing(h)
    if (ring)
      assert.ok(!streetClear((ring[1][0] + ring[2][0]) / 2, (ring[1][1] + ring[2][1]) / 2, 0.1), 'rear room')
  }
})

test('the handrails of No. 7 are solid and leave its door open', () => {
  const at = frameAt(houses[handrail.id].front[0], yawOf(...houses[handrail.id].front))
  for (const t of [-1, 1]) {
    const x = handrail.x + t * handrail.half
    assert.ok(crossesWall(at(x - 0.3, 0.2), at(x + 0.3, 0.2)), 'rail ' + t)
  }
  assert.ok(streetClear(...at(handrail.x, 0.5), 0.3), 'door')
})

test('a walker reaches each front door', () => {
  for (const [id, h] of Object.entries(houses)) {
    const [a, b] = h.front,
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      at = frameAt(a, yawOf(a, b)),
      x = h.left ? 3.95 : w - 3.95
    assert.ok(streetClear(...at(x, 0.42)), 'door of ' + id)
  }
})

test('the carriage way of 18 to 24 St Peter’s Street is open to its gate', () => {
  const at = frameAt(zinc.front[0], yawOf(...zinc.front)),
    x = (zinc.way[0] + zinc.way[1]) / 2
  for (const z of [1, 0, -1, -2]) assert.ok(streetClear(...at(x, z)), 'way at ' + z)
  assert.ok(!streetClear(...at(x, -2.6)), 'gate')
  assert.ok(!streetClear(...at(2, -0.4)), 'rooms')
})
