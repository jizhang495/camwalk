import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import fourteen from '../../client/src/three/blocks/w408936770'
import thirteen from '../../client/src/three/blocks/w171900529'
import fiftyTwo from '../../client/src/three/blocks/w171900572'
import sixty from '../../client/src/three/blocks/w171900576'
import thirtyOne from '../../client/src/three/blocks/w171900577'
import twentyEight from '../../client/src/three/blocks/w172307697'
import twentyFour from '../../client/src/three/blocks/w172307698'
import twentySeven from '../../client/src/three/blocks/w172309996'
import fiftySix from '../../client/src/three/blocks/w172309997'
import fiftyFour from '../../client/src/three/blocks/w172309998'
import twentyNine from '../../client/src/three/blocks/w172309999'
import thirtyThree from '../../client/src/three/blocks/w172310006'
import row from '../../client/src/three/blocks/w972910239'
import thirty from '../../client/src/three/blocks/w972910241'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  besideWay,
  flights,
  frameOfFront,
  fronts,
  gardenLine,
  ironRails,
  outOf,
  reach,
  runs,
} from '../../client/src/three/regional/maidsRowPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('The houses of Maids Causeway are closed from above, within their budgets', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  // Front, metres of it and behind it which stand under a roof, and the lowest roof there.
  for (const [model, front, deep, low, limit] of [
    [twentyFour, 'n24', 8.8, 7.4, 25000],
    [twentyEight, 'n26', 9, 7.4, 25000],
    [thirty, 'n30', 8.8, 9.4, 25000],
    [row, 'west', 9.3, 7.4, 90000],
    [row, 'east', 8.8, 6.6, 90000],
    [fiftyTwo, 'n52', 4, 5.8, 25000],
    [fiftyFour, 'n54', 7.6, 6, 25000],
    [fiftySix, 'n56', 8, 6, 25000],
    [sixty, 'n58', 8.4, 9, 45000],
    [twentySeven, 'n27', 11, 6.3, 25000],
    [twentyNine, 'n29', 11, 3, 25000],
    [thirtyOne, 'n31', 8.5, 6, 25000],
    [thirtyThree, 'n33', 8.5, 6, 25000],
    [thirteen, 'n13', 7, 5, 25000],
    [fourteen, 'n14', 7, 5, 25000],
  ] as [BuildingDetail, keyof typeof fronts | 'n13' | 'n14', number, number, number][]) {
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
    const known = front === 'n13' || front === 'n14' ? undefined : fronts[front],
      edge = known?.edge ?? 3,
      a = f.points[edge],
      b = f.points[(edge + 1) % f.points.length]
    if (known) assert.deepEqual([a, b], [known.a, known.b], model.id + ' does not stand on its mapped front')
    const at = frameOfFront({ a, b }),
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      ray = new Raycaster()
    for (let x = 0.25; x < w; x += 0.61)
      for (let d = 0.2; d < deep; d += 0.57) {
        const [px, pz] = at(x, -d)
        ray.set(new Vector3(px, 30, pz), new Vector3(0, -1, 0))
        const hit = ray.intersectObject(group, true)[0]
        assert.ok(hit && hit.point.y > low, `${model.name} is open ${x.toFixed(1)}, ${d.toFixed(1)} at ${hit?.point.y.toFixed(2)}`)
      }
  }
})

test('Walkers reach the steps of every house on Maids Causeway through its gate', () => {
  for (const [name, s] of flights) {
    const at = frameOfFront(fronts[s.at]),
      far = reach(s.at, s.x) + 0.7,
      near = outOf(s) + 0.4,
      shared = name === 'no48' || name === 'no50'
    for (let i = 0; i <= 12; i++) {
      const v = far + ((near - far) * i) / 12,
        x = shared ? 5.32 : s.x
      assert.ok(streetClear(...at(x, v), 0.33), `path to ${name} at ${at(x, v).map((n) => n.toFixed(1))}`)
    }
    assert.equal(streetClear(...at(s.x, 0.25), 0.33), false, 'steps of ' + name)
  }
  for (const [[a, b], [c, d]] of [...ironRails, ...runs.map((r) => r.line)])
    for (const t of [0.1, 0.5, 0.9]) assert.equal(streetClear(a + (c - a) * t, b + (d - b) * t, 0.2), false)
  // The raised footway stays open from the crossing at Fair Street to No 62.
  for (let x = 806; x < 930; x += 1)
    assert.ok(
      [0.2, 0.6, -0.4].some((out) => out < gardenLine(x) && streetClear(...besideWay(x, out), 0.33)),
      'footway at ' + x
    )
})
