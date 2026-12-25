import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { streetTrees } from '../../client/src/geo/streetTrees'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import study from '../../client/src/three/regional/streets/w3128389'
import { kerbPosts } from '../../client/src/three/regional/vergePlan'
import { kerbAt } from '../../client/src/three/regional/sturtonEdges'
import plan, {
  bays,
  beside139,
  bollards,
  cars,
  dairy,
  east,
  lines,
  on,
  pole,
  west,
  yards,
} from '../../client/src/three/regional/places/plans/sturtonNorth'

/** Distance along Sturton Street and to the right of its mapped line. */
function along([x, z]: Vec2): Vec2 {
  let best: Vec2 = [0, Infinity]
  for (let s = 0; s < 377; s += 0.1) {
    const {
      at: [u, v],
      along: [dx, dz],
    } = on(s, 0)
    const d = Math.hypot(x - u, z - v)
    if (d < Math.abs(best[1])) best = [s, Math.sign((z - v) * dx - (x - u) * dz) * d]
  }
  return best
}

const ids = study.homes.flatMap((row) => row.homes.map(([id]) => id))

test('The north half of Sturton Street stands behind pavements of its own', () => {
  assert.equal(new Set(ids).size, 59)
  for (const id of ids) {
    const [home] = homePlans.get(id)!
    // Three houses front a service way.
    if (id.startsWith('w8278549') && /7[89]$|80$/.test(id)) continue
    for (const u of [0.1, home.wide - 0.1]) {
      const [s, r] = along(toWorld(home.frame, [u, 0]))
      const width = Math.abs(r) - kerbAt(r > 0 ? east : west, s)
      assert.ok(width > 1.1, `${id} leaves ${width.toFixed(2)} m of pavement at ${s.toFixed(0)} m`)
    }
    for (const { kind, a, b } of home.garden?.items ?? [])
      for (const q of [a, b]) {
        const [s, r] = along(toWorld(home.frame, q))
        assert.ok(
          Math.abs(r) - kerbAt(r > 0 ? east : west, s) > 1.1,
          `${id} ${kind} narrows the pavement at ${s.toFixed(0)} m`
        )
      }
  }
})

test('Parked cars keep to their bays and leave a lane', () => {
  for (const { centre, scale } of cars) {
    const [s, r] = along(centre),
      side = Math.sign(r),
      half = 2.2 * scale
    assert.ok(
      bays.some(([t, from, to]) => t === side && s - half > from && s + half < to),
      `a car at ${s.toFixed(1)} m stands outside the bays`
    )
    const near = kerbAt(side > 0 ? east : west, s) - Math.abs(r) - 0.905
    assert.ok(near > 0.05 && near < 0.3, near.toFixed(2))
    const lane = Math.abs(r) - 0.905 + kerbAt(side > 0 ? west : east, s)
    assert.ok(lane > 2.5, `${lane.toFixed(2)} m are left at ${s.toFixed(0)} m`)
    for (const other of cars)
      if (other.centre !== centre)
        assert.ok(
          Math.hypot(other.centre[0] - centre[0], other.centre[1] - centre[1]) > half + 2.2 * other.scale + 0.4,
          `two cars touch at ${s.toFixed(1)} m`
        )
  }
  for (const [side, from, to] of lines)
    for (const [other, a, b] of bays) assert.ok(side !== other || to <= a || from >= b)
})

test('The planes of the park stand behind the bollards and off the pavement', () => {
  const planes = plan.trees.filter((tree) => tree[4] === 'Platanus')
  assert.equal(planes.length, 12)
  for (const [x, z] of planes) {
    const [s, r] = along([x, z])
    assert.ok(r > 5.3 && r < 6.2, `a trunk at ${s.toFixed(0)} m stands ${r.toFixed(1)} m out`)
  }
  // Those on the map had their stems in the lane.
  const moved = [...streetTrees.values()].filter(([x, z]) =>
    planes.some(([a, b]) => Math.hypot(a - x, b - z) < 0.1)
  )
  assert.equal(moved.length, 4)
  for (const post of bollards.flat()) {
    const [s, r] = along(post)
    assert.ok(r - kerbAt(east, s) > 1.4, `a bollard narrows the pavement at ${s.toFixed(0)} m`)
  }
})

test('Lamps and poles leave the front doors open', () => {
  const posts = [pole, ...kerbPosts.filter(({ way }) => way === 'w3128389').map(({ at }) => at)]
  assert.equal(posts.length, 10)
  for (const [x, z] of posts)
    for (const home of homePlans.near({ west: x - 8, east: x + 8, north: z - 8, south: z + 8 })) {
      const [u, v] = toWorld(home.frame, [home.door, 0])
      assert.ok(Math.hypot(u - x, v - z) > 1.5, `a post stands in front of the door of ${home.id}`)
    }
})

test('The outbuilding beside 139 fits between both homes', () => {
  const ends = (id: string) => {
    const [{ frame, wide }] = homePlans.get(id)!
    return [toWorld(frame, [0, 0]), toWorld(frame, [wide, 0])]
  }
  const [a, b] = ends('w827854987'),
    [c] = ends('w134235742')
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1]),
    next = Math.hypot(c[0] - a[0], c[1] - a[1])
  assert.ok(Math.hypot(beside139(0, 0)[0] - a[0], beside139(0, 0)[1] - a[1]) < 0.05)
  assert.ok(dairy.x[0] > wide && dairy.x[1] < next - 0.6)
  assert.ok(dairy.gate[0] > wide && dairy.gate[1] < next)
})

test('The front walls of 126 to 130 stop a walker where they are drawn and leave their doors open', () => {
  for (const { home, walls } of yards) {
    const { frame, wide } = homePlans.get(home)![0]
    for (const [i, wall] of walls.entries()) {
      const [, line] = plan.walls.find(([name]) => name === home + '-front-' + i)!
      for (const [j, [u, out]] of wall.entries()) {
        const [x, z] = toWorld(frame, [u, -out])
        assert.ok(Math.hypot(x - line[j][0], z - line[j][1]) < 0.06, home)
      }
    }
    assert.ok(walls.every((wall) => wall.every(([u]) => u > 0 && u < wide)))
  }
})
