import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import briggsWestRange from '../../client/src/three/blocks/w129701097'
import briggsHouse from '../../client/src/three/blocks/w129701098'
import briggsStreetRange from '../../client/src/three/blocks/w129701099'
import briggsNorthRange from '../../client/src/three/blocks/w129701102'
import schoolCourt from '../../client/src/three/blocks/w133758815'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { frontOf } from '../../client/src/three/regional/catharinePlan'
import { front, planters, rail } from '../../client/src/three/regional/places/plans/briggsCourt'
import {
  briggsFive,
  briggsNorth,
  briggsStreet,
  briggsWest,
  thodaySchool,
} from '../../client/src/three/regional/thodayCourtsPlan'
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

test('School Court and Bill Briggs Court have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, low, high] of [
    [schoolCourt, 10.4, 12.2],
    [briggsWestRange, 7.1, 8.9],
    [briggsHouse, 6.3, 8.2],
    [briggsStreetRange, 7.4, 9.4],
    [briggsNorthRange, 7.4, 9.4],
  ] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1200 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.5, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('The passage and the wide arch of Bill Briggs Court are open between their walls', () => {
  const west = frontOf(briggsWest.id, briggsWest.edge)!,
    street = frontOf(briggsStreet.id, briggsStreet.edge)!,
    { passage, deep } = briggsWest,
    [l, r] = briggsStreet.arch
  for (let v = -1.2; v < deep + 1; v += 0.5) assert.ok(streetClear(...west(passage.at, v), 0.3), `passage ${v}`)
  for (let v = -1.5; v < briggsStreet.deep + 1.5; v += 0.5)
    for (const u of [l + 1, (l + r) / 2, r - 1])
      assert.ok(streetClear(...street(u, v), 0.3), `arch ${u.toFixed(1)}, ${v}`)
  for (const u of [passage.at - 1, passage.at + 1]) assert.ok(!streetClear(...west(u, 3), 0.3), `wall ${u}`)
  for (const u of [l - 1, r + 1]) assert.ok(!streetClear(...street(u, 3), 0.3), `wall ${u}`)
})

test('A walker reaches the doors and meets bays, stores and planters', () => {
  const school = frontOf(thodaySchool.id, thodaySchool.edge)!,
    west = frontOf(briggsWest.id, briggsWest.edge)!,
    five = frontOf(briggsFive.id, briggsFive.edge)!,
    street = frontOf(briggsStreet.id, briggsStreet.edge)!,
    north = frontOf(briggsNorth.id, briggsNorth.edge)!
  for (const d of thodaySchool.doors)
    assert.ok(streetClear(...school(thodaySchool.from + d, -0.7), 0.3), `School Court, door at ${d}`)
  for (const [name, p] of [
    ['School Court, bay', school(thodaySchool.bay.mid, -0.4)],
    ['School Court, porch', school(46, -0.5)],
    ['School Court, high block', school(6, 9)],
    ['School Court, wing', school(31, 18)],
    ['1 to 4, bay', west(briggsWest.bays[0], -0.3)],
    ['No. 5, bay', five(briggsFive.bays[0], -0.3)],
    ['Ross Street, bay', street(briggsStreet.bays[0], -0.3)],
    ['Ross Street, stores', street(-1.5, 3)],
    ['Ross Street, north bay', north(briggsNorth.bays[0], -0.3)],
  ] as const)
    assert.ok(!streetClear(...p, 0.1), name)
  // The planted garden before the south end is closed, the court behind the front is open.
  assert.ok(!streetClear(...school(5, 3), 0.3))
  assert.ok(streetClear(...school(5, -1.8), 0.3))
  assert.ok(streetClear(...school(21, 15), 0.3))
  for (const { s, r } of planters)
    assert.ok(!streetClear(...front((s[0] + s[1]) / 2, (r[0] + r[1]) / 2), 0.1), `planter ${s}`)
  assert.ok(!streetClear(...rail[0], 0.05))
})
