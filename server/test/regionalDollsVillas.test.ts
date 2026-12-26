import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import sixteen from '../../client/src/three/blocks/w137027724'
import eighteen from '../../client/src/three/blocks/w137027722'
import coach from '../../client/src/three/blocks/w137027725'
import twelve from '../../client/src/three/blocks/w137027730'
import ten from '../../client/src/three/blocks/w137027731'
import four from '../../client/src/three/blocks/w137027734'
import fourteen from '../../client/src/three/blocks/w137027735'
import eight from '../../client/src/three/blocks/w137027738'
import causeway from '../../client/src/three/blocks/w172310002'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { yawOf } from '../../client/src/three/roadPlan'
import {
  all,
  besideWay,
  doorSteps,
  fenceLine,
  frameOfFront,
  gardenGates,
  ironRails,
  lattice,
  linkBack,
} from '../../client/src/three/regional/dollsVillasPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('The villas on Maids Causeway are closed from above, within their budgets', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  // Metres of each house from its front which stand under a roof.
  for (const [model, deep, low] of [
    [causeway, 7, 5.8],
    [four, 10.7, 10.8],
    [eight, 5.4, 7.4],
    [ten, 5.4, 7.4],
    [twelve, 12.4, 7.4],
    [fourteen, 5.4, 7.4],
    [sixteen, 5.3, 7.4],
    [eighteen, 11, 7.4],
    [coach, 6.8, 2.5],
  ] as [BuildingDetail, number, number][]) {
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
    assert.ok(triangles < 25000, model.id + ' has ' + triangles + ' triangles')
    const v = all.find((v) => v.id === model.id),
      edge = v?.edge ?? (model === causeway ? 2 : 0),
      a = f.points[edge],
      b = f.points[(edge + 1) % f.points.length],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      yaw = yawOf(a, b),
      ray = new Raycaster()
    if (v) assert.deepEqual([a, b], [v.a, v.b], model.id + ' does not stand on its mapped front')
    for (let x = 0.25; x < w; x += 0.47)
      for (let d = 0.2; d < deep; d += 0.43) {
        const px = a[0] + x * Math.cos(yaw) - d * Math.sin(yaw),
          pz = a[1] - x * Math.sin(yaw) - d * Math.cos(yaw)
        ray.set(new Vector3(px, 30, pz), new Vector3(0, -1, 0))
        const hit = ray.intersectObject(group, true)[0]
        assert.ok(hit && hit.point.y > low, `${model.id} is open ${x.toFixed(1)}, ${d.toFixed(1)} at ${hit?.point.y.toFixed(2)}`)
      }
  }
})

test('Walkers reach every front door of the villas, and not the gardens behind them', () => {
  for (const [i, v] of all.entries()) {
    const at = frameOfFront(v),
      c = v.w / 2,
      gate = gardenGates[i],
      door = at(c, doorSteps.out + 0.4)
    const from = besideWay(gate[0], fenceLine - 0.9)
    for (let t = 0; t <= 1; t += 0.05) {
      const p = [from[0] + (door[0] - from[0]) * t, from[1] + (door[1] - from[1]) * t] as const
      assert.ok(streetClear(...p, 0.33), `path to ${v.id} at ${p.map((x) => x.toFixed(1))}`)
    }
    assert.equal(streetClear(...at(c, 0.3), 0.33), false, 'steps of ' + v.id)
    if (v.link) assert.equal(streetClear(...at(-v.link.w / 2, -linkBack - 0.2), 0.33), false, 'wall east of ' + v.id)
  }
  for (const line of [...lattice, ...ironRails]) {
    const [[a, b], [c, d]] = [line[0], line[1]]
    for (const t of [0.1, 0.5, 0.9]) assert.equal(streetClear(a + (c - a) * t, b + (d - b) * t, 0.2), false)
  }
  // The raised footway stays open past its trees.
  for (let x = 668; x < 797; x += 1)
    assert.ok(
      [0.95, 1.1, 0.7, 0].some((out) => streetClear(...besideWay(x, out), 0.33)),
      'footway at ' + x
    )
})
