import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { foundationLevel } from '../../client/src/three/foundations'
import { sedleyCourt } from '../../client/src/three/regional/philipsSedley'
import {
  alfredCourt,
  belgraveBungalow,
  carvingWorkshop,
  familyCentre,
  kellyCourt,
  scoutHut,
} from '../../client/src/three/regional/philipsHalls'
import {
  at,
  beds,
  gardenFence,
  lobby,
  sedley,
  shelters,
  store,
} from '../../client/src/three/regional/philipsSedleyPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import type { Feature, Vec2 } from '../../client/src/geo'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models: Record<string, (k: Kit, b: Feature) => boolean> = {
  r19646463: sedleyCourt,
  w227171858: familyCentre,
  w132705108: scoutHut,
  w134019863: alfredCourt,
  w134020938: kellyCourt,
  w134020937: carvingWorkshop,
  w177359532: belgraveBungalow,
}

test('Sedley Court and the single buildings near it draw finite shapes within their budget', () => {
  for (const [id, paint] of Object.entries(models)) {
    const k = new Kit('district')
    let n = 0
    const finite = (...p: number[]) => assert.ok(p.every(Number.isFinite), id)
    k.at = (x, y, z, yaw, inner) => (finite(x, y, z, yaw), inner())
    k.place = (_level, inner) => inner()
    k.ground = () => foundationLevel(site(id))
    k.box = (x, y, z, w, h, d, finish) => {
      finite(x, y, z)
      assert.ok(Math.min(w, h, d) > 0, `${id}: ${finish} ${[x, y, z, w, h, d]}`)
      n += 12
    }
    k.cyl = (_x, _y, _z, _a, _b, _h, _tint, sides = 8) => (n += 4 * sides)
    k.rod = (...p) => (finite(...p.slice(0, 7).map(Number)), (n += 4 * (p[8] ?? 8)))
    k.tri = (...p) => (finite(...p.slice(0, 3).flat().map(Number)), n++)
    k.sign = () => (n += 2)
    assert.equal(paint(k, site(id)), true, id)
    if (process.env.COUNT) console.log(id, n)
    assert.ok(n > 60 && n < (id === 'r19646463' ? 48000 : 12000), `${id}: ${n} triangles`)
  }
})

test('people cross the forecourt of Sedley Court to both doors, round its beds, shelters and fence', () => {
  const open = (p: Vec2, r = 0.33) => streetClear(...p, r)
  const court = (u: number, d: number) => at(sedley, [u, d])
  // From the drive between the shelters, along the brick range and to the doors at its ends.
  for (const [u, d] of [
    [15.2, -22],
    [15.2, -12.6],
    [15.2, -4],
    [10, -3.6],
    [7.7, -0.6],
    [22, -3.6],
    [23.1, -0.6],
  ])
    assert.ok(open(court(u, d)), `forecourt ${u}, ${d}`)
  assert.ok(!open(court((lobby.box[0] + lobby.box[1]) / 2, -lobby.out + 0.2)))
  assert.ok(!open(court((store.from + store.to) / 2, (store.front + store.back) / 2)))
  for (const { u, d } of beds) assert.ok(!open(court((u[0] + u[1]) / 2, (d[0] + d[1]) / 2)))
  for (const { place } of shelters.slice(0, 2)) assert.ok(!open(place))
  for (let i = 1; i < gardenFence.length; i++) {
    const [a, b] = [gardenFence[i - 1], gardenFence[i]]
    assert.ok(!open([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), 'fence ' + i)
  }
})
