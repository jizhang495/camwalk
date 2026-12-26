import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import town from '../../client/src/three/blocks/w1093985828'
import pairFront from '../../client/src/three/blocks/w129692323'
import corner from '../../client/src/three/blocks/w129700119'
import tomAmey from '../../client/src/three/blocks/w129701096'
import centre from '../../client/src/three/blocks/w129701100'
import range from '../../client/src/three/blocks/w129701106'
import rearRange from '../../client/src/three/blocks/w129701923'
import cromartyPlace from '../../client/src/three/blocks/w129701924'
import pairWing from '../../client/src/three/blocks/w430376606'
import { frontOf } from '../../client/src/three/regional/catharinePlan'
import * as plan from '../../client/src/three/regional/rossPlan'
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
    reach(y, y)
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

test('The buildings of Ross Street with a model of their own have their measured heights and keep to their budgets', (t) => {
  for (const [model, high] of [
    [centre, 7.9],
    [tomAmey, 10.5],
    [range, 8.5],
    [cromartyPlace, 7.4],
    [rearRange, 7.1],
    [town, 9.5],
    [corner, 9.9],
    [pairFront, 9.2],
    [pairWing, 6.3],
  ] as const) {
    const { count, top, foot } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 200 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(Math.abs(top - high) < 0.45, `${model.name}: ${top.toFixed(2)} m high`)
    assert.ok(foot < 0.1 && foot > -1.6, `${model.name}: foot at ${foot.toFixed(2)} m`)
  }
})

/** Middle of a ring of points. */
const middle = (ring: Vec2[]): Vec2 =>
  [0, 1].map((i) => ring.reduce((sum, p) => sum + p[i], 0) / ring.length) as Vec2

test('Walkers meet the drawn walls of Ross Street and pass where they are open', () => {
  const at = ({ id, edge }: { id: string; edge: number }) => frontOf(id, edge)!
  const open = (where: string, [x, z]: readonly number[], clear: boolean) =>
    assert.equal(streetClear(x, z, 0.33), clear, `${where} ${x.toFixed(1)}, ${z.toFixed(1)}`)
  const { cromarty, holland, pair, centre: hall, tomAmey: flats, ameyRange, millCorner } = plan
  const through = (cromarty.passage[0] + cromarty.passage[1]) / 2
  for (let v = -0.4; v < cromarty.back + 1.5; v += 0.4) open('car passage', at(cromarty)(through, v), true)
  open('front of Cromarty Place', at(cromarty)(12, cromarty.front + 0.1), false)
  for (const u of [2.6, 10.15, 18]) open('way to a door', at(cromarty)(u, cromarty.front - 0.5), true)
  open('bed rail', at(cromarty)(14, cromarty.railAt), false)
  for (const [a, b] of holland.bays) open('box bay', at(holland)((a + b) / 2, -holland.out - 0.1), false)
  for (const u of [3.95, 6.05, 14.05]) open('door of a town house', at(holland)(u, -0.5), true)
  open('garden of 80', at(pair)(2, 2.5), true)
  open('front of 80', at(pair)(2, pair.front + 0.1), false)
  for (const u of pair.doors) for (let v = 0; v < 3.6; v += 0.3) open('path of 80 and 82', at(pair)(u, v), true)
  open('entrance of the centre', at(hall)(hall.entrance.front + 0.5, 15), true)
  open('flat rooms of the centre', at(hall)(12, 22), false)
  open('low wall of the centre', at(hall)(hall.low.long + 2, 0.15), false)
  open('stores of Tom Amey Court', at(flats)(17, 8.6), false)
  for (const u of ameyRange.bays) open('canted bay', at(ameyRange)(u, -0.5), false)
  open('low room on Ross Street', at(millCorner)(21.6, 10), false)
  for (const ring of plan.millBays()) open('bay on Mill Road', at(millCorner)(...middle(ring)), false)
  // Ways through the gardens to the front doors, and the arched door on Ross Street.
  for (const [u, v] of [
    [0.9, -1.9],
    [0.9, -0.2],
    [9.5, -1.9],
    [9.5, -0.2],
    [-9.1, -1.3],
    [-9.1, 1.6],
    [21.1, 3.4],
  ])
    open('way to a door of the terrace', at(millCorner)(u, v), true)
  open('hedge on Mill Road', at(millCorner)(5, -1.4), false)
})
