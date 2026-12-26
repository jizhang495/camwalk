import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import eastCourt from '../../client/src/three/blocks/w161131047'
import gable from '../../client/src/three/blocks/w161131049'
import parkLodge from '../../client/src/three/blocks/w161131064'
import yard from '../../client/src/three/blocks/w171463861'
import one from '../../client/src/three/blocks/w171463858'
import seven from '../../client/src/three/blocks/w1054161937'
import sevenA from '../../client/src/three/blocks/w171463868'
import eight from '../../client/src/three/blocks/w1054161936'
import nine from '../../client/src/three/blocks/w1054161939'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { frontFrame, lodge, parkerSolids, setBack } from '../../client/src/three/regional/parkerPlan'
import {
  besideWall,
  length,
  nearest,
  occupies,
  roadWidth,
  streetClear,
} from '../../client/src/three/streetPlan'

const models = [one, seven, sevenA, eight, nine, yard, eastCourt, gable, parkLodge]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
const near = region.roads.filter((f) => f.points.some(([x, z]) => x > 540 && x < 700 && z > -110 && z < 20))
const kerb = (p: Vec2, f: (typeof near)[number]) =>
  Math.sqrt(Math.min(...f.points.slice(1).map((b, i) => nearest(...p, f.points[i], b)))) - roadWidth(f) / 2

test('Every house is closed from the street, the yard and above, within its triangle budget', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const model of models) {
    const f = site(model.id),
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
      const count = (o.geometry.index?.count ?? position.count) / 3
      triangles += count * (o instanceof InstancedMesh ? o.count : 1)
      // Meet the back of a face too, to tell a hole from a wall.
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    assert.ok(triangles < 25000, model.id + ' has ' + triangles + ' triangles')
    const ray = new Raycaster()
    const faces = (from: Vector3, to: Vector3) => {
      ray.set(from, to)
      const hit = ray.intersectObject(group, true)[0]
      if (!hit?.face) return
      const m = hit.object.matrixWorld.clone()
      if (hit.object instanceof InstancedMesh) {
        const part = m.clone()
        hit.object.getMatrixAt(hit.instanceId!, part)
        m.multiply(part)
      }
      return { up: hit.face.normal.clone().transformDirection(m).dot(to) < 0, at: hit.point }
    }
    // Straight down on to the slates.
    const p = f.points,
      inside = (x: number, z: number) =>
        occupies(x, z, f) && p.every((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) > 1.5 ** 2)
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.79) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        assert.ok(hit?.up && hit.at.y > 2.3, `${model.id} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`)
        roof++
      }
    assert.ok(roof > 20, model.id)
    // Level towards every wall, at three heights and from outside.
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      if (w < 2) continue
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      for (const s of [0.08, 0.5, 0.92])
        for (const y of [0.4, 2.2]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            1.6
          )
          const hit = faces(from, out.clone().negate())
          // Arched passages lead through the terrace.
          assert.ok(!hit || hit.up, `${model.id} shows the back of a wall at edge ${i}, ${s}, ${y} m`)
        }
    }
  }
})

test('Railings, walls and hedge leave the footway, the mapped ways and the gravel entrance open', () => {
  assert.ok(parkerSolids.length > 12)
  for (const wall of parkerSolids) {
    assert.ok(besideWall(wall.centre), wall.id)
    for (const f of near)
      for (const p of [...wall.points, wall.centre])
        assert.ok(kerb(p, f) > 0.55, `${wall.id} ${f.id} ${kerb(p, f).toFixed(2)}`)
  }
  for (const { id, view, partOf } of models) assert.ok(partOf || streetClear(view[0], view[1], 0.45), id)
  // Walk from the pavement of Park Terrace to the steps of Park Lodge.
  const at = frontFrame(site(lodge.id).points, lodge.edge)
  for (const [x, z] of [
    [11.3, 5.4],
    [11.3, 4.2],
    [11.3, 1.6],
    [8.5, 1.5],
    [6.9, 1.6],
  ] as Vec2[])
    assert.ok(streetClear(...at(x, z), 0.33), `${x}, ${z}`)
  assert.ok(!streetClear(...at(5, 4.2), 0.2))
  // The paved strip before 7A is open up to its front and round its canted corner.
  const strip = frontFrame(site(sevenA.id).points, 5)
  for (const [u, v] of [
    [1, -0.1],
    [6, -0.1],
    [7.1, -0.4],
  ] as Vec2[])
    assert.ok(streetClear(...strip(u, v), 0.3), `7A at ${u}`)
  for (const u of [1, 6]) assert.ok(!streetClear(...strip(u, -0.6), 0), `7A front at ${u}`)
  // The houses behind railings stand inside the line that stops a walker.
  assert.ok(setBack.rail < setBack.terrace - 0.8)
})
