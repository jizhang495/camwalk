import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import ramanujan from '../../client/src/three/blocks/w1087907233'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import {
  at,
  bayAt,
  cabinets,
  fence,
  long,
  north,
  porches,
  ramanujanCeilings,
  ramanujanId,
  ramanujanRing,
  south,
  wide,
} from '../../client/src/three/regional/ramanujanPlan'
import { collisionRing, length, streetClear } from '../../client/src/three/streetPlan'

const site = region.buildings.find((b) => b.id === ramanujanId)!

test('Ramanujan House keeps its gables and stacks within its budget', () => {
  for (const scope of ['building', 'district'] as const) {
    const k = new Kit(scope)
    let count = 0,
      top = 0
    const words = new Set<string>()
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
    k.sign = (x, y, z, _w, _h, text) => {
      note(2, [x, y, z])
      words.add(text)
    }
    assert.equal(ramanujan.mass!(k, site), true)
    assert.ok(count > 15_000 && count < 50_000, String(count))
    assert.ok(top > 17.3 && top < 17.8, String(top))
    // The only words are those on the fence, as photographed on 20 September 2023.
    assert.deepEqual([...words].sort(), ['20', 'PARK STREET'])
  }
})

test('The walls follow the photographs and stand inside the mapped outline to the street', () => {
  assert.equal(collisionRing(site), ramanujanRing)
  assert.ok(Math.abs(foundationLevel(site) - 2.08) < 0.05, String(foundationLevel(site)))
  // A simple outline: no two sides cross.
  const side = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const n = ramanujanRing.length
  for (let i = 0; i < n; i++)
    for (let j = i + 2; j < n; j++) {
      if ((j + 1) % n === i) continue
      const [a, b, c, d] = [
        ramanujanRing[i],
        ramanujanRing[i + 1],
        ramanujanRing[j],
        ramanujanRing[(j + 1) % n],
      ]
      assert.ok(side(a, b, c) * side(a, b, d) > 0 || side(c, d, a) * side(c, d, b) > 0, [i, j].join(' '))
    }
  // Each upper storey hangs above a head.
  for (const { low, high } of ramanujanCeilings) assert.ok(low > 4.4 && high > low + 10)
})

test('Walkers pass both streets, the cut corner and the porches, but not the walls and the fence', () => {
  const stroll = (a: Vec2, b: Vec2) => {
    const d = length(a, b)
    for (let s = 0; s <= d; s += 0.25) {
      const [x, z] = [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
      assert.ok(streetClear(x, z, 0.33), [x, z].join(' '))
    }
  }
  stroll(at(-0.6, 0.5), at(-0.6, wide))
  stroll(at(-0.6, wide - 0.8), at(1.4, wide + 0.45))
  const past = wide + 1.1
  stroll(at(1.4, past), at(long, past))
  for (const { bay } of porches) {
    const [a, b] = bayAt(bay)
    stroll(at((a + b) / 2, past), at((a + b) / 2, wide - 0.5))
  }
  stroll(at(-0.6, (south.to + north.from) / 2), at(0.6, (south.to + north.from) / 2))
  for (const p of [
    at(0.1, 1.2),
    at(0.1, 9),
    at(9, wide - 0.1),
    at(fence.front, -1.5),
    at(3, -fence.out),
    at(cabinets[0].into + 0.7, wide + 0.3),
  ])
    assert.ok(!streetClear(...p, 0.33), String(p))
})
