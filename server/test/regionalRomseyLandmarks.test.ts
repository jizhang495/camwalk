import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import fincham from '../../client/src/three/blocks/w1191463796'
import court from '../../client/src/three/blocks/w129695483'
import labourClub from '../../client/src/three/blocks/w132703006'
import house from '../../client/src/three/blocks/w132854413'
import church from '../../client/src/three/blocks/w133631854'
import unity from '../../client/src/three/blocks/w133637628'
import standard from '../../client/src/three/blocks/w134111534'
import hall from '../../client/src/three/blocks/w225925619'
import club from '../../client/src/three/blocks/w225925620'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { foundationLevel } from '../../client/src/three/foundations'
import * as plan from '../../client/src/three/regional/romseyLandmarksPlan'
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
  k.ground = () => foundationLevel(site)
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
  k.mountSign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top, foot }
}

test('The landmarks of Mill Road in Romsey have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, most, low, high] of [
    [church, 60000, 16, 24],
    [club, 25000, 8.5, 9.4],
    [hall, 25000, 7.3, 7.9],
    [standard, 25000, 11.8, 12.6],
    [labourClub, 25000, 5, 6],
    [unity, 25000, 9.8, 10.9],
    [fincham, 25000, 7.8, 8.7],
    [house, 25000, 10.2, 11.3],
    [court, 25000, 9.3, 10.1],
  ] as [BuildingDetail, number, number, number][]) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1000 && count < most, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.8, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('Walls that stand before the mapped fronts stop a walker, and the pavement stays open', () => {
  const clear = (f: plan.Front, at: Vec2, r = 0.33) => streetClear(...plan.place(f, at), r)
  for (const [f, name, walls, open] of [
    [
      plan.church,
      'church',
      [
        [-3, -1],
        [3.5, -2],
        [12.6, 4.4],
        [12.4, 19],
      ],
      [
        [-3, -4],
        [3.5, -4.6],
        [10, -4],
      ],
    ],
    [
      plan.pub,
      'pub',
      [
        [2, -0.5],
        [-2, 0.4],
        [6.9, 1],
      ],
      [
        [2, -2.4],
        [-2, -2.6],
        [6, -2.4],
      ],
    ],
    [
      plan.labour,
      'Labour Club',
      [
        [9, 0.5],
        [20, 1.4],
        [29, 13.5],
      ],
      [
        [9, -5],
        [20, -5],
      ],
    ],
    [
      plan.club,
      'Salisbury Club',
      [[4, 0.6], [14, 0.6], plan.flagpole],
      [
        [4, -4],
        [14, -4],
      ],
    ],
  ] as [plan.Front, string, Vec2[], Vec2[]][]) {
    for (const p of walls) assert.ok(!clear(f, p, 0.1), `${name}: wall at ${p}`)
    for (const p of open) assert.ok(clear(f, p), `${name}: pavement at ${p}`)
  }
  for (const [u, d] of plan.planters) assert.ok(!clear(plan.unity, [u, d], 0.1), `planter at ${u}`)
  for (let u = 0; u < 33; u++)
    assert.ok(clear(plan.unity, [u, -2.3], 0.3), `pavement before Unity Court at ${u}`)
})
