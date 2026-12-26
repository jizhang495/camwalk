import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import study from '../../client/src/three/regional/streets/w23794291'
import {
  bays,
  bed,
  bollards,
  cars,
  east,
  fences,
  gates,
  kerbAt,
  lamps,
  lines,
  on,
  pole,
  tree,
  west,
} from '../../client/src/three/regional/places/plans/catharineStreet'

/** Distance along Catharine Street and to the right of its mapped line. */
function along([x, z]: Vec2): Vec2 {
  let best: Vec2 = [0, Infinity]
  for (let s = 0; s < 310; s += 0.1) {
    const {
      at: [u, v],
      along: [dx, dz],
    } = on(s, 0)
    const d = Math.hypot(x - u, z - v)
    if (d < Math.abs(best[1])) best = [s, Math.sign((z - v) * dx - (x - u) * dz) * d]
  }
  return best
}
const edge = (r: number) => (r > 0 ? east : west)

test('The fronts of Catharine Street stand behind pavements of their own', () => {
  const ids = study.homes.flatMap((row) => row.homes.map(([id]) => id))
  assert.equal(new Set(ids).size, 43)
  let homes = 0
  for (const id of ids)
    for (const home of homePlans.get(id)!) {
      homes++
      for (const u of [0.1, home.wide - 0.1]) {
        const [s, r] = along(toWorld(home.frame, [u, 0]))
        const width = Math.abs(r) - kerbAt(edge(r), s)
        assert.ok(width > 1.25, `${id} leaves ${width.toFixed(2)} m of pavement at ${s.toFixed(0)} m`)
      }
      for (const { kind, a, b } of home.garden?.items ?? [])
        for (const q of [a, b]) {
          const [s, r] = along(toWorld(home.frame, q))
          assert.ok(
            Math.abs(r) - kerbAt(edge(r), s) > 1.2,
            `${id} ${kind} narrows the pavement at ${s.toFixed(0)} m`
          )
        }
    }
  assert.equal(homes, 57)
})

test('Cars keep to the marks, a lane and a pavement stay open beside them', () => {
  for (const { centre, scale } of cars) {
    const [s, r] = along(centre),
      side = Math.sign(r),
      half = 2.2 * scale,
      outer = Math.abs(r) + 0.905
    assert.ok(
      bays.some(([t, from, to]) => t === side && s - half > from && s + half < to),
      `a car at ${s.toFixed(1)} m stands outside the bays`
    )
    const over = outer - kerbAt(edge(side), s)
    assert.ok(over > 0.2 && over < 0.5, `a car at ${s.toFixed(1)} m stands ${over.toFixed(2)} m over the kerb`)
    const lane = Math.abs(r) - 0.905 + kerbAt(edge(-side), s)
    assert.ok(lane > 2.4, `${lane.toFixed(2)} m are left at ${s.toFixed(0)} m`)
    for (const other of cars)
      if (other.centre !== centre) {
        const [q, t] = along(other.centre)
        if (Math.sign(t) === side) assert.ok(Math.abs(q - s) > half + 2.2 * other.scale + 0.3)
        // Where cars face each other the lane between them stays wide enough.
        else if (Math.abs(q - s) < half + 2.2 * other.scale)
          assert.ok(Math.abs(t) + Math.abs(r) - 1.81 > 2.3, `the lane closes at ${s.toFixed(0)} m`)
      }
  }
  for (const [side, from, to] of lines)
    for (const [other, a, b] of bays) assert.ok(side !== other || to <= a || from >= b)
})

test('The bed, posts and gates leave the lane and the pavements open', () => {
  assert.ok(kerbAt(west, 11) + bed.r[0] > 3)
  assert.ok(kerbAt(east, 11) <= bed.r[0])
  const [s, r] = along(tree.at)
  assert.ok(s > bed.s[0] && s < bed.s[1] && r > bed.r[0] && r < bed.r[1])
  // A walker needs 0.6 m between the bollards and beside the poles.
  const posts = bollards.map((at) => along(at)[1])
  posts.slice(1).forEach((t, i) => assert.ok(t - posts[i] > 1))
  for (const at of [pole, ...lamps]) {
    const [u, v] = along(at)
    assert.ok(Math.abs(v) - kerbAt(edge(v), u) > 0.2)
  }
  for (const [name, from, to] of [...gates, ...fences])
    for (const [u, v] of [from, to])
      assert.ok(Math.abs(v) - kerbAt(edge(v), u) > 1.4, `the boards at ${name} stand on the pavement`)
})
