import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import cavendishPlace from '../../client/src/three/blocks/w133496590'
import sedgwick73 from '../../client/src/three/blocks/w133504441'
import catharine120 from '../../client/src/three/blocks/w133636140'
import catharine67 from '../../client/src/three/blocks/w133641306'
import jubileeTerrace from '../../client/src/three/blocks/w133643337'
import schoolCourtRange from '../../client/src/three/blocks/w133758816'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import {
  cavendish,
  corner69,
  former120,
  frontOf,
  jubilee,
  onJubilee,
  schoolCourt,
  warehouse,
} from '../../client/src/three/regional/catharinePlan'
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
  // A parked car stands at its height above the sea, not above the floor of the house. Count its faces alone.
  k.absolute = (paint) => {
    const before = { top, foot }
    paint()
    ;({ top, foot } = before)
  }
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

test('The corner buildings round Catharine Street have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, high] of [
    [sedgwick73, 6.9],
    [schoolCourtRange, 8.7],
    [jubileeTerrace, 8.6],
    [cavendishPlace, 9.1],
    [catharine67, 7.7],
    [catharine120, 9.1],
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
  // The planter, the brick pier and the gate stand before the front.
  const { planter, pier, gate } = schoolCourt
  for (const p of [planter.at, pier.at, ...gate]) assert.ok(!streetClear(...at(...p), 0.05), p.join())
})

test('A walker reaches each front and meets walls where the buildings leave their outlines', () => {
  const s73 = frontOf(warehouse.id, warehouse.edge)!,
    place = frontOf(cavendish.id, cavendish.edge)!,
    south = frontOf(corner69.id, corner69.edge)!,
    north = frontOf(former120.id, former120.edge)!
  const open = [
    // The paved space under the first floor of 73 between its bicycle and the porch, and that porch.
    s73(3.7, 1.6),
    s73(4.6, 1.6),
    ...jubilee.homes.slice(0, 5).map((u) => onJubilee!(u + 0.95, -0.45)),
    ...Array.from({ length: cavendish.count }, (_, i) =>
      place((i + 0.8) * cavendish.step, cavendish.back[i] - 0.45)
    ),
    south(0.8, -0.45),
    south(6.7, -0.45),
    north(0.3, -0.45),
  ]
  for (const [i, p] of open.entries()) assert.ok(streetClear(...p, 0.3), `door ${i} at ${p}`)
  const closed = [
    s73(2, 6),
    s73(2, 19),
    s73(6, 1.9),
    s73(...warehouse.bicycle),
    onJubilee!(1, 5),
    onJubilee!(25, 9),
    place(34, 4),
    place(20, 10),
    place(0.2, -3),
    south(5, 13.5),
    north(2, 14),
  ]
  for (const [i, p] of closed.entries()) assert.ok(!streetClear(...p, 0.3), `wall ${i} at ${p}`)
})
