import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import church from '../../client/src/three/blocks/w92878394'
import { Kit } from '../../client/src/three/kit'
import yard from '../../client/src/three/regional/places/roundChurchyard'
import plan, { centre, church as inChurch } from '../../client/src/three/regional/places/plans/roundChurchyard'
import { length, streetClear } from '../../client/src/three/streetPlan'

const site = region.buildings.find((b) => b.id === church.id)!

/** Paint with a kit that only notes its triangles and corners. */
function record(paint: (k: Kit) => void, scope: 'building' | 'district' = 'building') {
  const k = new Kit(scope)
  let count = 0
  const spots: { at: number[]; tint: string; kind: string }[] = []
  const note = (kind: string, n: number, at: number[], tint: string) => {
    count += n
    assert.ok(at.every(Number.isFinite), kind + ' ' + tint)
    spots.push({ at, tint, kind })
  }
  k.tri = (a, b, c, tint) => note('tri', 1, [...a, ...b, ...c], tint)
  k.box = (x, y, z, w, h, d, tint) => {
    assert.ok(Math.min(w, h, d) > 0, tint)
    note('box', 12, [x, y, z], tint)
  }
  k.cyl = (x, y, z, r, b, h, tint, sides = 12) => {
    assert.ok(Math.max(r, b) > 0 && h > 0, tint)
    note('cyl', 4 * sides, [x, y, z], tint)
  }
  k.rod = (x, y, z, X, Y, Z, _r, tint, sides = 8) => note('rod', 4 * sides, [x, y, z, X, Y, Z], tint)
  k.ball = (x, y, z, _a, _b, _d, tint) => note('ball', 80, [x, y, z], tint)
  k.sign = (x, y, z, _w, _h, text) => note('sign', 2, [x, y, z], text)
  paint(k)
  return { count, spots }
}

test('The Round Church keeps its two cones, drum, west door and three gables within its budget', () => {
  const { count, spots } = record((k) => assert.equal(church.mass!(k, site), true))
  assert.ok(count > 40_000 && count < 60_000, String(count))
  // Triangles reach the kit in the plan of the church, about the middle of the circle.
  const slates = spots.filter(
    ({ kind, tint, at }) => kind === 'tri' && tint.startsWith('rubble') && at[1] > 10.2
  )
  assert.ok(slates.length > 2000)
  assert.ok(Math.max(...slates.map(({ at }) => at[1])) > 15.6)
  for (const { at } of slates) assert.ok(Math.hypot(at[0], at[2]) < 4.7)
  for (const { kind, at } of spots)
    for (const y of kind === 'tri' ? [at[1], at[4], at[7]] : [at[1]]) assert.ok(y > -0.6 && y < 18.4, String(y))
  assert.ok(spots.every(({ kind }) => kind !== 'sign'))
})

test('The churchyard wall leaves the gate, both mapped paths and the west door open', () => {
  const [x, z] = church.view
  assert.ok(streetClear(x, z, 0.45))
  const walkable = (a: Vec2, b: Vec2, half: number) => {
    const d = length(a, b),
      [u, w] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
    for (let s = 0; s <= d; s += 0.4) {
      // The paths run on past the Union, beyond this churchyard.
      if (a[0] + u * s > plan.bounds[2]) return
      const open = [0, -0.4, 0.4].some(
        (o) => Math.abs(o) <= half && streetClear(a[0] + u * s - w * o, a[1] + w * s + u * o, 0.3)
      )
      assert.ok(open, [a, b, s.toFixed(1)].join(' '))
    }
  }
  for (const id of ['w1087907229', 'w1087907234']) {
    const way = region.roads.find((f) => f.id === id)!
    way.points.slice(1).forEach((b, i) => walkable(way.points[i], b, 0.5))
  }
  // From the pavement of Bridge Street through the gate to the west door
  walkable([x, z], [88.6, -489.8], 0.5)
  // The pilasters of the door and the south-west buttress stand out from the mapped walls.
  for (const [u, v] of [
    [-7.75, -1.8],
    [-7.75, 1.8],
    [3.8, 9.65],
  ])
    assert.equal(streetClear(...inChurch(u, v), 0.1), false, [u, v].join(' '))
  assert.ok(streetClear(...inChurch(-8.1, 0), 0.4))
  for (const [tx, tz] of plan.trees) assert.ok(Math.hypot(tx - centre[0], tz - centre[1]) > 9)
})

test('The boards and the street plate use the wording of the dated photographs', () => {
  const { count, spots } = record((k) => {
    for (const _ of yard.paint!(k) as Iterable<void>) continue
  }, 'district')
  assert.ok(count < 12_000, String(count))
  const words = new Set(spots.flatMap(({ kind, tint }) => (kind === 'sign' ? [tint] : [])))
  assert.deepEqual([...words].sort(), [
    'DISCOVER',
    'ROUND CHURCH STREET',
    'ROUND CHURCH VISITOR CENTRE',
    'THE CAMBRIDGE STORY',
    'TOURS  |  EXHIBITION  |  FILM',
  ])
})
