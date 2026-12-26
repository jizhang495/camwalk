import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import row from '../../client/src/three/blocks/w137027726'
import villaHouse from '../../client/src/three/blocks/w137027741'
import corner from '../../client/src/three/blocks/w172305439'
import north from '../../client/src/three/blocks/w172305442'
import pavilion from '../../client/src/three/blocks/w224655792'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { drumRing, toilets, toiletsAt } from '../../client/src/three/regional/commonToiletsPlan'
import { cornerRing, doorOf, garden, house, terraceAt } from '../../client/src/three/regional/newSquarePlan'
import { steps } from '../../client/src/three/regional/places/plans/newSquareNorth'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('The houses of New Square and the toilets are closed from above, within their budgets', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const [model, limit, low] of [
    [north, 60000, 5.5],
    [corner, 25000, 5],
    [villaHouse, 25000, 2.2],
    [row, 25000, 4.5],
    [pavilion, 25000, 2.6],
  ] as const) {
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
      triangles +=
        ((o.geometry.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    t.diagnostic(model.id + ' has ' + Math.round(triangles) + ' triangles')
    assert.ok(triangles < limit, model.id + ' has ' + triangles + ' triangles')
    // Straight down: the first face met must be the upper side of a roof.
    const ray = new Raycaster(),
      p = f.points
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.89) {
        if (!occupies(x, z, f) || p.some((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) < 0.64)) continue
        // The survey has No 35 over the last strip of the mapped terrace.
        if (model === north && occupies(x, z, { ...f, points: cornerRing })) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        const hit = ray.intersectObject(group, true)[0],
          where = `${model.id} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`
        assert.ok(hit?.face && hit.point.y > low, where + ' at ' + hit?.point.y.toFixed(2))
        const m = hit.object.matrixWorld.clone()
        if (hit.object instanceof InstancedMesh) {
          const part = m.clone()
          hit.object.getMatrixAt(hit.instanceId!, part)
          m.multiply(part)
        }
        assert.ok(hit.face.normal.clone().transformDirection(m).y > 0, where + ' from behind')
      }
  }
})

test('Garden gates stand open and the drawn walls stop a walker', () => {
  for (let i = 0; i < 13; i++) {
    const door = doorOf(i),
      u = i * house + (door ?? 3)
    const clear = [garden + 0.5, garden, garden - 0.7].every((v) => streetClear(...terraceAt(u, v), 0.33))
    assert.equal(clear, door !== undefined, 'gate of house ' + i)
    assert.equal(streetClear(...terraceAt(i * house + 3.9, garden), 0.33), false, 'rails of house ' + i)
    assert.equal(streetClear(...terraceAt(u, -0.4), 0.33), false, 'front of house ' + i)
  }
  // The steps stop a walker, who can stand at their foot.
  for (const [i, out] of steps) {
    const u = i * house + doorOf(i)!
    assert.equal(streetClear(...terraceAt(u, out - 0.05), 0), false, 'steps of house ' + i)
    assert.ok(streetClear(...terraceAt(u, out + 0.35), 0.33), 'foot of the steps of house ' + i)
  }
  // The gate of No 49 and the way to the side door of No 48.
  for (const [u, v] of [
    [-29.4, 2],
    [-29.4, 1.5],
    [-29.4, 0.6],
    [-1.05, 1.5],
  ])
    assert.ok(streetClear(...terraceAt(u, v), 0.3), `gate at ${u}, ${v}`)
  const middle = (ring: Vec2[], i: number, f: number): Vec2 => {
    const [a, b] = [ring[i], ring[(i + 1) % ring.length]],
      [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      c: Vec2 = [
        ring.reduce((s, q) => s + q[0], 0) / ring.length,
        ring.reduce((s, q) => s + q[1], 0) / ring.length,
      ]
    const d = Math.hypot(x - c[0], z - c[1])
    return [x + ((x - c[0]) * f) / d, z + ((z - c[1]) * f) / d]
  }
  // The round corner of No 35 and the drum of the toilets, just inside and just outside.
  for (let i = 1; i < 5; i++) {
    assert.equal(streetClear(...middle(cornerRing, i, 0.2), 0.33), false, 'corner ' + i)
    assert.ok(streetClear(...middle(cornerRing, i, 0.7), 0.33), 'pavement at corner ' + i)
  }
  for (let i = 0; i < drumRing.length; i++)
    assert.equal(streetClear(...middle(drumRing, i, 0.1), 0.33), false, 'drum ' + i)
  assert.ok(streetClear(...toiletsAt(toilets.half[0] + 0.8, 0), 0.33))
})
