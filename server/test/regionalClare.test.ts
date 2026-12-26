import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import castlebrae from '../../client/src/three/blocks/w137995633'
import castleEnd from '../../client/src/three/blocks/w23783968'
import saints from '../../client/src/three/blocks/w137995630'
import braeside from '../../client/src/three/blocks/w137995642'
import ethelreda from '../../client/src/three/blocks/w137995635'
import lodge from '../../client/src/three/blocks/w137995644'
import rooms from '../../client/src/three/blocks/w139269854'
import shed from '../../client/src/three/blocks/w139269852'
import castleHouse from '../../client/src/three/blocks/w127761112'
import fourHouses from '../../client/src/three/blocks/w127761110'
import ten from '../../client/src/three/blocks/w127761119'
import twelve from '../../client/src/three/blocks/w139269919'
import hillside from '../../client/src/three/blocks/w137995628'
import { Kit } from '../../client/src/three/kit'
import { tower, towerFront } from '../../client/src/three/regional/castlebraePlan'
import { frameAt } from '../../client/src/three/regional/solidSpans'
import { yawOf } from '../../client/src/three/roadPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const models = [
  castlebrae,
  castleEnd,
  saints,
  braeside,
  ethelreda,
  lodge,
  rooms,
  shed,
  castleHouse,
  fourHouses,
  ten,
  twelve,
  hillside,
]

test('the houses of Castle Court stay finite and within their budget', () => {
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
      assert.ok(triangles > 100 && triangles < 60_000, `${model.id} ${scope} has ${triangles} triangles`)
    }
  }
})

test('people walk through the tower of Castlebrae and not through its piers', () => {
  const at = frameAt(towerFront[0], yawOf(...towerFront))
  const way: Vec2[] = [at(tower.w / 2, 2), at(tower.w / 2, 0), at(tower.w / 2, -tower.deep + 0.8)]
  for (const p of way) assert.ok(streetClear(...p, 0.33), p.join())
  const side: Vec2[] = [
    at(-1, -tower.deep / 2),
    at(tower.w / 2, -tower.deep / 2),
    at(tower.w + 1, -tower.deep / 2),
  ]
  for (const p of side) assert.ok(streetClear(...p, 0.33), p.join())
  for (const line of [way, side])
    for (let i = 1; i < line.length; i++) assert.ok(!crossesWall(line[i - 1], line[i]), String(i))
  for (const x of [0.4, tower.w - 0.4]) assert.ok(!streetClear(...at(x, -0.25), 0.33), String(x))
})
