import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import walk from '../../client/src/three/blocks/w158062015'
import west from '../../client/src/three/blocks/w171900560'
import east from '../../client/src/three/blocks/w171900569'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  common,
  doorsteps,
  flights,
  frameOfRow,
  outOf,
  porch,
  reach,
  rows,
  runs,
  walkWall,
  white,
  type RowName,
} from '../../client/src/three/regional/brunswickPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('Brunswick Walk and 39 to 71 Maids Causeway are closed from above, within their budgets', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  // Parts of each model: the row, metres along it and behind it under a roof, and the lowest roof there.
  for (const [model, parts, limit] of [
    [west, [['low', 0.3, 35.9, 6.4, 5.5], ['n49', 0.3, 7, 9.3, 7], ['tall', 0.3, 19.8, 10.4, 7]], 60000],
    [east, [['east', 0.3, 51, 7.4, 6]], 60000],
    [walk, [['walk', 0.3, 66, 7.9, 4.6]], 60000],
  ] as [BuildingDetail, [RowName, number, number, number, number][], number][]) {
    const f = region.buildings.find((b) => b.id === model.id)!,
      k = new Kit('building')
    assert.ok(model.mass!(k, f))
    const group = k.finish()
    t.after(() => disposeGroup(group))
    let triangles = 0
    group.updateMatrixWorld(true)
    group.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const { position } = o.geometry.attributes
      for (const v of position.array) assert.ok(Number.isFinite(v), model.id)
      triangles += ((o.geometry.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    t.diagnostic(model.id + ' has ' + Math.round(triangles) + ' triangles')
    assert.ok(triangles < limit, model.id + ' has ' + triangles + ' triangles')
    const ray = new Raycaster()
    for (const [name, from, to, deep, low] of parts) {
      const at = frameOfRow(name)
      for (let x = from; x < to; x += 0.83)
        for (let d = 0.2; d < deep; d += 0.77) {
          const [px, pz] = at(x, -d)
          ray.set(new Vector3(px, 30, pz), new Vector3(0, -1, 0))
          const hit = ray.intersectObject(group, true)[0]
          assert.ok(hit && hit.point.y > low, `${model.name} is open ${name} ${x.toFixed(1)}, ${d.toFixed(1)} at ${hit?.point.y.toFixed(2)}`)
        }
    }
  }
})

test('Walkers reach every door of these rows through its gate', () => {
  for (const [name, s] of flights) {
    const at = frameOfRow(s.at),
      far = reach(s.at, s.x) + 0.7,
      near = outOf(s) + 0.4
    for (let i = 0; i <= 12; i++) {
      const p = at(s.x, far + ((near - far) * i) / 12)
      assert.ok(streetClear(...p, 0.33), `path to ${name} at ${p.map((n) => n.toFixed(1))}`)
    }
    assert.equal(streetClear(...at(s.x, 0.25), 0.33), false, 'steps of ' + name)
  }
  for (const { line: [[a, b], [c, d]] } of runs)
    for (const t of [0.1, 0.5, 0.9]) assert.equal(streetClear(a + (c - a) * t, b + (d - b) * t, 0.2), false)
  const at = frameOfRow('walk'),
    out = (walkWall + common.out) / 2
  for (let x = -1; x < rows.walk.w; x += 1) assert.ok(streetClear(...at(x, out), 0.33), 'Brunswick Walk at ' + x)
  for (const [x, near] of [
    ...white.map((h) => [h.l + h.door, porch.out + porch.steps * porch.going]),
    ...doorsteps.map((d) => [d.x, d.out]),
  ])
    for (let v = near + 0.36; v < out; v += 0.2) assert.ok(streetClear(...at(x, v), 0.33), `door at ${x}, ${v}`)
})
