import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import bells from '../../client/src/three/blocks/w127764623'
import court from '../../client/src/three/blocks/w127764647'
import upper from '../../client/src/three/blocks/w127764624'
import shops from '../../client/src/three/blocks/w127764653'
import giles from '../../client/src/three/blocks/w127761108'
import flats from '../../client/src/three/blocks/w1428138683'
import row from '../../client/src/three/blocks/w146204615'
import church from '../../client/src/three/blocks/w166383909'
import court4 from '../../client/src/three/blocks/w192232959'
import pair from '../../client/src/three/blocks/w192232960'
import lodge from '../../client/src/three/blocks/w235552116'
import cottage from '../../client/src/three/blocks/w378294931'
import { Kit } from '../../client/src/three/kit'
import { churchPoint, churchPlan } from '../../client/src/three/regional/castleStreetPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'
import type { Vec2 } from '../../client/src/geo'

const models = [bells, court, upper, shops, giles, flats, row, church, court4, pair, lodge, cottage]
const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('lower Castle Street stays finite and within its budget', () => {
  for (const model of models)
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
      k.ball = () => void (triangles += 80)
      k.sign = () => undefined
      assert.equal(model.mass!(k, site(model.id)), true, model.id)
      assert.equal(bad, 0, model.id)
      assert.ok(triangles < (model === church ? 60_000 : 25_000), `${model.id} has ${triangles}`)
    }
})

test('the church yard is open to the glass doors and its railings are closed', () => {
  const at = (x: number, d: number) => churchPoint(...churchPlan(x, d))
  const way: Vec2[] = [at(10.7, -2.4), at(10.9, -1), at(12, 0.5), at(12, 3.5), at(12, 7), at(12, 11)]
  way.forEach((p, i) => {
    assert.ok(streetClear(...p), 'yard ' + i)
    if (i) assert.ok(!crossesWall(way[i - 1], p), 'step ' + i)
  })
  // Walls of the hall, the porch, the link and the church front, and the railings.
  for (const p of [at(9.3, 6), at(10.3, 2), at(12, 12.2), at(14.6, 8), at(18.6, -0.5), at(4.9, 0.2), at(23, 1)])
    assert.ok(!streetClear(...p), String(p))
  assert.ok(crossesWall(at(5, -2.2), at(5, -0.5)))
  assert.ok(crossesWall(at(23, -2.2), at(23, -0.5)))
  // Gate beside the tower into the car park.
  assert.ok(streetClear(...at(26.4, -1.2)) && streetClear(...at(28, 3)))
})

test('the pavement beside St Giles Court and the paths of Bell’s Court stay clear', () => {
  const ways: Vec2[][] = [
    [
      [-258.8, -864.6],
      [-249.3, -851.7],
      [-238, -837.3],
    ],
    [
      [-300.1, -868.6],
      [-278.4, -873.5],
    ],
    [
      [-263.5, -857],
      [-278.4, -873.5],
      [-286, -885],
    ],
  ]
  for (const line of ways)
    for (let i = 1; i < line.length; i++)
      for (let t = 0; t <= 1; t += 0.05) {
        const [a, b] = [line[i - 1], line[i]],
          p: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        assert.ok(streetClear(...p), p.map((n) => n.toFixed(1)).join())
      }
})
