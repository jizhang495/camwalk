import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import toilets from '../../client/src/three/blocks/w100164965'
import mill from '../../client/src/three/blocks/w132852503'
import house119 from '../../client/src/three/blocks/w134025094'
import laundry from '../../client/src/three/blocks/w256225582'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { house, wc } from '../../client/src/three/regional/hemingfordPlan'
import { fence, millAt } from '../../client/src/three/regional/romseyMillPlan'
import setting, { bed, fronts, on, tall } from '../../client/src/three/regional/places/plans/hemingfordRoad'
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
  for (const [model, most, low, high] of [
    [mill, 25000, 12, 13.6],
    [house119, 25000, 9.4, 10.2],
    [laundry, 25000, 5.7, 6.2],
    [toilets, 25000, 3.3, 3.8],
  ] as const) {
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

test('A walker reaches the door of 119 and the doors of the toilets, and meets what stands before them', () => {
  for (const v of [4.2, 3.4, 2, 0.8]) assert.ok(streetClear(...house.at(3.6, v), 0.33), `gate of 119 at ${v}`)
  assert.ok(!streetClear(...house.at(1, house.wall.out), 0.1), 'garden wall')
  assert.ok(!streetClear(...house.at(1.5, 0.3), 0.1), 'bay')
  assert.ok(!streetClear(...house.at(2.8, 0.7), 0.1), 'clematis')
  assert.ok(streetClear(...house.at(4.1, 0.6), 0.33), 'door of 119')
  for (const [u, v] of [
    [0.3, 1.6],
    [4.2, 2.5],
    [9.2, 1.4],
  ])
    assert.ok(streetClear(...wc.at(u, v), 0.33), `toilets at ${u}`)
  // The hollow front lies behind the corner of the map.
  assert.ok(streetClear(...wc.at(4.25, 2.2), 0.2), 'middle door')
  assert.ok(!streetClear(...wc.at(4.25, 1.5), 0.1), 'timber front')
  for (const [u, v] of wc.hoops) assert.ok(!streetClear(...wc.at(u, v), 0.1), 'hoop')
})

test('The planted bed, the low walls and the hedge stop walkers and leave the pavement open', () => {
  const [near, far] = bed.r,
    middle = (near + far) / 2
  for (let s = bed.s[0] + 0.3; s < bed.s[1]; s += 0.5) {
    assert.ok(!streetClear(...on(s, middle), 0.1), `bed at ${s}`)
    assert.ok(streetClear(...on(s, far - 0.75), 0.45), `pavement at ${s}`)
  }
  for (const [, [a, b]] of [...fronts, ['hedge', tall] as const])
    for (const t of [0.1, 0.5, 0.9])
      assert.ok(!streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.1), `front at ${a}`)
  // The doors of 9, 11, 41 and 43 are reached between the walls.
  for (const s of [106.9, 102.1, 36.6, 34.7])
    for (const r of [2.6, 3, 3.4]) assert.ok(streetClear(...on(s, r), 0.33), `door at ${s}`)
  assert.ok(setting.trees.length > 20)
})
