import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import low from '../../client/src/three/blocks/w1037936456'
import three from '../../client/src/three/blocks/w1037936457'
import glass from '../../client/src/three/blocks/w1037936458'
import dormers from '../../client/src/three/blocks/w1037936461'
import corner from '../../client/src/three/blocks/w1037936462'
import house from '../../client/src/three/blocks/w1037936463'
import piers from '../../client/src/three/blocks/w1037950893'
import narrow from '../../client/src/three/blocks/w1037950894'
import peking from '../../client/src/three/blocks/w1037950895'
import ribbon from '../../client/src/three/blocks/w1037950896'
import old from '../../client/src/three/blocks/w1037950897'
import fifty from '../../client/src/three/blocks/w1037950898'
import panels from '../../client/src/three/blocks/w171152265'
import rear from '../../client/src/three/blocks/w172019943'
import vacuum from '../../client/src/three/blocks/w172019945'
import { Kit } from '../../client/src/three/kit'
import { burleighRings, cornerShop } from '../../client/src/three/regional/burleighPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!
const models = [low, three, ribbon, narrow, panels, peking, glass, piers, old, house, vacuum, fifty, dormers, corner, rear]

/** Paint a model with every part checked. Returns the triangles and the highest point. */
function paint(model: (typeof models)[number], scope: 'building' | 'district') {
  const k = new Kit(scope)
  let triangles = 0,
    top = 0
  const finite = (n: number[]) => {
    if (!n.every(Number.isFinite)) assert.fail(model.id + ': ' + n.join(' '))
  }
  const { tri, box, cyl } = k
  k.tri = (...a) => {
    triangles++
    finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
    top = Math.max(top, a[0][1], a[1][1], a[2][1])
    tri.apply(k, a)
  }
  k.box = (...a) => {
    triangles += 12
    finite(a.slice(0, 6) as number[])
    if (Math.min(a[3], a[4], a[5]) <= 0) assert.fail(model.id + ' has a box without size: ' + a.join(' '))
    box.apply(k, a)
  }
  k.cyl = (...a) => {
    triangles += 4 * (a[7] ?? 12)
    finite(a.slice(0, 6) as number[])
    cyl.apply(k, a)
  }
  assert.equal(model.mass!(k, site(model.id)), true, model.id)
  return { triangles, top }
}

test('The shops of Burleigh Street are finite and inside their budgets', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const { triangles } = paint(model, scope)
      assert.ok(triangles > 300 && triangles < 25_000, `${model.id} ${scope}: ${triangles}`)
    }
})

test('Walls and roofs reach the heights of the survey', () => {
  // Metres above the foundation, without the stacks and plant on the roofs.
  for (const [model, height] of [
    [three, 9.1],
    [ribbon, 7.5],
    [panels, 6.8],
    [piers, 9.3],
    [house, 12.4],
    [dormers, 8.4],
    [corner, 8.7],
  ] as const)
    assert.ok(Math.abs(paint(model, 'building').top - height) < 0.3, model.id + ' ' + paint(model, 'building').top)
})

test('A walker reaches the corner door of 46–47 and stops at its glass', () => {
  const p = site(cornerShop).points,
    [[id, ring]] = burleighRings((id) => site(id).points)
  assert.equal(id, cornerShop)
  assert.equal(ring.length, 5)
  const [a, b] = [ring[1], ring[2]],
    mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    l = Math.hypot(p[1][0] - mid[0], p[1][1] - mid[1]),
    at = (d: number): Vec2 => [mid[0] + ((p[1][0] - mid[0]) * d) / l, mid[1] + ((p[1][1] - mid[1]) * d) / l]
  assert.ok(streetClear(...at(0.45), 0.33), 'door')
  assert.ok(!streetClear(...at(-0.3), 0.1), 'glass')
})
