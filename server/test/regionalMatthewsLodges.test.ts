import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { regionalTreePoint } from '../../client/src/geo/trees'
import { Kit } from '../../client/src/three/kit'
import { doorsAt, gableHalf, lodges, plus } from '../../client/src/three/regional/matthewsLodgesPlan'
import { paintLodge } from '../../client/src/three/regional/matthewsLodges'
import { paintPavilion, paintShaft } from '../../client/src/three/regional/matthewsPavilions'
import { lodgeHedges, lodgeShrubs } from '../../client/src/three/regional/matthewsPlantingPlan'
import entrance, {
  boards,
  cornerHedge,
  rails,
} from '../../client/src/three/regional/places/plans/matthewsEntrance'
import { paintFlats, paintHouse } from '../../client/src/three/regional/matthewsSouthWest'
import { outOf, towards } from '../../client/src/three/regional/matthewsCornerPlan'
import { crossesWall, nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

type P = [number, number, number]
const by = new Map(region.buildings.map((b) => [b.id, b]))
const inside = ([x, y]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !odd : odd
  }, false)

/** Slates of a model in map points, and a count of everything it draws. */
function faces(id: string, paint: (k: Kit, site: (typeof region.buildings)[number]) => boolean) {
  const k = new Kit('building')
  const roof: P[][] = []
  let count = 0,
    base = { x: 0, y: 0, z: 0, yaw: 0 }
  const { at } = Kit.prototype
  k.at = function (x, y, z, yaw, draw) {
    const before = base
    const [c, s] = [Math.cos(before.yaw), Math.sin(before.yaw)]
    base = { x: before.x + x * c + z * s, y: before.y + y, z: before.z - x * s + z * c, yaw: before.yaw + yaw }
    at.call(this, x, y, z, yaw, draw)
    base = before
  }
  k.tri = (a, b, c, finish) => {
    count++
    const [cos, sin] = [Math.cos(base.yaw), Math.sin(base.yaw)]
    const points = [a, b, c].map(([x, y, z]): P => {
      assert.ok(Number.isFinite(x + y + z), id)
      return [base.x + x * cos + z * sin, base.y + y, base.z - x * sin + z * cos]
    })
    if (finish.startsWith('slate:')) roof.push(points)
  }
  const real = (...values: number[]) =>
    assert.ok(values.every(Number.isFinite), `${id} has a part at ${values}`)
  k.box = (x, y, z, w, h, d) => {
    real(x, y, z)
    assert.ok(Math.min(w, h, d) > 0, `${id} has an empty box ${w} ${h} ${d}`)
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _t, sides = 12) => {
    real(x, y, z, a, b, h)
    count += sides * 4
  }
  k.rod = (x, y, z, a, b, c, _r, _t, sides = 8) => {
    real(x, y, z, a, b, c)
    count += sides * 4
  }
  k.ball = () => void (count += 80)
  assert.ok(paint(k, by.get(id)!))
  return { roof, count }
}

test('The entrance blocks, the south-west corner and the pavilions are closed on top', () => {
  const models: [string, typeof paintLodge, low: number, high: number, limit: number][] = [
    ['w884149437', paintLodge, 5.5, 8.7, 25_000],
    ['w884149422', paintLodge, 5.5, 8.7, 25_000],
    ['w884149370', paintFlats, 2.5, 10.8, 15_000],
    ['w884149371', paintHouse, 5.4, 8.2, 8_000],
    ...['w884149325', 'w884149326', 'w884149327', 'w884149328'].map(
      (id): [string, typeof paintLodge, number, number, number] => [id, paintPavilion, 2.6, 4.7, 6_000]
    ),
  ]
  for (const [id, paint, low, high, limit] of models) {
    const { roof, count } = faces(id, paint)
    assert.ok(count < limit, `${id} draws ${count} triangles`)
    const flat = roof.flatMap(([a, b, c]) => {
      const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
      return Math.abs(turn) > 1e-4 ? [{ a, b, c, turn }] : []
    })
    for (const { turn } of flat) assert.ok(turn > 0, `${id} has a slope which faces down`)
    const ring = by.get(id)!.points
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    let top = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.35)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.35) {
        if (!inside([x, z], ring)) continue
        const h = Math.max(
          ...flat.map(({ a, b, c, turn }) => {
            const u = ((b[2] - z) * (c[0] - x) - (b[0] - x) * (c[2] - z)) / turn,
              v = ((c[2] - z) * (a[0] - x) - (c[0] - x) * (a[2] - z)) / turn,
              w = 1 - u - v
            return Math.min(u, v, w) < -2e-3 ? -1 : u * a[1] + v * b[1] + w * c[1]
          })
        )
        assert.ok(h > low && h < high, `${id} is open at ${x.toFixed(1)}, ${z.toFixed(1)}: ${h.toFixed(2)}`)
        top = Math.max(top, h)
      }
    assert.ok(top > high - 0.35, `${id} is only ${top.toFixed(2)} m high`)
  }
  for (const id of ['w884149323', 'w884149324']) assert.ok(faces(id, paintShaft).count < 5_000)
})

