import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import newnhamHouse from '../../client/src/three/blocks/w119612808'
import mogfordLodge from '../../client/src/three/blocks/w143469255'
import { Kit } from '../../client/src/three/kit'
import {
  eastWall,
  fence,
  garden,
  house,
  laneWall,
  lodge,
  lodgePorch,
  northWall,
  pergolaWall,
  plan,
  roadWall,
} from '../../client/src/three/regional/newnhamHousePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!
/** Points every half metre along a line, `out` metres before its outer face. */
function* before(line: Vec2[], out: number): Generator<Vec2> {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let d = 0.5; d < l - 0.4; d += 0.5)
      yield [
        a[0] + ((b[0] - a[0]) * d) / l - ((b[1] - a[1]) * out) / l,
        a[1] + ((b[1] - a[1]) * d) / l + ((b[0] - a[0]) * out) / l,
      ]
  }
}

test('Newnham House and Mogford Lodge are finite and inside their budgets', () => {
  for (const [model, most] of [
    [newnhamHouse, 60_000],
    [mogfordLodge, 25_000],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0
      const finite = (n: number[]) => assert.ok(n.every(Number.isFinite), n.join(' '))
      const { tri, box, cyl, rod } = k
      k.tri = (...a) => {
        triangles++
        finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
        tri.apply(k, a)
      }
      k.box = (...a) => {
        triangles += 12
        finite(a.slice(0, 6) as number[])
        assert.ok(Math.min(a[3], a[4], a[5]) > 0, 'a box without size: ' + a.join(' '))
        box.apply(k, a)
      }
      k.cyl = (...a) => {
        triangles += 4 * (a[7] ?? 12)
        finite(a.slice(0, 6) as number[])
        cyl.apply(k, a)
      }
      k.rod = (...a) => {
        triangles += 4 * (a[8] ?? 8)
        finite(a.slice(0, 7) as number[])
        rod.apply(k, a)
      }
      assert.equal(model.mass!(k, site(model.id)), true)
      assert.ok(triangles > 4000 && triangles < most, `${model.id} ${scope}: ${triangles}`)
    }
})

test('The walls are solid, and the pavement and the lane before them stay open', () => {
  for (const [name, line] of Object.entries({ roadWall, laneWall, eastWall, northWall, fence })) {
    for (const p of before(line, -0.1)) assert.ok(!streetClear(...p, 0.1), name + ' at ' + p)
    for (const p of before(line, 0.45)) assert.ok(streetClear(...p, 0.33), 'before ' + name + ' at ' + p)
  }
  // The lane is narrow along the pergola, where the mapped house gives its width.
  for (const p of before(pergolaWall, 0.45)) assert.ok(streetClear(...p, 0.33), 'pergola at ' + p)
})

test('The drive, the garden path and its opening to the lane are open', () => {
  for (const id of ['w143469300', 'w164173231']) {
    const way = region.roads.find((r) => r.id === id)!
    for (const p of before(way.points, 0)) assert.ok(streetClear(...p, 0.45), id + ' at ' + p)
  }
  const middle: Vec2 = [(garden[0][0] + garden[1][0]) / 2, (garden[0][1] + garden[1][1]) / 2]
  for (let t = -1.6; t < 1.6; t += 0.2) assert.ok(streetClear(middle[0], middle[1] + t, 0.33), 'gate at ' + t)
})

test('The bay of Newnham House and the porch of the lodge stop a walker where they are drawn', () => {
  const { from, to, out } = house.bay
  assert.ok(!streetClear(...plan(-out + 0.1, (from + to) / 2), 0.2))
  assert.ok(streetClear(...plan(-out - 0.4, (from + to) / 2), 0.33))
  assert.ok(streetClear(...plan(-0.5, from - 0.5), 0.2), 'the corner beside the bay is open')
  assert.ok(!streetClear(...lodge(lodgePorch.s, lodgePorch.out - 0.1), 0.2))
  assert.ok(streetClear(...lodge(lodgePorch.s, lodgePorch.out + 0.45), 0.33))
})
