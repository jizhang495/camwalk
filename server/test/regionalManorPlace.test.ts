import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import m111 from '../../client/src/three/blocks/w855161111'
import m112 from '../../client/src/three/blocks/w855161112'
import m113 from '../../client/src/three/blocks/w855161113'
import m114 from '../../client/src/three/blocks/w855161114'
import m115 from '../../client/src/three/blocks/w855161115'
import m116 from '../../client/src/three/blocks/w855161116'
import m117 from '../../client/src/three/blocks/w855161117'
import m118 from '../../client/src/three/blocks/w855161118'
import m119 from '../../client/src/three/blocks/w855161119'
import m120 from '../../client/src/three/blocks/w855161120'
import m121 from '../../client/src/three/blocks/w855161121'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { bays, half } from '../../client/src/three/regional/manorPlaceStreet'
import {
  flight,
  flights,
  climb,
  guards,
  onWalk,
  ramp,
  stairs,
  walkTop,
  walkway,
} from '../../client/src/three/regional/manorDeckPlan'
import { manorGate, manorWall } from '../../client/src/three/regional/manorPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('Manor Place stays near its outlines, at the measured heights and within its cost', () => {
  const models: [BuildingDetail, number][] = [
    [m111, 3.4],
    [m112, 6.1],
    [m113, 8.6],
    [m114, 9],
    [m115, 9],
    [m116, 9],
    [m117, 9],
    [m118, 9],
    [m119, 4.6],
    [m120, 10.6],
    [m121, 10.6],
  ]
  for (const [model, high] of models)
    for (const scope of ['district', 'building'] as const) {
      const f = site(model.id),
        k = new Kit(scope)
      let top = -Infinity,
        count = 0
      let level = 0
      const at = k.at.bind(k)
      k.at = (x, y, z, yaw, paint) => {
        level += y
        at(x, y, z, yaw, paint)
        level -= y
      }
      k.tri = (a, b, c) => {
        assert.ok([a, b, c].flat().every(Number.isFinite), model.id)
        top = Math.max(top, level + a[1], level + b[1], level + c[1])
        count++
      }
      k.box = (x, y, z, w, h, d) => {
        assert.ok([x, y, z].every(Number.isFinite) && Math.min(w, h, d) > 0, model.id)
        count += 10
      }
      assert.equal(model.mass!(k, f), true)
      assert.ok(top < high + 0.4 && top > high - 1.3, `${model.id} top ${top}`)
      assert.ok(count < 25_000, `${model.id} ${count}`)
    }
})

test('The bays join from block to block and leave the gate free', () => {
  for (const [w, gate] of [
    [14.9, undefined],
    [15.8, 14.8],
    [13.1, undefined],
  ] as const) {
    const row = bays(w, 2, gate)
    assert.ok(row[0].x === 0 && Math.abs(row[row.length - 1].x - w) < 1e-9)
    assert.ok(Math.abs(row[0].z - row[row.length - 1].z) < 1e-6, 'one plane at both ends')
    row.slice(1).forEach((q, i) => assert.ok(q.x >= row[i].x - 1e-9))
    if (gate === undefined) continue
    const i = row.findIndex((q, j) => j && row[j - 1].x < gate && q.x > gate)
    assert.ok(row[i].x > gate + half && row[i - 1].x < gate - half)
    assert.ok(!row[i - 1].lights && row[i - 1].z === row[i].z)
  }
})

test('The garden wall of No. 89 is solid and the path beside the gable is open', () => {
  for (const [a, b] of [manorWall, manorGate]) {
    const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    assert.ok(!streetClear(mid[0], mid[1], 0.33))
  }
  assert.ok(streetClear(508, -377, 0.33) && streetClear(508, -381, 0.33))
})

test('The raised walk can be reached by its flights and ramp and is guarded elsewhere', () => {
  for (let u = 0; u < walkway.to - 0.5; u += 1) {
    const p = onWalk(u, 1.4)
    assert.ok(Math.abs(walkHeight(...p) - walkTop) < 0.02 && streetClear(...p, 0.33), 'walk at ' + u)
  }
  const falls = (points: Vec2[], label: string) => {
    let last = walkTop + 0.01
    for (const p of points) {
      const y = walkHeight(...p)
      assert.ok(y <= last + 0.03 && y > last - 0.3, `${label} ${p} ${y} after ${last}`)
      assert.ok(streetClear(...p, 0.33), `${label} blocked at ${p}`)
      last = y
    }
    assert.ok(last < 3.6, `${label} ends at ${last}`)
  }
  const far = walkway.inner + flight.treads * flight.run + 0.4
  for (const u of flights)
    falls(
      Array.from({ length: 14 }, (_, i) =>
        onWalk(u, walkway.inner - 0.3 + (i * (far - walkway.inner + 0.3)) / 13)
      ),
      'flight ' + u
    )
  falls(
    Array.from({ length: 40 }, (_, i) => onWalk((ramp.from + ramp.to) / 2 + 0.05, -i * 0.31)),
    'ramp'
  )
  // Each stair of the flats climbs from the walk to its door.
  for (const frame of stairs)
    for (let n = -0.3; n < 3.05; n += 0.15) {
      const p = frame(0, -n),
        y = walkHeight(...p)
      assert.ok(
        streetClear(...p, 0.33) && y > walkTop - 0.02 && y < climb.landing + 0.02,
        `stair at ${p}: ${y}`
      )
    }
  for (const [[a, b], [c, d]] of guards) assert.ok(!streetClear(...onWalk((a + c) / 2, (b + d) / 2), 0.2))
})
