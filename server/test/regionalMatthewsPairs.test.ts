import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { paintPair } from '../../client/src/three/regional/matthewsPairs'
import {
  doorAt,
  flatDoor,
  outOf,
  pairs,
  plus,
  towards,
} from '../../client/src/three/regional/matthewsPairsPlan'
import { streetClear } from '../../client/src/three/streetPlan'

type P = [number, number, number]
const by = new Map(region.buildings.map((b) => [b.id, b]))
const inside = ([x, y]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a ? !odd : odd
  }, false)

/** Loose slates of a model on the map, and a count of everything it draws. */
function draw(id: string) {
  const k = new Kit('building')
  const slates: P[][] = []
  let count = 0,
    depth = 0
  const { at } = Kit.prototype
  k.at = function (x, y, z, yaw, paint) {
    // The roof is drawn in map space, inside the frame which carries the level.
    depth += x || z || yaw ? 1 : 0
    at.call(this, x, y, z, yaw, paint)
    depth -= x || z || yaw ? 1 : 0
  }
  k.tri = (a, b, c, finish) => {
    count++
    assert.ok([...a, ...b, ...c].every(Number.isFinite), id)
    if (!depth && finish.startsWith('slate:')) slates.push([a, b, c])
  }
  k.box = (_x, _y, _z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, `${id} has an empty box ${w} ${h} ${d}`)
    count += 12
  }
  k.cyl = (_x, _y, _z, _a, _b, h, _t, sides = 12) => {
    assert.ok(h > 0, id)
    count += sides * 4
  }
  k.rod = (_x, _y, _z, _a, _b, _c, _r, _t, sides = 8) => void (count += sides * 4)
  k.ball = () => void (count += 80)
  k.sign = () => void (count += 2)
  assert.ok(paintPair(k, by.get(id)!))
  return { slates, count }
}

test('The corner pairs have a closed roof which runs on over the party wall', () => {
  assert.equal(pairs().size, 9)
  for (const pair of new Set(pairs().values())) {
    const roof = [pair.house, ...(pair.flats ? [pair.flats] : [])].flatMap((id) => {
      const { slates, count } = draw(id)
      assert.ok(count < 15_000, `${id} draws ${count} triangles`)
      return slates
    })
    const faces = roof.flatMap(([a, b, c]) => {
      const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
      return Math.abs(turn) > 1e-4 ? [{ a, b, c, turn }] : []
    })
    for (const { turn } of faces) assert.ok(turn > 0, `${pair.house} has a slope which faces down`)
    const { free, party, end, back, rear } = pair
    const ring = [free, party, ...(end ? [...end.turret, end.corner, end.far, end.bend] : []), back, rear]
    const [xs, ys] = [0, 1].map((i) => ring.map((p) => p[i]))
    let top = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.23)
      for (let y = Math.min(...ys); y < Math.max(...ys); y += 0.23) {
        if (!inside([x, y], ring)) continue
        let h = -1
        for (const { a, b, c, turn } of faces) {
          const u = ((b[2] + y) * (c[0] - x) - (b[0] - x) * (c[2] + y)) / turn,
            v = ((c[2] + y) * (a[0] - x) - (c[0] - x) * (a[2] + y)) / turn
          if (Math.min(u, v, 1 - u - v) > -1e-6) h = Math.max(h, u * a[1] + v * b[1] + (1 - u - v) * c[1])
        }
        assert.ok(
          h > 5.15 && h < 8.7,
          `${pair.house} is open at ${x.toFixed(1)}, ${(-y).toFixed(1)}: ${h.toFixed(2)}`
        )
        top = Math.max(top, h)
      }
    assert.ok(top > 8.2, `${pair.house} is ${top.toFixed(2)} m high`)
  }
})

test('A walker reaches the front doors of the corner pairs, beside the bay and the turret', () => {
  for (const { house, free, party, end, extra, turned, bay } of new Set(pairs().values())) {
    const at = (p: Vec2, d: Vec2, t: number, out: Vec2, by: number): Vec2 => {
      const [x, y] = plus(plus(p, d, t), out, by)
      return [x, -y]
    }
    const along = towards(free, party),
      out = outOf(along, turned)
    for (let d = 0.5; d < 3; d += 0.2) {
      assert.ok(streetClear(...at(free, along, doorAt + extra, out, d)), `${house} door at ${d.toFixed(1)}`)
      if (end) assert.ok(streetClear(...at(end.corner, towards(end.corner, party), flatDoor, out, d)), house)
    }
    const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2]
    assert.ok(!streetClear(...middle(bay[1], bay[2])), house)
    if (end) assert.ok(!streetClear(...middle(end.turret[2], end.turret[3])), house)
  }
})
