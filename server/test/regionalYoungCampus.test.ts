import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import theatre from '../../client/src/three/blocks/w1000536329'
import newStreet from '../../client/src/three/blocks/w1000536331'
import nurseryModel from '../../client/src/three/blocks/w134635220'
import schoolModel from '../../client/src/three/blocks/w134635221'
import cornerModel from '../../client/src/three/blocks/w48519467'
import albertModel from '../../client/src/three/blocks/w52528294'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { court, lights } from '../../client/src/three/regional/places/plans/youngCampus'
import {
  albert,
  albertAt,
  between,
  corner,
  cornerAt,
  range,
  schoolAt,
} from '../../client/src/three/regional/youngCampusPlan'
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

test('The university buildings and their neighbours have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, most, low, high] of [
    [newStreet, 60000, 13.8, 15.2],
    [theatre, 40000, 15.1, 16.2],
    [schoolModel, 25000, 7, 7.8],
    [nurseryModel, 25000, 6, 7],
    [albertModel, 25000, 8.8, 9.8],
    [cornerModel, 25000, 9.3, 10.3],
  ] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1200 && count < most, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.8, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('The passage from New Street leads to the court', () => {
  const [a, b, c, d] = range!.gate
  const [north, south] = [between(a, b, 0.5), between(c, d, 0.5)]
  for (let t = -0.1; t <= 1.1; t += 0.05)
    assert.ok(streetClear(...between(north, south, t), 0.33), `passage ${t}`)
  for (const [x, z] of [between(a, b, -0.3), between(a, b, 1.3)]) {
    const inside = between([x, z], between(c, d, 0.5), 0.2)
    assert.ok(!streetClear(...inside, 0.1), 'wall beside the passage')
  }
})

test('A walker crosses the court and meets the lights, the yard walls and the houses', () => {
  for (const v of [1, 4, 8, 12, 16]) assert.ok(streetClear(...court(-14.5, v), 0.33), `path at ${v}`)
  for (const u of [-14, -8.3, -2, 6, 14]) assert.ok(streetClear(...court(u, 18.6), 0.33), `court at ${u}`)
  for (const [at] of lights) assert.ok(!streetClear(...at, 0.1))
  // The lawn beside the west wing is open ground inside the outline of the school on the map.
  assert.ok(streetClear(...schoolAt!(3, 3.5), 0.33))
  for (const [u, v] of [
    [9, 4],
    [3, 9],
    [22, 5],
  ])
    assert.ok(!streetClear(...schoolAt!(u, v), 0.1), `school ${u}, ${v}`)
  const { house, wing, back } = albert
  assert.ok(!streetClear(...albertAt!(4, 4), 0.1))
  assert.ok(!streetClear(...albertAt!(4, 20), 0.1))
  assert.ok(!streetClear(...albertAt!(wing.u[1] - 0.15, (wing.end + back.v[0]) / 2), 0.1), 'yard wall')
  assert.ok(streetClear(...albertAt!(house.u[0] + 2.5, 11.5), 0.33), 'yard')
  // The cut corner leaves the pavement open.
  assert.ok(streetClear(...cornerAt!(-0.7, 0.5), 0.33))
  assert.ok(!streetClear(...cornerAt!(corner.party - 1, 4), 0.1))
})
