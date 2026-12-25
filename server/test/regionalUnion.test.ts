import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import union from '../../client/src/three/blocks/w132297255'
import { Kit } from '../../client/src/three/kit'
import {
  gateway,
  great,
  hall,
  place,
  recess,
  steps,
  unionId,
  unionRing,
} from '../../client/src/three/regional/unionPlan'
import { collisionRing, length, streetClear } from '../../client/src/three/streetPlan'

const site = region.buildings.find((b) => b.id === unionId)!

test('The Cambridge Union keeps its gables and roofs within its budget', () => {
  for (const scope of ['building', 'district'] as const) {
    const k = new Kit(scope)
    let count = 0,
      top = 0
    const note = (n: number, at: number[]) => {
      count += n
      if (!at.every(Number.isFinite)) assert.fail(String(at))
    }
    const tri = k.tri.bind(k)
    k.tri = (a, b, c, ...rest) => {
      note(1, [...a, ...b, ...c, ...(rest[1] ?? []).flat()])
      top = Math.max(top, a[1], b[1], c[1])
      tri(a, b, c, ...rest)
    }
    k.box = (x, y, z, w, h, d, tint) => {
      note(12, [x, y, z])
      if (!(Math.min(w, h, d) > 0)) assert.fail([tint, x, y, z, w, h, d].join(' '))
    }
    k.cyl = (x, y, z, r, b, h, _tint, sides = 12) => {
      note(4 * sides, [x, y, z])
      if (!(h > 0 && Math.max(r, b) > 0)) assert.fail([x, y, z, r, b, h].join(' '))
    }
    k.rod = (x, y, z, X, Y, Z, _r, _tint, sides = 8) => note(4 * sides, [x, y, z, X, Y, Z])
    k.ball = (x, y, z) => note(80, [x, y, z])
    // The only words are those of the photograph of 1 September 2021.
    k.sign = (x, y, z, _w, _h, text) => {
      note(2, [x, y, z])
      assert.equal(text, 'UNION')
    }
    assert.equal(union.mass!(k, site), true)
    assert.ok(count > 20_000 && count < 60_000, String(count))
    assert.ok(top > 16 && top < 17.5, String(top))
  }
})

test('The walls of the entrance follow one line and leave the strip before them open', () => {
  assert.equal(collisionRing(site), unionRing)
  // A simple outline: no two sides cross.
  const side = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const n = unionRing.length
  for (let i = 0; i < n; i++)
    for (let j = i + 2; j < n; j++) {
      if ((j + 1) % n === i) continue
      const [a, b, c, d] = [unionRing[i], unionRing[i + 1], unionRing[j], unionRing[(j + 1) % n]]
      assert.ok(side(a, b, c) * side(a, b, d) > 0 || side(c, d, a) * side(c, d, b) > 0, [i, j].join(' '))
    }
  // From the mapped path to the steps, then along the beds to both ends.
  const stroll = (a: Vec2, b: Vec2) => {
    const d = length(a, b)
    for (let s = 0; s <= d; s += 0.25) {
      const [x, z] = [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
      assert.ok(streetClear(x, z, 0.33), [x, z].join(' '))
    }
  }
  const path: Vec2 = [127.4, -505.5],
    foot = place(hall, (steps.from + steps.to) / 2, steps.front - 0.6)
  stroll(path, foot)
  const round = place(hall, steps.to + 0.6, steps.front - 0.6)
  stroll(foot, round)
  stroll(round, place(hall, great.to - 0.5, great.front - 1.4))
  stroll(path, place(hall, recess.end - 1, recess.lower - 1.2))
  for (const u of [gateway.from + 0.2, 11.4, gateway.to + 0.3])
    assert.ok(!streetClear(...place(hall, u, gateway.front + 0.3), 0.33))
})

test('Both mapped paths pass the bays of the Union', () => {
  for (const id of ['w1087907234', 'w1087907229']) {
    const way = region.roads.find((f) => f.id === id)!
    way.points.slice(1).forEach((b, i) => {
      const a = way.points[i],
        d = length(a, b)
      for (let s = 0; s <= d; s += 0.4)
        assert.ok(
          streetClear(a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d, 0.3),
          [id, i, s].join(' ')
        )
    })
  }
})
