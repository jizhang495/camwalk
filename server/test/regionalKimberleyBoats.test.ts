import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import city from '../../client/src/three/blocks/w13988679'
import association from '../../client/src/three/blocks/w14019593'
import ninetyNine from '../../client/src/three/blocks/w14019614'
import banhams from '../../client/src/three/blocks/w166374893'
import last from '../../client/src/three/blocks/w166374894'
import middle from '../../client/src/three/blocks/w166374911'
import fitzwilliam from '../../client/src/three/blocks/w289755907'
import {
  banhamsHedges,
  kimberleyBoatSolids,
  standFrame,
} from '../../client/src/three/regional/kimberleyBoatsPlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const models = [city, ninetyNine, association, fitzwilliam, banhams, middle, last]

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
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    count += 4 * n
  }
  k.ball = () => (count += 80)
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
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

test('Every boathouse at Kimberley Road stands on the ground and keeps to its triangle budget', (t) => {
  for (const m of models) {
    const site = region.buildings.find((b) => b.id === m.id)!
    const { count, top, foot } = record((k) => assert.equal(m.mass!(k, site), true))
    t.diagnostic(`${m.name}: ${count} triangles, ${foot.toFixed(1)} to ${top.toFixed(1)} m`)
    assert.ok(count > 1500 && count < 25000, `${m.name}: ${count} triangles`)
    assert.ok(top > 4 && top < 14, `${m.name}: ${top.toFixed(1)} m high`)
    assert.ok(foot < 0 && foot > -3, `${m.name}: ${foot.toFixed(1)} m deep`)
  }
})

test('Bay rooms and hedges below Banhams Close leave the river path open', () => {
  const near = region.roads.filter((r) => r.points.some(([x, z]) => x > 770 && x < 880 && z > -920 && z < -800))
  assert.ok(near.some((r) => r.id === 'w668339455'))
  for (const solid of kimberleyBoatSolids)
    for (const [i, a] of solid.points.entries()) {
      const b = solid.points[(i + 1) % solid.points.length]
      for (let t = 0; t < 1; t += 0.25) {
        const [x, z]: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        for (const road of near)
          for (let j = 1; j < road.points.length; j++) {
            const gap = Math.sqrt(nearest(x, z, road.points[j - 1], road.points[j]))
            assert.ok(gap > 1.2, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
          }
      }
    }
})

test('The hedge below Banhams Close stops a walker, and the hard stays open', () => {
  const at = standFrame('banhams'),
    [{ l, r }] = banhamsHedges
  assert.ok(!streetClear(...at((l[0] + r[0]) / 2, (l[1] + r[1]) / 2), 0.3))
  assert.ok(streetClear(...at(5, -4.6), 0.3))
  for (const [id, u, v] of [
    ['city', 7, -4],
    ['ninetyNine', 6, -5],
    ['association', 5, -6],
    ['fitzwilliam', 7, -5],
  ] as const)
    assert.ok(streetClear(...standFrame(id)(u, v), 0.3), id)
})
