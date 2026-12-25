import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { corners, doorAt, outOf, towards } from '../../client/src/three/regional/matthewsCornerPlan'
import { paintCorner } from '../../client/src/three/regional/matthewsCorner'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

type P = [number, number, number]
const by = new Map(region.buildings.map((b) => [b.id, b]))
const move = ([x, y]: Vec2, [u, v]: Vec2, by: number): Vec2 => [x + u * by, y + v * by]
const inside = ([x, y]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !odd : odd
  }, false)

/** Loose triangles of a model in plan points, and a count of everything it draws. */
function faces(id: string) {
  const k = new Kit('building')
  const list: { points: P[]; finish: string }[] = []
  let count = 0,
    base = { x: 0, y: 0, z: 0, yaw: 0 }
  const { at } = Kit.prototype
  k.at = function (x, y, z, yaw, paint) {
    const before = base
    const [c, s] = [Math.cos(before.yaw), Math.sin(before.yaw)]
    base = { x: before.x + x * c + z * s, y: before.y + y, z: before.z - x * s + z * c, yaw: before.yaw + yaw }
    at.call(this, x, y, z, yaw, paint)
    base = before
  }
  k.tri = (a, b, c, finish) => {
    count++
    const [cos, sin] = [Math.cos(base.yaw), Math.sin(base.yaw)]
    list.push({
      finish,
      points: [a, b, c].map(([x, y, z]): P => {
        assert.ok(Number.isFinite(x + y + z))
        return [base.x + x * cos + z * sin, base.y + y, base.z - x * sin + z * cos]
      }),
    })
  }
  k.box = (_x, _y, _z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, `${id} has an empty box ${w} ${h} ${d}`)
    count += 12
  }
  k.cyl = (_x, _y, _z, _a, _b, _h, _t, sides = 12) => void (count += sides * 4)
  k.rod = (_x, _y, _z, _a, _b, _c, _r, _t, sides = 8) => void (count += sides * 4)
  k.ball = () => void (count += 80)
  assert.ok(paintCorner(k, by.get(id)!))
  return { list, count }
}

test('The corner blocks are closed on top, with their eaves above every wall', () => {
  assert.equal(corners().size, 8)
  for (const [id, plan] of corners()) {
    const { list, count } = faces(id)
    assert.ok(count < 25_000, `${id} draws ${count} triangles`)
    // Slates which face the sky.
    const roof = list
      .filter(({ finish }) => finish.startsWith('slate:'))
      .flatMap(({ points: [a, b, c] }) => {
        const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
        return Math.abs(turn) > 1e-4 ? [{ a, b, c, turn }] : []
      })
    for (const { turn } of roof) assert.ok(turn > 0, `${id} has a slope which faces down`)
    const ring = [
      plan.far,
      plan.near,
      ...plan.turret,
      plan.door,
      plan.party,
      plan.back,
      plan.inner,
      ...plan.rest,
    ]
    const heightAt = (x: number, z: number) =>
      Math.max(
        ...roof.map(({ a, b, c, turn }) => {
          const u = ((b[2] - z) * (c[0] - x) - (b[0] - x) * (c[2] - z)) / turn,
            v = ((c[2] - z) * (a[0] - x) - (c[0] - x) * (a[2] - z)) / turn,
            w = 1 - u - v
          return Math.min(u, v, w) < -1e-6 ? -1 : u * a[1] + v * b[1] + w * c[1]
        })
      )
    const xs = ring.map((p) => p[0]),
      ys = ring.map((p) => p[1])
    let top = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.4)
      for (let y = Math.min(...ys); y < Math.max(...ys); y += 0.4) {
        if (!inside([x, y], ring)) continue
        const h = heightAt(x, -y)
        assert.ok(h > 6.4 && h < 11, `${id} is open at ${x.toFixed(1)}, ${(-y).toFixed(1)}: ${h.toFixed(2)}`)
        top = Math.max(top, h)
      }
    assert.ok(top > 10.2 && top < 10.9, `${id} is ${top.toFixed(2)} m high`)
  }
})

test('A walker reaches the street door of each block between its railings', () => {
  for (const [id, { door, party, near, turned }] of corners()) {
    const along = towards(door, party),
      out = outOf(along, turned)
    const at = (t: number, by: number): Vec2 => {
      const [x, y] = move(move(door, along, t), out, by)
      return [x, -y]
    }
    for (let d = 0.45; d < 2.6; d += 0.2)
      assert.ok(streetClear(...at(doorAt, d)), `${id} door at ${d.toFixed(2)}`)
    assert.ok(!crossesWall(at(doorAt, 2), at(doorAt, 0.4)), id)
    assert.ok(crossesWall(at(doorAt + 1.8, 2), at(doorAt + 1.8, 0.4)), id)
    // The turret stands outside the outline on the map.
    const middle = move(
      [(near[0] + door[0]) / 2, (near[1] + door[1]) / 2],
      outOf(towards(near, door), turned),
      1
    )
    assert.ok(!streetClear(middle[0], -middle[1]), id)
  }
})
