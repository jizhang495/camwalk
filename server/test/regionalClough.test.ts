import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Mesh, Raycaster, Vector3, type BufferGeometry } from 'three'
import { region } from '../../client/src/geo/region'
import clough from '../../client/src/three/blocks/w125079761'
import { foundationLevel } from '../../client/src/three/foundations'
import { build } from '../../client/src/three/kit'
import { cloughSolids, inPlan } from '../../client/src/three/regional/cloughPlan'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'

const site = region.buildings.find((b) => b.id === clough.id)!

test('Clough Hall has no gap above the buttery and stays within its budget', () => {
  assert.ok(foundationLevel(site) > 4)
  const root = build((k) => clough.mass!(k, site))
  root.updateMatrixWorld(true)
  let triangles = 0
  root.traverse((o) => {
    if (!(o instanceof Mesh)) return
    const g = o.geometry as BufferGeometry
    const position = g.getAttribute('position')
    assert.ok(Array.from(position.array).every(Number.isFinite), 'finite corners')
    triangles += ((g.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
  })
  // The hall itself keeps to about 70,000. Railings, plants and cycles come on top.
  assert.ok(triangles < 125000, `${Math.round(triangles)} triangles`)
  const ray = new Raycaster()
  const [a, b] = [inPlan(0, 0), inPlan(0, 1)]
  const south = new Vector3(b[0] - a[0], 0, b[1] - a[1])
  const level = foundationLevel(site)
  // The buttery ends at 4.1 m. Everything above it belongs to this model.
  for (let u = 31; u < 68; u += 0.75)
    for (const y of [4.4, 5.2, 6.4, 6.9]) {
      const [x, z] = inPlan(u, -32)
      ray.set(new Vector3(x, level + y, z), south)
      ray.far = 16
      assert.ok(ray.intersectObject(root, true).length, `open at ${u}, ${y}`)
    }
})

test('Railings and seats of Clough Hall leave every mapped way free', () => {
  const ids = ['w160958977', 'w160958986', 'w160958997', 'w3997769', 'w160958945']
  const ways = region.roads.filter((r) => ids.includes(r.id))
  assert.equal(ways.length, ids.length)
  for (const way of ways)
    for (const s of cloughSolids)
      for (const p of s.points) {
        const [x, z] = p
        const away = Math.sqrt(
          Math.min(...way.points.slice(1).map((q, i) => nearest(x, z, way.points[i], q)))
        )
        assert.ok(away > roadWidth(way) / 2 + 0.15, `${s.id} on ${way.id}`)
      }
})
