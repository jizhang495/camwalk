import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { homePlans, toLocal, toWorld } from '../../client/src/three/regional/homePlan'
import study from '../../client/src/three/regional/streets/w1113762766'
import { kerbAt } from '../../client/src/three/regional/sturtonEdges'
import plan, {
  bays,
  between,
  cars,
  east,
  gardens,
  lines,
  on,
  west,
} from '../../client/src/three/regional/places/plans/sturtonWest'

/** Distance along Sturton Street and to the right of its mapped line. */
function along([x, z]: Vec2): Vec2 {
  let best: Vec2 = [0, Infinity]
  for (let s = 0; s < 252; s += 0.1) {
    const {
      at: [u, v],
      along: [dx, dz],
    } = on(s, 0)
    const d = Math.hypot(x - u, z - v)
    if (d < Math.abs(best[1])) best = [s, Math.sign((z - v) * dx - (x - u) * dz) * d]
  }
  return best
}

const rows = study.homes.flatMap((row) => row.homes.map(([id]) => ({ id, type: row.type })))

test('The west side of Sturton Street stands behind a pavement of its own', () => {
  assert.equal(new Set(rows.map((r) => r.id)).size, 50)
  for (const { id, type } of rows) {
    const [home] = homePlans.get(id)!
    // The two ranges in the yards have no street in front.
    if (type === 'lowBungalow' || id === 'w134255448') continue
    for (const u of [0.1, home.wide - 0.1]) {
      const [s, r] = along(toWorld(home.frame, [u, 0]))
      if (s > 250) continue
      const width = -r - kerbAt(west, s)
      assert.ok(width > 0.95, `${id} leaves ${width.toFixed(2)} m of pavement at ${s.toFixed(0)} m`)
    }
    for (const { kind, a, b } of home.garden?.items ?? [])
      for (const q of [a, b]) {
        // Fences beside a house are no front boundary.
        if (q[1] > -0.2) continue
        const [s, r] = along(toWorld(home.frame, q))
        // Beyond them the kerb turns towards the next reach of the street.
        if (s < 247)
          assert.ok(-r - kerbAt(west, s) > 0.9, `${id} ${kind} narrows the pavement at ${s.toFixed(0)} m`)
      }
  }
})

test('Parked cars of Sturton Street keep to their bays and leave a lane', () => {
  // And the low front that closes the gap beside The Petersfield.
  assert.equal(plan.solids.length, cars.length + 1)
  for (const { centre, scale } of cars) {
    const [s, r] = along(centre),
      side = Math.sign(r)
    const half = 2.2 * scale
    assert.ok(
      bays.some(([t, from, to]) => t === side && s - half > from && s + half < to),
      `a car at ${s.toFixed(1)} m stands outside the bays`
    )
    const near = kerbAt(side > 0 ? east : west, s) - Math.abs(r) - 0.905
    assert.ok(near > 0.05 && near < 0.3, near.toFixed(2))
    const lane = Math.abs(r) - 0.905 + kerbAt(side > 0 ? west : east, s)
    assert.ok(lane > 2.35, `${lane.toFixed(2)} m are left at ${s.toFixed(0)} m`)
  }
  for (const [side, from, to] of lines)
    for (const [other, a, b] of bays) assert.ok(side !== other || to <= a || from >= b)
})

test('The covered way of 39 is open and the garden walls leave it free', () => {
  const [home] = homePlans.get('w827854971')!
  const [at, wide] = home.options.passage!
  const u = home.wide * (1 - at)
  assert.ok(u + wide / 2 < home.wide - 0.05)
  for (const { a, b } of home.garden!.items)
    if (Math.max(a[1], b[1]) < -0.4)
      assert.ok(Math.max(a[0], b[0]) < u - wide / 2 + 0.1 || Math.min(a[0], b[0]) > u + wide / 2 - 0.1)
  assert.ok(Math.abs(toLocal(home.frame, toWorld(home.frame, [u, -1]))[0] - u) < 1e-6)
})

test('The drawn garden walls of Oswald Terrace and 35 to 39 are those which stop a walker', () => {
  const onto = (home: string, q: Vec2) => toWorld(homePlans.get(home)![0].frame, q)
  const drawn = [
    ...gardens.flatMap(({ home, walls }) => walls.map((wall) => wall.map((q) => onto(home, q)))),
    // Beside the doors, from the front to the pavement.
    ...between.map(({ home, at, out }) => [onto(home, [at, -0.05]), onto(home, [at, -out])]),
  ]
  assert.equal(drawn.length, plan.walls.length)
  for (const [i, [name, line]] of plan.walls.entries())
    for (const [j, [x, z]] of line.entries())
      assert.ok(Math.hypot(x - drawn[i][j][0], z - drawn[i][j][1]) < 0.02, name)
})
