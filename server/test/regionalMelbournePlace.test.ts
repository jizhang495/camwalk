import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import college from '../../client/src/three/blocks/r2279494'
import pediment from '../../client/src/three/blocks/w1054161938'
import hall from '../../client/src/three/blocks/w170821092'
import corner from '../../client/src/three/blocks/w171421241'
import tall from '../../client/src/three/blocks/w171421246'
import block from '../../client/src/three/blocks/w171463853'
import eight from '../../client/src/three/blocks/w171465025'
import ten from '../../client/src/three/blocks/w171465028'
import one from '../../client/src/three/blocks/w171465037'
import eleven from '../../client/src/three/blocks/w732942945'
import fourteen from '../../client/src/three/blocks/w732942946'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { gateway, melbourneYard, pathAt } from '../../client/src/three/regional/melbourneGardens'
import { houses, rowAt } from '../../client/src/three/regional/melbourneRowPlan'
import { openRings } from '../../client/src/three/regional/openings'
import { collegeAt, collegePorch } from '../../client/src/three/regional/parksideCollegePlan'
import {
  area,
  cornerAt,
  doors,
  pedimentAt,
  steps,
  tallAt,
} from '../../client/src/three/regional/parksideRowPlan'
import place from '../../client/src/three/regional/places/melbournePlace'
import { length, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const row = [one, eight, ten, eleven, fourteen],
  models = [corner, pediment, tall, college, block, hall, ...row]
const site = (id: string) => region.buildings.find((f) => f.id === id)!

function meshes(group: ReturnType<Kit['finish']>, label: string) {
  let triangles = 0
  group.updateMatrixWorld(true)
  group.traverse((o) => {
    if (!(o instanceof Mesh)) return
    const { position } = o.geometry.attributes
    for (const v of position.array) assert.ok(Number.isFinite(v), label)
    const count = (o.geometry.index?.count ?? position.count) / 3
    triangles += count * (o instanceof InstancedMesh ? o.count : 1)
    // Meet the back of a face too, to tell a hole from a wall.
    const m = (o.material as Material).clone()
    m.side = DoubleSide
    o.material = m
  })
  return triangles
}

test('Parkside, its college and Melbourne Place are closed from the street, the yards and above', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const faults: string[] = []
  for (const model of models) {
    const f = site(model.id),
      k = new Kit('building')
    assert.ok(model.mass!(k, f))
    const group = k.finish()
    t.after(() => disposeGroup(group))
    const triangles = meshes(group, model.id)
    t.diagnostic(model.name + ' ' + triangles)
    assert.ok(triangles < (model === college ? 60000 : 25000), model.id + ' has ' + triangles + ' triangles')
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
    const p: Vec2[] = openRings.get(model.id) ?? f.points
    const inside = (x: number, z: number) =>
      occupies(x, z, { ...f, points: p }) &&
      p.every((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) > 0.4 ** 2)
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    const apart = model === college ? 2.3 : 0.93
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += apart)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += apart) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        // The college stands round a court. Everything else has a roof.
        if (!hit?.up || hit.at.y < (model === college ? 0 : 2))
          faults.push(`${model.name} above ${x.toFixed(1)}, ${z.toFixed(1)}`)
        roof++
      }
    assert.ok(roof > 20, model.id)
    // Level towards every wall, at three heights and from outside.
    const turn = p.reduce((n, a, i) => n + a[0] * p[(i + 1) % p.length][1] - a[1] * p[(i + 1) % p.length][0], 0)
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      if (w < 1.4) continue
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(turn > 0 ? -w : w)
      for (let s = 0.3 / w; s < 1 - 0.3 / w; s += 1.137 / w)
        for (const y of [0.4, 1.3, 2.1]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            0.9
          )
          const hit = faces(from, out.clone().negate())
          if (!hit || hit.at.distanceTo(from) > 2.2)
            faults.push(`${model.name} edge ${i}, ${(s * w).toFixed(1)} m, ${y} m up`)
        }
    }
  }
  assert.deepEqual(faults.slice(0, 40), [])
})

test('Gates and railings leave the path, the drive and every door of Melbourne Place open', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const k = new Kit()
  for (const _ of place.paint!(k) ?? []);
  const group = k.finish()
  t.after(() => disposeGroup(group))
  const triangles = meshes(group, 'gardens')
  t.diagnostic('gardens ' + triangles)
  assert.ok(triangles < 60000, 'The gardens have ' + triangles + ' triangles')
  assert.ok(melbourneYard.edges!.length > 40)
  for (const { name, view } of models) assert.ok(streetClear(view[0], view[1], 0.4), 'Camera of ' + name)
  const reached = (at: Vec2, label: string) => assert.ok(streetClear(...at, 0.28), label + ' ' + at)
  for (let s = -30; s < 106; s += 0.9)
    for (const v of [-0.8, 0, 0.8]) reached(rowAt(s, pathAt(s) + v), 'Path at ' + s.toFixed(1))
  // From each garden gate to the foot of the steps.
  for (const { no, l, door } of houses)
    for (let v = 1.3; v < 6.6; v += 0.4) reached(rowAt(l + door.at, v), 'Garden of No. ' + no)
  for (let v = 3; v > -26; v -= 0.8) reached(tallAt((gateway.left + gateway.right) / 2, v), 'College drive')
  reached(collegeAt((collegePorch.l + collegePorch.r) / 2, collegePorch.to + 0.6), 'College door')
  for (const u of [1.35, 8.75]) reached(cornerAt(u, 0.7), 'Porch')
  reached(pedimentAt(steps.at, steps.out + 0.6), 'Steps of No. 22')
  for (const u of doors) for (const v of [1, 2, area.out(u) + 0.4]) reached(tallAt(u, v), 'Door on Parkside')
  const line = region.roads.find((f) => f.id === 'w147495419')!.points,
    route = walkingRoute(line[0], line.at(-1)!)
  const walked = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0)
  assert.ok(route.length && walked < distance(line[0], line.at(-1)!) * 1.15, 'Melbourne Place ' + walked)
})
