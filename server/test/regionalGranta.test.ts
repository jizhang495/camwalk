import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import passage from '../../client/src/three/blocks/w143469257'
import pub from '../../client/src/three/blocks/w143469264'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import {
  flight,
  floorAt,
  jamb,
  northWest,
  onFront,
  onRoad,
  passageLevel,
  passageRing,
  piers,
  porch,
  pubLevel,
  pubRing,
  rearJamb,
  rearMeet,
  sheds,
  yardWall,
} from '../../client/src/three/regional/grantaPlan'
import yard from '../../client/src/three/regional/places/grantaYard'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

function measured(k: Kit) {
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
  return () => triangles
}

test('The Granta, its passage house and its yard are finite and within their budgets', () => {
  for (const scope of ['building', 'district'] as const)
    for (const [model, most] of [
      [pub, 40_000],
      [passage, 9_000],
    ] as const) {
      const k = new Kit(scope),
        count = measured(k)
      assert.equal(model.mass!(k, site(model.id)), true)
      assert.ok(count() > 2_000 && count() < most, `${model.name} ${scope}: ${count()}`)
    }
  const k = new Kit(),
    count = measured(k)
  for (const _ of yard.paint!(k) as Iterable<void>) continue
  assert.ok(count() < 25_000, 'yard: ' + count())
})

test('The plan follows the mapped outlines and foundations', () => {
  assert.deepEqual(site(pub.id).points, pubRing)
  assert.deepEqual(site(passage.id).points, passageRing)
  assert.equal(pubLevel, foundationLevel(site(pub.id)))
  assert.equal(passageLevel, foundationLevel(site(passage.id)))
})

const between = (a: number[], b: number[], t: number): [number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
]
test('People can walk through the carriage way, the gate and up to the porch', () => {
  const [from, to] = [between(jamb, northWest, 0.5), between(rearJamb, rearMeet, 0.5)]
  for (let t = -0.4; t <= 1.3; t += 0.1) {
    const p = between(from, to, t)
    assert.ok(streetClear(...p, 0.6), 'carriage way at ' + p)
  }
  const gate = between(piers[0], piers[1], 0.5),
    foot = onFront(porch.u, flight.landing + flight.run + 0.6)
  for (let t = -0.6; t <= 1; t += 0.1) {
    const p = between(gate, foot, t)
    assert.ok(streetClear(...p, 0.33), 'gate at ' + p)
  }
  const top = walkHeight(...onFront(porch.u, flight.landing / 2))
  assert.ok(Math.abs(top - pubLevel - floorAt) < 0.01, 'porch ' + top)
  let before = top
  for (let v = flight.landing; v < flight.landing + flight.run + 0.5; v += 0.2) {
    const p = onFront(porch.u, v),
      y = walkHeight(...p)
    assert.ok(streetClear(...p, 0.33), 'step at ' + v)
    assert.ok(y <= before + 0.01 && before - y < 0.2, `step at ${v}: ${before} ${y}`)
    before = y
  }
})

test('Wall, piers and sheds are solid where they are drawn', () => {
  for (const p of [...piers, between(yardWall[0], yardWall[1], 0.4), ...sheds.map((s) => s.at)])
    assert.ok(!streetClear(...p, 0.33), 'open at ' + p)
  // The pavement in front of them stays free.
  for (let t = 2; t < 20; t += 1) assert.ok(streetClear(...onRoad(t, 5.6), 0.45), 'pavement at ' + t)
})
