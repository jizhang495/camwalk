import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import sedgwick73 from '../../client/src/three/blocks/w133504441'
import schoolCourtRange from '../../client/src/three/blocks/w133758816'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { frontOf, schoolCourt, warehouse } from '../../client/src/three/regional/catharinePlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Counts triangles and finds the highest and the lowest painted point. */
function measure(model: BuildingDetail) {
  const k = new Kit('district'),
    site = region.buildings.find((b) => b.id === model.id)!
  let count = 0,
    top = -Infinity,
    foot = Infinity,
    level = 0
  const reach = (...heights: number[]) => {
    for (const y of heights) {
      assert.ok(Number.isFinite(y))
      top = Math.max(top, level + y)
      foot = Math.min(foot, level + y)
    }
  }
  k.at = (x, y, z, yaw, paint) => {
    assert.ok([x, y, z, yaw].every(Number.isFinite))
    level += y
    paint()
    level -= y
  }
  k.place = (_level, paint) => paint()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok(
      [x, z].every(Number.isFinite) && Math.min(w, h, d) > 0,
      `${model.name}: ${finish} ${[x, y, z, w, h, d]}`
    )
    reach(y - h / 2, y + h / 2)
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 12) => {
    assert.ok([x, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0, model.name)
    reach(y - h / 2, y + h / 2)
    count += 4 * n
  }
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
  }
  k.ball = () => (count += 80)
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top, foot }
}

test('73 Sedgwick Street and School Court have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, high] of [
    [sedgwick73, 6.9],
    [schoolCourtRange, 8.7],
  ] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1200 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(Math.abs(top - high) < 0.35, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.5, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('The archway of School Court is open and its walls are closed', () => {
  const at = frontOf(schoolCourt.id, schoolCourt.edge)!
  for (let v = -2; v < 7; v += 0.5) assert.ok(streetClear(...at(10, v), 0.3), `${v} m into the archway`)
  for (const [u, v] of [
    [2, 1],
    [6, -1],
    [8.3, 2],
    [15, 3],
    [15, 7.5],
    [5, 18],
  ])
    assert.ok(!streetClear(...at(u, v), 0.3), `${u}, ${v}`)
})

test('A walker reaches the porch of 73 Sedgwick Street and meets the walls behind it', () => {
  const at = frontOf(warehouse.id, warehouse.edge)!
  // The paved space under the first floor and the porch.
  for (const u of [3.6, 4.6]) assert.ok(streetClear(...at(u, 1.6), 0.3), `${u} m along the front`)
  // The house, the garden room and the gate to the next house.
  for (const [u, v] of [
    [2, 6],
    [2, 19],
    [6, 1.9],
  ])
    assert.ok(!streetClear(...at(u, v), 0.3), `${u}, ${v}`)
})
