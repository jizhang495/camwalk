import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Kit } from '../../client/src/three/kit'
import { clearance, radius } from '../../client/src/three/motor'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { raisedFootway } from '../../client/src/three/regional/footways'
import { coat } from '../../client/src/three/regional/homeFinish'
import { homePlans, longest, toWorld, type HomePlan } from '../../client/src/three/regional/homePlan'
import { placeGuards } from '../../client/src/three/regional/places'
import angus from '../../client/src/three/regional/places/angusClose'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { openings, paintHome } from '../../client/src/three/regional/suburbanHome'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { Faces, isSolid } from './homeChecks'
import { Meter } from './placeMeter'

test('The Angus Close name board and two casements occupy opposite Devonshire Road gables', () => {
  const [north] = homePlans.get('w134667519')!
  const [south] = homePlans.get('w134667524')!
  assert.equal(north.options.walls?.right?.board?.[0], 'ANGUS CLOSE')
  assert.deepEqual(openings(north, north.main, longest(north.main, 'right')!), [])
  isSolid(south)
  const windows = openings(south, south.main, longest(south.main, 'left')!)
  assert.equal(windows.length, 2)
  assert.equal(windows[0].x, windows[1].x)
  assert.ok(windows[0].top < windows[1].low)
  assert.ok(windows.every((w) => w.kind === 'window' && w.lights === 1))
})

// Count the bottom edges of the red course. It should run the same distance
// when the individual upright bricks give way to one strip per wall.
function course(plan: HomePlan, distant: boolean) {
  const band = coat(plan.options.band!).tint
  const k = new Faces()
  const triangle = k.tri.bind(k)
  const widths: number[] = []
  k.tri = (a, b, c, finish, uv, shade) => {
    triangle(a, b, c, finish, uv, shade)
    if (finish === band && a[1] === b[1]) {
      widths.push(b[0] - a[0])
      if (!distant) assert.equal(uv![0][0], uv![1][0])
    }
  }
  paintHome(k as unknown as Kit, plan, distant)
  assert.ok(k.count < 2700, plan.id + ' ' + k.count)
  return { widest: Math.max(...widths), length: widths.reduce((a, b) => a + b, 0) }
}

test('The buff returns and recessed house have a single red soldier band, simplified at distance', () => {
  for (const id of ['w134667519', 'w134667524', 'w134667518']) {
    const [plan] = homePlans.get(id)!
    assert.equal(plan.options.bandAt?.length, 1)
    assert.notEqual(coat(plan.options.wall!).tint, coat(plan.options.band!).tint)
    const near = course(plan, false)
    const far = course(plan, true)
    assert.ok(near.widest < 0.08 && far.widest > 3, id)
    assert.ok(Math.abs(near.length - far.length) < 0.001, id)
  }
})

test('Both tarmac footways clear the Angus Close pinch and follow the bend', () => {
  const way = region.roads.find((road) => road.id === 'w4235444')!
  for (let i = 0; i < way.points.length - 1; i++) {
    const section = roadSection(way, i)
    const { point, d, half } = section
    for (const side of [-1, 1]) {
      const finishes = new Set<string>()
      raisedFootway(way, i, side, section, {
        tri: (_a, _b, _c, finish) => {
          finishes.add(finish.split(':')[0])
        },
      })
      assert.ok(finishes.has('asphalt') && !finishes.has('pavement'))
      const steps = Math.ceil(d / 0.2)
      for (let s = 0; s <= steps; s++) {
        const [x, , z] = point(s / steps, side * (half + footWidth(way) / 2), 0)
        assert.ok(streetClear(x, z, radius + clearance), 'Obstruction at ' + [x, z])
        if (!i && s / steps > 0.7) assert.ok(pavementLift(x, z) > 0, 'No walking surface at ' + [x, z])
      }
    }
  }
})

test('The planting and parking stay off both walls, footways and door paths', () => {
  const guards = placeGuards.filter((g) => g.id.startsWith('angusClose-'))
  assert.equal(guards.filter((g) => g.id.includes('-car-')).length, 3)
  const houses = ['w134667519', 'w134667524', 'w134667518'].flatMap((id) => homePlans.get(id)!)
  for (const guard of guards) {
    assert.ok(!streetClear(...guard.centre))
    for (const [x, z] of guard.points) {
      assert.equal(pavementLift(x, z), 0, guard.id + ' over pavement')
      for (const p of houses) assert.ok(!occupies(x, z, p.site), guard.id + ' overlaps ' + p.id)
    }
  }
  // Each planned walk runs from the footway through a gate to a doorstep.
  for (const { garden, frame, id } of houses) {
    const path = garden?.path?.map((p) => toWorld(frame, p))
    assert.ok(path && path.length > 1, id)
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1],
        [u, v] = path[i]
      const steps = Math.ceil(Math.hypot(u - x, v - z) / 0.2)
      for (let j = 0; j <= steps; j++)
        assert.ok(streetClear(x + ((u - x) * j) / steps, z + ((v - z) * j) / steps, 0.4), id)
    }
  }
})

test('The single yellow lines stay on the carriageway and stop short of Devonshire Road', () => {
  const k = new Meter('angusClose')
  // Three cars share the same shell, trim and wheel buffers. Keep their
  // submitted triangles separate from the new kerb and planting geometry.
  const stamp = k.stamp.bind(k)
  const shapes = new Set<string>()
  let shared = 0
  k.stamp = (...args) => {
    const before = k.triangles
    const result = stamp(...args)
    shapes.add(args[0].uuid)
    shared += k.triangles - before
    return result
  }
  const tri = k.tri.bind(k)
  const devonshire = region.roads.find((f) => f.id === 'w3217814')!
  let area = 0
  k.tri = (a, b, c, finish, uv, shade) => {
    tri(a, b, c, finish, uv, shade)
    if (!finish.startsWith('marking:')) return
    for (const [x, , z] of [a, b, c]) {
      assert.equal(pavementLift(x, z), 0)
      assert.ok(
        nearest(x, z, devonshire.points[1], devonshire.points[2]) >
          (roadWidth(devonshire) / 2 + footWidth(devonshire)) ** 2
      )
    }
    area += Math.abs((b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2])) / 2
  }
  for (const _ of angus.paint(k)) continue
  // About 43 m of line, 6–7 cm wide with some loss of paint.
  assert.ok(area > 2.3 && area < 3, String(area))
  assert.equal(shapes.size, 3)
  assert.ok(shared < 3000, String(shared))
  assert.ok(k.triangles - shared < 1500, String(k.triangles - shared))
})
