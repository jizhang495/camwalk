import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { foundationLevel } from '../../client/src/three/foundations'
import { maltaHouse } from '../../client/src/three/regional/philipsMaltaCorner'
import { chineseShop, gaultShop, whiteShop } from '../../client/src/three/regional/philipsCyprusShops'
import { beechwoodHouse, cyprusFlats, oldBakery, sixCyprus } from '../../client/src/three/regional/philipsYards'
import {
  at,
  beech,
  beechwood,
  cyprusEast,
  cyprusWest,
  malta,
  maltaCorner,
  wings300,
  yard298,
} from '../../client/src/three/regional/philipsMillPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import type { Feature, Vec2 } from '../../client/src/geo'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models: Record<string, (k: Kit, b: Feature) => boolean> = {
  w134111540: maltaHouse,
  w134111541: chineseShop,
  w134111533: whiteShop,
  w134111543: gaultShop,
  w653215702: beechwoodHouse,
  w132704378: cyprusFlats,
  w132704382: sixCyprus,
  w134022917: oldBakery,
}

test('the Mill Road corners at Malta Road and Cyprus Road draw finite shapes within their budget', () => {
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
    assert.ok(n > 60 && n < 12000, `${id}: ${n} triangles`)
  }
})

test('people walk round what stands before the corner houses and into their open yards', () => {
  const open = (p: Vec2, r = 0.33) => streetClear(...p, r)
  const corner = (u: number, d: number) => at(maltaCorner, [u, d])
  // The pavement before the shop, the window and the store, and the way to the two doors.
  for (const [u, d] of [
    [0.4, -1.1],
    [3, -1.4],
    [7, -1.4],
    [12.8, -2.2],
    [9.78, -0.6],
  ])
    assert.ok(open(corner(u, d)), `Malta corner ${u}, ${d}`)
  const { store, wall, pier } = malta
  for (const [u, d] of [
    [3, -0.5],
    [6.5, -0.3],
    [(store.from + store.to) / 2, -1.2],
    [7, wall.face + 0.1],
    [(pier.from + pier.to) / 2, wall.face + 0.1],
    [5, 11],
    [9, 13],
    [1.93, 9],
  ])
    assert.ok(!open(corner(u, d)), `Malta corner ${u}, ${d}`)
  // The yard of 298, the wings of 300 and the yard of Beechwood House.
  assert.ok(open(at(cyprusWest, [2.5, (yard298.from + yard298.to) / 2])))
  assert.ok(!open(at(cyprusWest, [2.5, yard298.from - 0.6])))
  assert.ok(!open(at(cyprusEast, [3, wings300.back - 0.5])))
  assert.ok(open(at(cyprusEast, [6.9, wings300.back + 0.6])))
  assert.ok(open(at(cyprusEast, [4.55, 0.5])))
  assert.ok(open(at(beechwood, [beech.south + 0.6, 2])))
  assert.ok(!open(at(beechwood, [(beech.store[0] + beech.store[2]) / 2, 6])))
})
