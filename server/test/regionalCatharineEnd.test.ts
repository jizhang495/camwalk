import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { build } from '../../client/src/three/kit'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import place from '../../client/src/three/regional/places/catharineEnd'
import plan, {
  bays,
  beds,
  bins,
  boards,
  cars,
  east,
  kerbAt,
  lamp,
  on,
  pole,
  sign,
  west,
} from '../../client/src/three/regional/places/plans/catharineEnd'
import study from '../../client/src/three/regional/streets/w50839810'

/** Distance along Catharine Street and to the right of its mapped line. */
function along([x, z]: Vec2): Vec2 {
  let best: Vec2 = [0, Infinity]
  for (let s = 120; s < 300; s += 0.1) {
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
const homes = study.homes
  .filter((row) => !/garage|shed/.test(row.type))
  .flatMap((row) => row.homes.map(([id]) => homePlans.get(id)![0]))

test('Cars stand in the marked bays, off every door, and leave a lane and a pavement open', () => {
  assert.equal(homes.length, 43)
  const doors = homes.map((p) => along(toWorld(p.frame, [p.door, 0])))
  for (const { centre, scale } of cars) {
    const [s, r] = along(centre),
      side = Math.sign(r),
      half = 2.2 * scale,
      name = `a car at ${s.toFixed(1)} m`
    assert.ok(
      bays.some(([t, from, to]) => t === side && s - half > from && s + half < to),
      name + ' stands outside the bays'
    )
    const over = Math.abs(r) + 0.905 - kerbAt(edge(side), s)
    assert.ok(over > 0.2 && over < 0.5, `${name} stands ${over.toFixed(2)} m over the kerb`)
    for (const [q, t] of doors)
      if (Math.sign(t) === side && Math.abs(t) < 7) {
        const gap = Math.abs(t) - Math.abs(r) - 0.905
        assert.ok(
          Math.abs(q - s) > half + 0.2 || gap > 0.7,
          `${name} leaves ${gap.toFixed(2)} m before a door at ${q.toFixed(1)}`
        )
      }
    for (const other of cars)
      if (other.centre !== centre) {
        const [q, t] = along(other.centre),
          clear = half + 2.2 * other.scale
        if (Math.sign(t) === side) assert.ok(Math.abs(q - s) > clear + 0.3, name + ' touches the next one')
        else if (Math.abs(q - s) < clear)
          assert.ok(Math.abs(t) + Math.abs(r) - 1.81 > 2.3, name + ' closes the lane')
      }
  }
})

test('Beds, posts, bins and the fence leave the street, the drives and the front paths open', () => {
  for (const at of [pole, sign, lamp, ...bins.map(([at]) => at)]) {
    const [s, r] = along(at)
    assert.ok(Math.abs(r) - kerbAt(edge(r), s) > 0.1, `a post at ${s.toFixed(1)} m stands on the kerb`)
  }
  for (const { s, r } of beds) assert.ok(Math.abs(r[0]) - kerbAt(edge(r[0]), s[0]) > 1.3)
  for (const p of homes) {
    const [[s0], [s1]] = [toWorld(p.frame, [p.door - 0.45, 0]), toWorld(p.frame, [p.door + 0.45, 0])].map(along)
    const [, r] = along(toWorld(p.frame, [p.door, 0]))
    for (const { s, r: across } of beds)
      if (across[0] * r > 0 && Math.abs(r) > Math.abs(across[0]))
        assert.ok(Math.max(s0, s1) < s[0] || Math.min(s0, s1) > s[1], p.id + ' has its path in a bed')
  }
  // The drive beside 153 lies between its gable and the fence.
  const [from] = along(toWorld(homePlans.get('w430813460')![0].frame, [5.13, 0]))
  assert.ok(along(boards[0])[0] - from > 3.5)
})

test('The bounds fit what is drawn in the street', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  let faces = 0
  const { min, max } = new T.Box3().setFromObject(
    build((k) => {
      const { tri } = k
      k.tri = (...args) => (faces++, tri.apply(k, args))
      for (const _ of place.paint!(k) ?? []) continue
    })
  )
  const b = plan.bounds
  const gaps = [min.x - b[0], min.z - b[1], b[2] - max.x, b[3] - max.z]
  assert.ok(
    gaps.every((gap) => gap >= 0 && gap < 4),
    [min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join()
  )
  assert.ok(faces > 500 && faces < 40000, faces + ' faces')
})
