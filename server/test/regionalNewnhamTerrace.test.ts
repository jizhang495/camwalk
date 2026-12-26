import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import terrace from '../../client/src/three/blocks/w138164882'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import {
  beds,
  doors,
  flight,
  frontLong,
  onRiver,
  rear,
  spot,
  terraceLevel,
  threshold,
  wallOut,
} from '../../client/src/three/regional/newnhamTerracePlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = region.buildings.find((f) => f.id === terrace.id)!

test('Newnham Terrace is finite and inside the budget of a landmark', () => {
  for (const scope of ['building', 'district'] as const) {
    const k = new Kit(scope)
    let triangles = 0
    const finite = (n: number[]) => assert.ok(n.every(Number.isFinite), n.join(' '))
    const { tri, box, cyl, rod } = k
    k.tri = (...a) => {
      triangles++
      finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
      tri.apply(k, a)
    }
    k.box = (...a) => {
      triangles += 12
      finite(a.slice(0, 6) as number[])
      assert.ok(Math.min(a[3], a[4], a[5]) > 0, 'a box without size: ' + a.join(' '))
      box.apply(k, a)
    }
    k.cyl = (...a) => {
      triangles += 4 * (a[7] ?? 12)
      finite(a.slice(0, 6) as number[])
      cyl.apply(k, a)
    }
    k.rod = (...a) => {
      triangles += 4 * (a[8] ?? 8)
      finite(a.slice(0, 7) as number[])
      rod.apply(k, a)
    }
    assert.equal(terrace.mass!(k, site), true)
    assert.ok(triangles > 10_000 && triangles < 60_000, scope + ': ' + triangles)
  }
})

test('Its plan follows the mapped outline and foundation', () => {
  assert.equal(terraceLevel, foundationLevel(site))
  assert.deepEqual(site.points.slice(2, 15), rear)
  assert.deepEqual(spot(0), site.points[15])
  const [x, z] = spot(frontLong)
  assert.ok(Math.hypot(x - site.points[1][0], z - site.points[1][1]) < 0.001)
})

test('All eight front doors are reached by their steps, between closed gardens', () => {
  const end = flight.landing + flight.run
  doors.forEach(([, s], i) => {
    const top = walkHeight(...spot(s, flight.landing / 2 + 0.1))
    assert.ok(Math.abs(top - terraceLevel - threshold) < 0.01, `door ${i + 1}: ${top}`)
    let before = top
    for (let out = flight.landing; out < wallOut(s) + 1; out += 0.2) {
      const p = spot(s, out),
        y = walkHeight(...p)
      assert.ok(streetClear(...p, 0.33), `path ${i + 1} at ${out.toFixed(1)}`)
      assert.ok(y < before + 0.15 && before - y < 0.2, `step ${i + 1} at ${out.toFixed(1)}: ${before} ${y}`)
      before = y
    }
    assert.ok(before - top < -1.4, 'the flight ends on the ground at ' + end)
  })
  for (const [l, r] of beds)
    for (let s = l + 0.2; s < r; s += 0.9)
      for (const out of [1, 2.5, wallOut(s)])
        assert.ok(!streetClear(...spot(s, out), 0.33), `bed at ${s}, ${out}`)
  // Porch and bay of no. 7 stand outside the outline on the river side.
  for (const [t, out] of [[5.5, 1], [2, 0.5]]) assert.ok(!streetClear(...onRiver(t, out), 0.33)) // prettier-ignore
  for (const t of [1, 3.7, 5.5]) assert.ok(streetClear(...onRiver(t, 2), 0.33))
  // The pavement before the garden walls stays open.
  for (let s = 0; s < 63; s += 1)
    assert.ok(streetClear(...spot(s, wallOut(s) + 0.75), 0.35), 'pavement at ' + s)
  assert.ok(streetClear(terrace.view[0], terrace.view[1], 0.35))
})