test('A walker reaches both doors of the gabled wings and not the garden behind the railings', () => {
  assert.equal(lodges().size, 2)
  for (const [id, { gable, turned, rails, stack }] of lodges()) {
    const d = towards(gable.front[0], gable.front[1]),
      out = outOf(d, turned)
    const at = (t: number, away: number): Vec2 => {
      const [x, y] = plus(plus(gable.front[0], d, t), out, away)
      return [x, -y]
    }
    for (const s of [-1, 1])
      for (let v = 0.45; v < 3; v += 0.2)
        assert.ok(streetClear(...at(gableHalf + s * doorsAt, v)), `${id} door at ${v.toFixed(2)}`)
    // The wing stands outside the outline on the map.
    assert.ok(!streetClear(...at(gableHalf, -1)), id)
    // So does the outside stack.
    for (const [x, y] of stack.slice(2)) assert.ok(!streetClear(x, -y, 0.02), `${id} stack at ${x}, ${-y}`)
    for (const line of rails) {
      const [a, b] = [line[1], line[2]],
        e = towards(a, b),
        o = outOf(e, turned),
        m = plus(a, e, 2)
      const [near, far] = [-0.35, 0.35].map((v): Vec2 => {
        const [x, y] = plus(m, o, v)
        return [x, -y]
      })
      assert.ok(crossesWall(near, far), `${id} has an open railing`)
    }
  }
})

test('Hedges, shrubs, rails, boards and trees keep clear of the kerbs, the paths, the walls and the mapped trees', () => {
  const plants = [
    ...Object.values(lodgeShrubs)
      .flat()
      .map(([x, z, width]) => ({ x, z, r: width / 2 })),
    ...entrance.trees.map(([x, z]) => ({ x, z, r: 0.2, tree: true })),
    ...boards.map(([[x, z]]) => ({ x, z, r: 0.4 })),
    ...[
      ...Object.values(lodgeHedges).flat(),
      cornerHedge,
      ...rails.map((line) => ({ line, depth: 0.15 })),
    ].flatMap(({ line, depth }) =>
      line.slice(1).flatMap((b, i) => {
        const a = line[i],
          n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4)
        return Array.from({ length: n + 1 }, (_, j) => ({
          x: a[0] + ((b[0] - a[0]) * j) / n,
          z: a[1] + ((b[1] - a[1]) * j) / n,
          r: depth / 2,
        }))
      })
    ),
  ]
  for (const { x, z, r, tree } of plants as { x: number; z: number; r: number; tree?: true }[]) {
    const spot = `plant at ${x.toFixed(1)}, ${z.toFixed(1)}`
    for (const way of region.roads) {
      // A path has no footway of its own.
      const beside = way.id === 'w4678126' ? 2 : way.tags.highway === 'residential' ? 1.48 : 0.1
      for (let i = 1; i < way.points.length; i++)
        assert.ok(
          Math.sqrt(nearest(x, z, way.points[i - 1], way.points[i])) > roadWidth(way) / 2 + beside + r,
          `${spot} stands on ${way.id}`
        )
    }
    if (!tree)
      for (const [a, b] of entrance.trees)
        assert.ok(Math.hypot(a - x, b - z) > r + 0.2, `${spot} holds a trunk`)
    for (const { id, points } of region.buildings) {
      if (Math.hypot(points[0][0] - x, points[0][1] - z) > 60) continue
      points.forEach((p, i) =>
        assert.ok(
          !inside([x, z], points) && Math.sqrt(nearest(x, z, p, points[(i + 1) % points.length])) > r,
          `${spot} touches ${id}`
        )
      )
    }
  }
})

test('The bounds of the entrance hold its painted ground, and every tree replaces a mapped one', async () => {
  const { default: place } = await import('../../client/src/three/regional/places/matthewsEntrance')
  const k = new Kit()
  const [left, back, right, forward] = entrance.bounds
  let count = 0
  const reach = [Infinity, Infinity, -Infinity, -Infinity]
  const seen = (x: number, z: number) => {
    count++
    reach[0] = Math.min(reach[0], x)
    reach[1] = Math.min(reach[1], z)
    reach[2] = Math.max(reach[2], x)
    reach[3] = Math.max(reach[3], z)
  }
  k.tri = (...corners) => {
    for (const [x, , z] of corners.slice(0, 3) as P[]) if (Math.hypot(x, z) > 100) seen(x, z)
  }
  k.rod = (x, _y, z, X, _Y, Z) => (seen(x, z), seen(X, Z))
  const { at } = Kit.prototype
  k.at = function (x, y, z, yaw, draw) {
    seen(x, z)
    at.call(this, x, y, z, yaw, draw)
  }
  k.sign = () => {}
  for (const _ of place.paint(k));
  assert.ok(count > 100)
  for (const spare of [reach[0] - left, reach[1] - back, right - reach[2], forward - reach[3]])
    assert.ok(spare > 0.6 && spare < 4, `Spare ground ${spare.toFixed(1)}`)
  const mapped = region.trees.map(regionalTreePoint)
  for (const [x, z] of entrance.trees)
    assert.ok(
      mapped.some(([a, b]) => Math.hypot(a - x, b - z) < 1.2),
      `New tree at ${x}, ${z}`
    )
})
