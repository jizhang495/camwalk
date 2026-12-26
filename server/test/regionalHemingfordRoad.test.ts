import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import mill from '../../client/src/three/blocks/w132852503'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { fence, millAt } from '../../client/src/three/regional/romseyMillPlan'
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
  k.mountSign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top, foot }
}

test('Romsey Mill and its neighbours have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, most, low, high] of [[mill, 25000, 12, 13.6]] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1200 && count < most, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.8, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('A walker reaches both entrances of Romsey Mill and meets its walls and railings', () => {
  // Along Hemingford Road and Mill Road to the white doors, then through the railings to the glazed ones.
  for (let n = 4; n < 30; n += 1) assert.ok(streetClear(...millAt(-3.6, n), 0.33), `pavement at ${n}`)
  assert.ok(streetClear(...millAt(4.2, -4.2), 0.33), 'doors on Mill Road')
  for (const u of [-1.6, -0.5, 0.8, 2, 2.9])
    assert.ok(streetClear(...millAt(u, 21.6), 0.33), `entrance at ${u}`)
  assert.ok(!streetClear(...millAt(fence, 20), 0.1), 'railings')
  for (const [u, n] of [
    [9, 7],
    [4, -1.5],
    [6, 28],
    [0.5, 16.4],
    [-0.1, 28.3],
  ])
    assert.ok(!streetClear(...millAt(u, n), 0.1), `wall at ${u}, ${n}`)
})
