import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import cavendishWest from '../../client/src/three/blocks/w133496579'
import cavendishNorth from '../../client/src/three/blocks/w133496585'
import wetenhall from '../../client/src/three/blocks/w133497714'
import leahOne from '../../client/src/three/blocks/w860620826'
import leahTwo from '../../client/src/three/blocks/w1168196176'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { frontOf } from '../../client/src/three/regional/catharinePlan'
import { cornerFrame, corners, northRow, westRow, workshop } from '../../client/src/three/regional/leahPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Counts triangles and finds the highest and the lowest painted point. */
function measure(model: BuildingDetail) {
  const k = new Kit('building'),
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
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok([x, z].every(Number.isFinite) && Math.min(w, h, d) > 0, `${model.name}: ${finish}`)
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
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top, foot }
}

test('Cavendish Place, the red corner houses and 1A Wetenhall Road keep their heights and budgets', (t) => {
  for (const [model, high] of [
    [cavendishWest, 9.1],
    [cavendishNorth, 9.7],
    [leahOne, 11],
    [leahTwo, 11],
    [wetenhall, 3.7],
  ] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 600 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(Math.abs(top - high) < 0.35, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.5, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

test('A walker reaches each front door and meets the walls that the map leaves out', () => {
  const west = frontOf(westRow.id, westRow.edge)!,
    north = frontOf(northRow.id, northRow.edge)!,
    one = cornerFrame(corners.one)!,
    two = cornerFrame(corners.two)!,
    garage = frontOf(workshop.id, workshop.edge)!,
    step = (northRow.to - northRow.from) / 7
  const open = [
    ...westRow.back.map((set, i) => west((i + 0.21) * westRow.step, set - 0.45)),
    ...Array.from({ length: 7 }, (_, i) => north(northRow.from + (i + 0.24) * step, northRow.front - 0.45)),
    north(3.1, northRow.front - 0.2),
    north(38.2, northRow.front - 0.2),
    one(2.4, -0.45),
    two(2.2, -0.45),
    garage(8.2, workshop.apron - 0.5),
  ]
  for (const [i, p] of open.entries()) assert.ok(streetClear(...p, 0.3), `door ${i} at ${p}`)
  const closed = [
    west(-1.5, 3),
    west(-2.5, 9),
    west(12, 10.5),
    west(12, 18.4),
    west(-4.45, -4),
    west(...westRow.lamp),
    north(2, 6),
    north(20, 6),
    one(9, 2),
    one(12, -0.6),
    two(8.5, 2),
    two(14, 0.3),
    garage(10, 1.45),
  ]
  for (const [i, p] of closed.entries()) assert.ok(!streetClear(...p, 0.3), `wall ${i} at ${p}`)
})
