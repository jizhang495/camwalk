import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { cornerHouse, gaultShops, gaultStore } from '../../client/src/three/regional/romseyCornerShops'
import { oldVicarage, slateShop } from '../../client/src/three/regional/romseyShops'
import {
  cornerShop,
  gaultRange,
  hedgeLine,
  infill,
  landing,
  place,
  slateRange,
  vicarage,
} from '../../client/src/three/regional/romseyShopsPlan'
import { foundationLevel } from '../../client/src/three/foundations'
import { streetClear } from '../../client/src/three/streetPlan'
import type { Feature, Vec2 } from '../../client/src/geo'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models: Record<string, (k: Kit, b: Feature) => boolean> = {
  w133144748: slateShop,
  w133144749: slateShop,
  w133144745: slateShop,
  w133144752: slateShop,
  w133144753: slateShop,
  w133144751: slateShop,
  w129695484: oldVicarage,
  w129695128: gaultShops,
  w1191463797: gaultStore,
  w129692491: cornerHouse,
}

test('the Mill Road shops from 226 to 270 draw finite shapes within their budget', () => {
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
    assert.ok(n > 60 && n < 25000, `${id}: ${n} triangles`)
  }
})

test('people walk past the shops, round what stands before them and under the cut corner', () => {
  const open = (p: Vec2, r = 0.33) => streetClear(...p, r)
  // Pavement before each front, and the corner cut off below the cornice of 270.
  for (const u of [2, 12, 17, 22, 27]) assert.ok(open(place(slateRange, [u, -0.6])), `slate ${u}`)
  for (const u of [3, 8, 13, 18, 23, 28]) assert.ok(open(place(gaultRange, [u, -0.6])), `gault ${u}`)
  assert.ok(open(place(cornerShop, [6.2, 0.15]), 0.1))
  assert.ok(!open(place(cornerShop, [5.2, 0.5])))
  // The rail of the landing, the infill beside the vicarage and the hedge stop them.
  assert.ok(!open(place(slateRange, [33, 0.06 - landing.out])))
  assert.ok(!open(place(vicarage, [infill.gate, infill.front + 0.2])))
  assert.ok(!open(place(vicarage, [hedgeLine.line[1][0], 4])))
  assert.ok(open(place(vicarage, [3, -0.6])))
})
