import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import hostel from '../../client/src/three/blocks/w107284916'
import caius from '../../client/src/three/blocks/w14021783'
import peterhouse from '../../client/src/three/blocks/w14021911'
import christs from '../../client/src/three/blocks/w14021989'
import margaret from '../../client/src/three/blocks/w14020329'
import queens from '../../client/src/three/blocks/w14020435'
import court from '../../client/src/three/blocks/w166260641'
import ferry from '../../client/src/three/blocks/w179837568'
import tower from '../../client/src/three/blocks/w204395814'
import {
  boathouseSolids,
  ferryFence,
  hostelPorch,
  peterWalls,
  planFrame,
  type Front,
} from '../../client/src/three/regional/boathousePlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const models = [christs, margaret, queens, caius, peterhouse, court, ferry, tower, hostel]

/** Counts triangles, and measures how high and how deep the painted parts reach. */
function record(paint: (k: Kit) => void) {
  const k = new Kit('district')
  let level = 0,
    count = 0,
    top = -Infinity,
    foot = Infinity
  const reach = (...heights: number[]) => {
    for (const y of heights) {
      assert.ok(Number.isFinite(y))
      top = Math.max(top, level + y)
      foot = Math.min(foot, level + y)
    }
  }
  k.at = (_x, y, _z, _yaw, inner) => {
    const before = level
    level += y
    inner()
    level = before
  }
  k.place = (_level, inner) => inner()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok([x, z, w, d].every(Number.isFinite) && Math.min(w, h, d) > 0, `${finish} ${[x, y, z, w, h, d]}`)
    reach(y - h / 2, y + h / 2)
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 8) => {
    assert.ok([x, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    reach(y)
    count += 4 * n
  }
  k.ball = () => (count += 80)
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 24
  }
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  paint(k)
  return { count, top, foot }
}

test('Every boathouse stands on the ground and keeps to its triangle budget', () => {
  for (const m of models) {
    const site = region.buildings.find((b) => b.id === m.id)!
    const { count, top, foot } = record((k) => assert.equal(m.mass!(k, site), true))
    const landmark = [christs, margaret, queens, caius].includes(m)
    assert.ok(count > 1500 && count < (landmark ? 60000 : 25000), `${m.name}: ${count} triangles`)
    assert.ok(top > 7 && top < 16, `${m.name}: ${top.toFixed(1)} m high`)
    assert.ok(foot < 0 && foot > -3, `${m.name}: ${foot.toFixed(1)} m deep`)
  }
})

test('Stairs, racks, walls and hedges leave the river path and Ferry Path open', () => {
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 480 && x < 830 && z > -1120 && z < -880)
  )
  assert.ok(near.some((r) => r.id === 'w3994640'))
  assert.ok(near.some((r) => r.id === 'w367664946'))
  for (const solid of boathouseSolids)
    for (const [i, a] of solid.points.entries()) {
      const b = solid.points[(i + 1) % solid.points.length]
      for (let t = 0; t < 1; t += 0.25) {
        const [x, z]: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        for (const road of near)
          for (let j = 1; j < road.points.length; j++) {
            const gap = Math.sqrt(nearest(x, z, road.points[j - 1], road.points[j]))
            // The narrow path to the concrete steps ends beside the timber stair of Peterhouse.
            const least = ['w28267436', 'w28267483'].includes(road.id) ? 0.9 : 1.2
            assert.ok(gap > least, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
          }
      }
    }
})

test('The fence of Ferry House stops a walker', () => {
  const at = planFrame('ferry')
  assert.ok(!streetClear(...at(1.5, ferryFence.v + 0.42), 0.3))
  assert.ok(streetClear(...at(1.5, ferryFence.v - 1.2), 0.3))
})

test('Walkers keep to the drawn walls of 28 Ferry Path and Peterhouse', () => {
  const { l, r, f } = hostelPorch
  assert.ok(!streetClear(...planFrame('hostel')((l + r) / 2, f + 0.3), 0.25))
  const { deep, low } = peterWalls,
    at = planFrame('peterhouse')
  assert.ok(streetClear(...at(low.r + 0.5, deep + 6), 0.3))
  assert.ok(!streetClear(...at(low.r, deep + 6), 0.3))
})

test('Walkers beside the boathouses meet the drawn walls and not the mapped outlines', () => {
  const open: [string, Front, number, number][] = [
    ['ground between the sheds of Queens’', 'queens', 2.3, 8],
    ['under the balcony of Christ’s', 'christs', 4, 0.7],
    ['under the landing of its stair', 'christs', 18.2, 0.75],
    ['ground before 48 Pretoria Road', 'tower', 4, 0.7],
  ]
  for (const [name, front, u, v] of open) assert.ok(streetClear(...planFrame(front)(u, v), 0.33), name)
  const closed: [string, Front, number, number][] = [
    ['fence beside the red shed', 'queens', 4.6, 2],
    ['steps of Christ’s', 'christs', 12.7, 0.8],
    ['stack of Christ’s', 'christs', 17.9, 7.4],
    ['rear of 28 Ferry Path', 'hostel', -1, 10],
  ]
  for (const [name, front, u, v] of closed) assert.ok(!streetClear(...planFrame(front)(u, v), 0.33), name)
})
