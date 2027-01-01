import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight, withinCity } from '@camwalk/shared'
import { city } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { regionalDeck, regionalDeckHeight } from '../../client/src/three/regional/bridgeDecks'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { camLevel } from '../../client/src/three/regional/upperCam'
import { regionalCrossing, streetClear } from '../../client/src/three/streetPlan'
import { camWater, inCam } from '../../client/src/three/terrainMesh'
import { walkHeight } from '../../client/src/three/walkHeight'
import { waterBoundary } from '../../client/src/three/waterBoundary'

const way = (id: string) => region.roads.find((f) => f.id === id)!
const water = (id: string) => region.water.find((f) => f.id === id)!

test('Grantchester channels join their pools without a bank across the mouth', () => {
  for (const [pool, ...channels] of [
    ['w100538566', 'w875453633', 'w519411703', 'w384209892'],
    ['w1255256564', 'w1255256567'],
    ['w5235326', 'w236045185', 'w236045186'],
    ['w165198943', 'w236045185', 'w236045186'],
    ['w27430552', 'w235466987', 'w100625217'],
    ['w235592642', 'w235466987', 'w100625217'],
  ]) {
    const bank = water(pool)
    for (const id of channels) {
      const arm = water(id)
      const lines = [...waterBoundary([bank, arm])]
      const ends = arm.points.filter(([x, z]) => bank.points.some(([a, b]) => a === x && b === z))
      assert.ok(ends.length >= 2, id)
      assert.equal(lines.length, bank.points.length + arm.points.length - 2 * (ends.length - 1), id)
      assert.equal(camWater(arm), camWater(bank), id)
    }
  }
})

test("Byron's Pool drops at the spillway and leaves the south footpath open", () => {
  assert.ok(inCam(-1321.3, 3645))
  assert.ok(!streetClear(-1321.3, 3645))
  assert.ok(!streetClear(-1320, 3635))
  assert.ok(streetClear(-1322, 3654.4))
  const up = camLevel(3645, -1328)
  const down = camLevel(3645, -1316)
  assert.ok(Math.abs(up - down - 1.03) < 0.05)
  for (const [x, z] of water('w27430552').points) {
    assert.equal(camLevel(z, x), up)
    assert.ok(terrainHeight(x, z) > up + 0.07)
  }
})

test('The meadows water clears the banks and retains the downstream datum', () => {
  const downstream = city.water.find((f) => f.id === 'w169783540')!
  for (const [, z] of downstream.points) assert.equal(camLevel(z), 0)
  for (const id of ['w100538566', 'w875453633', 'w519411703', 'w384209892']) {
    const f = water(id)
    assert.ok(camWater(f), id)
    for (const [x, z] of f.points) assert.ok(terrainHeight(x, z) > camLevel(z) + 0.1, id)
  }
  assert.ok(Math.abs(camLevel(1730) - 1.48) < 0.05)
})

test('No dry strip separates the centimetre survey from the upper Cam', () => {
  const up = water('w100538566')
  const down = city.water.find((f) => f.id === 'w169783540')!
  const seam = down.points.filter(([x, z]) => x < -590 && z > 1310)
  assert.equal(seam.length, 3)
  for (const [x, z] of seam) assert.ok(up.points.some(([a, b]) => a === x && b === z))
  for (const x of [-596.1, -595.88, -595.6]) assert.ok(inCam(x, 1318.79))
})

test('FP11 and both paved sides of Brasley Bridge stay walkable above the Cam', () => {
  for (const id of ['w103994052', 'w4079962']) {
    const f = way(id)
    const { point, half } = roadSection(f, 0)
    const span = regionalDeck(f, 0)!
    assert.ok(span.every(({ rails }) => rails === 3))
    const walk = half + footWidth(f) / 2
    for (const offset of id === 'w103994052' ? [0] : [-walk, walk]) {
      let wet = false
      for (let i = 1; i < 20; i++) {
        const [x, , z] = point(i / 20, offset, 0)
        wet ||= inCam(x, z)
        assert.ok(regionalCrossing(x, z, 0.22), id)
        const y = regionalDeckHeight(x, z)
        assert.ok(y !== undefined && y > camLevel(z) + 0.25, id)
        assert.equal(walkHeight(x, z), y)
        // The district line follows the river through Brasley Bridge.
        if (withinCity(x, z, 0.33)) assert.ok(streetClear(x, z, 0.33, false, y), id)
      }
      assert.ok(wet, id)
    }
  }
})

test('Mill Way has one continuous waterside pavement and a closed opposite edge', () => {
  const f = way('w4159691')
  for (let i = 0; i < f.points.length - 1; i++) {
    const { point, half } = roadSection(f, i)
    const offset = half + footWidth(f) / 2
    const [x, , z] = point(0.5, offset, 0)
    const [u, , v] = point(0.5, -offset, 0)
    assert.ok(regionalCrossing(x, z, 0.22))
    assert.ok(!regionalCrossing(u, v, 0.22))
    assert.ok(regionalDeckHeight(x, z) !== undefined)
    assert.equal(regionalDeckHeight(u, v), undefined)
  }
})

test('Mill Way returns to grade before the turn onto the pond footpath', () => {
  const { point, d } = roadSection(way('w24992680'), 0)
  for (const along of [3.6, 4.9, 6.2]) {
    const [x, , z] = point(along / d, 0, 0)
    assert.equal(regionalDeckHeight(x, z), undefined)
    assert.ok(streetClear(x, z, 0.33))
    assert.ok(Math.abs(walkHeight(x, z) - terrainHeight(x, z)) < 0.1)
  }
})
