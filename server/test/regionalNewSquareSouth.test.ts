import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import eastRow from '../../client/src/three/blocks/w171465015'
import southRow from '../../client/src/three/blocks/w171465018'
import ten from '../../client/src/three/blocks/w171465019'
import jesusRow from '../../client/src/three/blocks/w171465020'
import nine from '../../client/src/three/blocks/w171465030'
import eighteen from '../../client/src/three/blocks/w1189978363'
import thirteen from '../../client/src/three/blocks/w1189978365'
import fourteen from '../../client/src/three/blocks/w1189978366'
import fifteen from '../../client/src/three/blocks/w1189978367'
import eleven from '../../client/src/three/blocks/w1189978368'
import nineA from '../../client/src/three/blocks/w1192487998'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { gates, piers, side, square, terrace } from '../../client/src/three/regional/squareGardens'
import {
  eastAt,
  eastPlots,
  garden,
  jesusAt,
  southAt,
  southPlots,
  tenAt,
} from '../../client/src/three/regional/squareRowsPlan'
import { collisionRing, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!
const models = [
  [southRow, 60000],
  [eastRow, 60000],
  [jesusRow, 40000],
  [ten, 25000],
  [nine, 25000],
  [nineA, 25000],
  [eighteen, 12000],
  [thirteen, 12000],
  [fourteen, 12000],
  [fifteen, 20000],
  [eleven, 25000],
] as const

test('The terraces of New Square and the homes in Elm Street are closed from above', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const faults: string[] = []
  for (const [model, limit] of models) {
    const f = { ...site(model.id), points: collisionRing(site(model.id)) },
      k = new Kit('building')
    assert.ok(model.mass!(k, site(model.id)))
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
    t.diagnostic(model.id + ' ' + Math.round(triangles))
    assert.ok(triangles < limit, model.id + ' has ' + triangles + ' triangles')
    const ray = new Raycaster(),
      p = f.points,
      [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.89) {
        if (!occupies(x, z, f) || p.some((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) < 0.45)) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        const hit = ray.intersectObject(group, true)[0]
        if (!hit || hit.point.y < 2.1) faults.push(`${model.id} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
  }
  assert.deepEqual(faults.slice(0, 40), [])
})

test('Every front door of New Square and Jesus Terrace can be reached from the pavement', () => {
  const closed: string[] = []
  const reach = (at: [number, number], label: string) => {
    if (!streetClear(...at, 0.3)) closed.push(`${label} ${at.map((v) => v.toFixed(1))}`)
  }
  for (const [name, at, plots, deep] of [
    ['south', southAt, southPlots, garden.south],
    ['east', eastAt, eastPlots, garden.east],
  ] as const)
    for (const { l, w, doors, lights } of plots) {
      for (const d of doors)
        for (const v of [0.5, deep(l + d), deep(l + d) + 0.7]) reach(at(l + d, v), name + ' door')
      // The rails between the gates stand in the way.
      const u = l + lights[0]
      assert.ok(!streetClear(...at(u, deep(u)), 0.2), name + ' rails ' + u)
      assert.ok(w > 4)
    }
  for (let i = 1; i < 9; i++) reach(jesusAt(i * 4.55 + 1.08, 0.5), 'Jesus Terrace door')
  // To the door across the cut corner of No. 1, and to No. 10. The walls themselves are solid.
  reach(jesusAt(0.2, 0.3), 'corner door')
  reach(tenAt(5.15, 0.5), 'No. 10')
  for (const u of [3, 20, 38]) assert.ok(!streetClear(...jesusAt(u, -0.2), 0.1))
  for (const { at } of gates) assert.ok(!streetClear(...at, 0.2))
  assert.ok(piers.length > 40)
  assert.deepEqual(closed, [])
  for (const [name, street, from] of [
    ['New Square south', square, 60],
    ['New Square east', side, 2],
    ['Jesus Terrace', terrace, 6],
  ] as const) {
    const [a, b] = [street.at(from, 0), street.at(street.long - 6, 0)],
      route = walkingRoute(a, b)
    const walked = route.slice(1).reduce((sum, q, i) => sum + distance(route[i], q), 0)
    assert.ok(route.length && walked < (street.long - from) * 1.35 + 12, name + ' ' + walked)
  }
})
