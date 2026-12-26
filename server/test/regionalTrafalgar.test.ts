import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import spring from '../../client/src/three/blocks/w110256313'
import cycles from '../../client/src/three/blocks/w110256316'
import shops from '../../client/src/three/blocks/w879332859'
import flats from '../../client/src/three/blocks/w879332857'
import wing from '../../client/src/three/blocks/w879332856'
import salon from '../../client/src/three/blocks/w166374902'
import nelson from '../../client/src/three/blocks/w166374878'
import cottage from '../../client/src/three/blocks/w166374926'
import springfield from '../../client/src/three/blocks/w179632963'
import { Kit } from '../../client/src/three/kit'
import {
  cottageScreen,
  courtBench,
  onMap,
  springfieldBays,
  trafalgarSolids,
} from '../../client/src/three/regional/trafalgarPlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const models: [BuildingDetail, budget: number][] = [
  [spring, 25000],
  [cycles, 25000],
  [shops, 25000],
  [flats, 20000],
  [wing, 20000],
  [salon, 20000],
  // The old shops, a wing and two blocks of flats under one number on the map.
  [nelson, 40000],
  [cottage, 8000],
  [springfield, 25000],
]

/** Triangles of a model in the real kit, which also refuses points that are not numbers. */
function cost(model: BuildingDetail) {
  const k = new Kit('district')
  let count = 0
  const signs: number[] = []
  const { box, cyl, ball, rod, tri } = k
  k.box = (...p) => {
    assert.ok(
      p.slice(0, 6).every(Number.isFinite as (n: unknown) => boolean) && Math.min(p[3], p[4], p[5]) > 0,
      String(p)
    )
    count += 12
    box.apply(k, p)
  }
  k.cyl = (...p) => {
    count += 4 * (p[7] ?? 8)
    cyl.apply(k, p)
  }
  k.ball = (...p) => {
    count += 80
    ball.apply(k, p)
  }
  k.rod = (...p) => {
    count += 2 * (p[8] ?? 8)
    rod.apply(k, p)
  }
  k.tri = (...p) => {
    assert.ok([...p[0], ...p[1], ...p[2]].every(Number.isFinite), String(p))
    count++
    tri.apply(k, p)
  }
  // Canvases exist only in a browser.
  k.sign = () => void signs.push(1)
  assert.equal(model.mass!(k, region.buildings.find((b) => b.id === model.id)!), true)
  return { count, signs: signs.length }
}

test('The buildings round Trafalgar Road keep to their budgets', () => {
  for (const [m, budget] of models) {
    const { count, signs } = cost(m)
    if (process.env.SHOW) console.log(m.id, m.name, count, signs)
    assert.ok(count < budget && signs < 8, `${m.name}: ${count} triangles, ${signs} signs`)
  }
})

test('Walls and railings leave the mapped ways and the door of the pub open', () => {
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 590 && x < 750 && z > -1230 && z < -1120)
  )
  assert.ok(near.length > 5)
  for (const solid of trafalgarSolids)
    for (const [x, z] of solid.points)
      for (const road of near)
        for (let i = 1; i < road.points.length; i++) {
          const gap = Math.sqrt(nearest(x, z, road.points[i - 1], road.points[i]))
          assert.ok(gap > 1.2, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
        }
  const open: Vec2[] = [
    [4.1, -5],
    [4.1, -3.6],
    [4.1, -2],
  ]
  for (const [u, v] of open) assert.ok(streetClear(...onMap('spring')(u, v), 0.3), `${u}, ${v}`)
  assert.ok(!streetClear(...onMap('spring')(6.2, -3.62), 0.3))
})

test('The bays of Springfield Court, the bench and the boarded screen stop a walker', () => {
  const { u, v, long } = cottageScreen
  for (const at of [
    ...springfieldBays.at.map((x) => onMap('springfield')(x, -springfieldBays.out / 2)),
    onMap('court')(courtBench.u, courtBench.v),
    onMap('cottage')(u + long / 2, v),
  ])
    assert.ok(!streetClear(...at, 0.25), String(at))
})
