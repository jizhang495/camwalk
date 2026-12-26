import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import street from '../../client/src/three/blocks/w137975129'
import clock from '../../client/src/three/blocks/w137975133'
import range from '../../client/src/three/blocks/w137975132'
import gallery from '../../client/src/three/blocks/w136605790'
import edwards from '../../client/src/three/blocks/w175419991'
import wentworth from '../../client/src/three/blocks/w136604661'
import five from '../../client/src/three/blocks/w136605807'
import seven from '../../client/src/three/blocks/w137878671'
import nine from '../../client/src/three/blocks/w136605789'
import eleven from '../../client/src/three/blocks/w136605809'
import { Kit } from '../../client/src/three/kit'
import {
  court,
  gallerySide,
  kingsley,
  kingsleyBay,
  kingsleySteps,
  magdaleneCrippsFloors,
  terraceTop,
  tiers,
} from '../../client/src/three/regional/magdaleneCrippsPlan'
import { placeGuards } from '../../client/src/three/regional/places'
import grounds from '../../client/src/three/regional/places/plans/magdaleneCripps'
import { frameAt } from '../../client/src/three/regional/solidSpans'
import { yawOf } from '../../client/src/three/roadPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const models = [street, clock, range, gallery, edwards, wentworth, five, seven, nine, eleven]

test('Cripps Court and the houses beside it stay finite and within their budget', () => {
  for (const model of models) {
    const site = region.buildings.find((b) => b.id === model.id)!
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0,
        bad = 0
      const ok = (...n: number[]) => n.every(Number.isFinite) || bad++
      k.tri = (a, b, c) => (triangles++, void ok(...a, ...b, ...c))
      k.box = (x, y, z, w, h, d) => {
        triangles += 12
        ok(x, y, z, w, h, d)
        if (!(w > 0 && h > 0 && d > 0)) bad++
      }
      k.cyl = (x, y, z, a, b, h, _t, sides = 12) => ((triangles += sides * 4), void ok(x, y, z, a, b, h))
      k.rod = (a, b, c, d, e, f, r, _t, sides = 8) => ((triangles += sides * 4), void ok(a, b, c, d, e, f, r))
      assert.equal(model.mass(k, site), true, model.id)
      assert.equal(bad, 0, `${model.id} ${scope}`)
      assert.ok(triangles > 300 && triangles < 60_000, `${model.id} ${scope} has ${triangles} triangles`)
    }
  }
})

test('people climb from the lawn over the tiers to the terrace and along the gallery', () => {
  const walk: Vec2[] = []
  for (let u = 18; u >= 10; u -= 0.25) walk.push(gallerySide(u, 9.6))
  let last = walkHeight(...walk[0])
  assert.ok(last < terraceTop - 1)
  for (const p of walk) {
    const y = walkHeight(...p)
    assert.ok(Math.abs(y - last) < 0.29, `${p} steps ${y - last}`)
    assert.ok(streetClear(...p, 0.33), p.join())
    last = y
  }
  assert.ok(Math.abs(last - terraceTop) < 0.02)
  for (const p of [court(20, 0.6), court(30, 3), gallerySide(6, 0.7), gallerySide(20, 0.6)])
    assert.ok(Math.abs(walkHeight(...p) - terraceTop) < 0.02, p.join())
  // The wall at the far end of the tiers and the corner bed stay shut.
  for (const p of [gallerySide(tiers.end + 0.14, 3), gallerySide(14, 16.5)]) assert.ok(!streetClear(...p, 0.33), p.join()) // prettier-ignore
})

test('the flight of Kingsley House leads up to its door, between closed bays', () => {
  const at = frameAt(kingsley[0], yawOf(...kingsley)),
    { at: x, out } = kingsleySteps
  assert.ok(walkHeight(...at(x, 0.4)) - walkHeight(...at(x, out + 0.3)) > 1.8)
  for (const bay of kingsleyBay.at) assert.ok(!streetClear(...at(bay, 0.4), 0.33))
  assert.equal(new Set(magdaleneCrippsFloors.map(({ way }) => way)).size, 7)
})

test('walls, gates and planting of the college leave every mapped path open', () => {
  const own = placeGuards.filter(({ id }) => id.startsWith('magdaleneCripps-'))
  assert.ok(own.length > 60)
  const [left, back, right, front] = grounds.bounds
  const blocked: string[] = []
  for (const way of region.roads)
    for (let i = 1; i < way.points.length; i++) {
      const [a, b] = [way.points[i - 1], way.points[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        if (p[0] < left || p[0] > right || p[1] < back || p[1] > front) continue
        for (const { id, points } of own)
          if (gap(p, points) < 0.4) blocked.push(`${way.id} ${p.map(Math.round)} ${id}`)
      }
    }
  assert.deepEqual([...new Set(blocked)], [])
})
/** Metres from a point to an outline, or zero inside it. */
function gap([x, z]: Vec2, ring: Vec2[]) {
  let inside = false,
    near = Infinity
  ring.forEach(([ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length]
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside
    const t = Math.max(
      0,
      Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2))
    )
    near = Math.min(near, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)))
  })
  return inside ? 0 : near
}
