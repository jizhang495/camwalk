import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import school from '../../client/src/three/blocks/w200575098'
import west from '../../client/src/three/blocks/w111772436'
import hall from '../../client/src/three/blocks/w111772437'
import cross from '../../client/src/three/blocks/w111772438'
import east from '../../client/src/three/blocks/w111772863'
import garden from '../../client/src/three/blocks/w111772864'
import office from '../../client/src/three/blocks/w200576556'
import link from '../../client/src/three/blocks/w135077621'
import corner from '../../client/src/three/blocks/w135077623'
import { Kit } from '../../client/src/three/kit'
import {
  angle,
  buttress,
  hoops,
  rail,
  road,
  spot,
  terrace,
  terraceY,
} from '../../client/src/three/regional/helmorePlan'
import { canopyEdge, north, schoolRing, west as front } from '../../client/src/three/regional/matthewSchoolPlan'
import grounds from '../../client/src/three/regional/places/matthewSchool'
import plan, {
  court,
  hedges,
  lane,
  leaves,
  panels,
  street,
  wickets,
} from '../../client/src/three/regional/places/plans/matthewSchool'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const along = (line: Vec2[], step = 0.25): Vec2[] =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)
    return Array.from(
      { length: n + 1 },
      (_, j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
    )
  })
const say = ([x, z]: Vec2) => x.toFixed(1) + ', ' + z.toFixed(1)
const walk = (line: Vec2[]) => {
  for (const p of along(line)) assert.ok(streetClear(...p, 0.33), 'blocked at ' + say(p))
}
const stops = (line: Vec2[]) => {
  for (const p of along(line, 0.6)) assert.ok(!streetClear(...p, 0.33), 'open at ' + say(p))
}
const middle = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

test('the grounds are open through the gates and under the canopy', () => {
  const yard = middle([leaves[0][0], leaves[1][0]])
  // From Caroline Place past the end of the building, across the playground and under the canopy.
  walk([[1176.5, -87.1], yard, [1186, -82], [1180, -70], [1171, -52], [1156, -50], north.map([-8, 0.3])])
  walk([front.map([34, 17]), front.map([6, 17])])
  // From Broad Street to the lawn, and to the hall between the ball court and its wall.
  walk([[1137.6, -21.2], middle([street[0], wickets[0][0]]), [1138, -31], front.map([30, 21])])
  walk([
    [1174.6, -6.6],
    [1175.4, -10],
    [1177.5, -20],
  ])
  walk([[1167, -28], middle([court[0][3], court[1][0]]), [1161.6, -38]])
})

test('fences, hedges and drawn walls stop a walker', () => {
  for (const line of [street, lane, panels, ...court, ...hedges.map(([run]) => run)]) stops(line)
  stops([...schoolRing, schoolRing[0]])
  stops([front.map([0, 0]), front.map([36, 0])])
})

test('the corner of the Helmore Building has its buttress, terrace and rail', () => {
  assert.ok(!streetClear(...angle, 0.33))
  assert.ok(!streetClear(...spot(0, buttress.foot - 0.3), 0.33))
  stops(rail)
  stops([road.map([hoops.from, -hoops.out]), road.map([hoops.to, -hoops.out])])
  const { from, far } = terrace
  // Up the steps and along the terrace on its drawn level.
  walk([road.map([from - 1.8, -5]), road.map([from + 16, -5])])
  for (const s of [from + 1, from + 9, from + 20]) {
    const drop = Math.abs(walkHeight(...road.map([s, -(far - 2)])) - terraceY(s, far - 2))
    assert.ok(drop < 0.06, s + ' m along the terrace feet are ' + drop.toFixed(2) + ' m off')
  }
})

type Parts = { triangles: number; low: number; high: number }
function count(paint: (k: Kit) => unknown, scope: 'building' | 'district' = 'building'): Parts {
  const k = new Kit(scope),
    seen = { triangles: 0, low: Infinity, high: -Infinity }
  const add = (n: number, ...at: number[]) => {
    assert.ok(at.every(Number.isFinite), 'not finite: ' + at)
    seen.triangles += n
    seen.low = Math.min(seen.low, at[1])
    seen.high = Math.max(seen.high, at[1])
  }
  k.tri = (...corners) => corners.slice(0, 3).forEach((p) => add(1 / 3, ...(p as number[])))
  k.box = (x, y, z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, 'box without a size at ' + [x, y, z])
    add(12, x, y, z)
  }
  k.cyl = (x, y, z, _t, _b, _h, _c, sides = 12) => add(sides * 4, x, y, z)
  k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
    add(sides * 4, x, y, z)
    add(0, X, Y, Z)
  }
  k.ball = (x, y, z) => add(80, x, y, z)
  k.sign = (x, y, z) => add(2, x, y, z)
  paint(k)
  return seen
}

test('the nine buildings and the grounds are finite and within their budget', () => {
  for (const [model, height] of [
    [school, 11],
    [corner, 13],
    [link, 14],
    [west, 6],
    [hall, 5],
    [cross, 5],
    [east, 5],
    [garden, 4],
    [office, 3],
  ] as const) {
    const { triangles, high } = count((k) => assert.ok(model.mass!(k, site(model.id)), model.id))
    assert.ok(high > height - 1.5 && high < height + 4.5, model.id + ' is ' + high.toFixed(1) + ' m high')
    assert.ok(triangles < 25000, model.id + ' has ' + triangles)
  }
  const { triangles } = count((k) => {
    for (const _ of grounds.paint(k)) continue
  })
  assert.ok(triangles < 90000, 'the grounds have ' + triangles)
  // The canopy stands over the walk, and nothing in the grounds is outside the streamed bounds.
  assert.ok(canopyEdge.every(([x, z]) => streetClear(x, z + 0.8, 0.1)))
  const [left, back, right, near] = plan.bounds
  for (const [, line] of plan.walls)
    for (const [x, z] of line) assert.ok(x > left && x < right && z > back && z < near)
})
