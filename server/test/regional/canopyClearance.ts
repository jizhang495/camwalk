import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, MeshBasicMaterial, Vector3 } from 'three'
import type { Feature, Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { radius, standingEyeHeight } from '../../../client/src/three/motor'
import { raisedFootway, roadSection } from '../../../client/src/three/regional/footways'
import { places, placeTrees } from '../../../client/src/three/regional/places'
import { isStationSquare } from '../../../client/src/three/regional/stationSquare'
import { occupies, streetClear } from '../../../client/src/three/streetPlan'
import { Grove, grow, leafyShape } from '../../../client/src/three/vegetation/growth'
import { walkHeight } from '../../../client/src/three/walkHeight'

function checkClearance(plan: string, paving: Feature[]) {
  // Trees.tsx uses two rows and the extra sprays at walking range. The
  // corners can be transparent. Check inside the triangles as well.
  const leaf = leafyShape(false, 2)
  const points = leaf.getAttribute('position')
  const samples = Array.from({ length: points.count }, (_, i) => new Vector3().fromBufferAttribute(points, i))
  const index = leaf.getIndex()!
  for (let i = 0; i < index.count; i += 3) {
    const centre = new Vector3()
    for (let j = 0; j < 3; j++) centre.add(samples[index.getX(i + j)])
    samples.push(centre.divideScalar(3))
  }
  const material = new MeshBasicMaterial()
  const grove = new Grove()
  const matrix = new Matrix4()
  const point = new Vector3()
  let over = 0
  for (const [u, v] of places.get(plan)!.trees!) {
    const tree = placeTrees.find(({ point: [x, z] }) => x === u && z === v)!
    grove.clear()
    grow(grove, tree, true)
    const mesh = grove.leaves.mesh(leaf, material, grove.detail)
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix)
      for (let j = 0; j < samples.length; j++) {
        const { x, y, z } = point.copy(samples[j]).applyMatrix4(matrix)
        if (!paving.some((f) => occupies(x, z, f))) continue
        over++
        const room = y - walkHeight(x, z)
        // Keep corners above the camera and the body of each spray above 2.1 m.
        const head = j < points.count ? standingEyeHeight : 2.1
        assert.ok(room > head, tree.id + ' hangs to ' + room + ' m')
      }
    }
    mesh.dispose()
  }
  leaf.dispose()
  material.dispose()
  assert.ok(over > 0)
}

test('Foliage clears eye level on the Lawrence Weaver Road pavements beside the cycle lanes', () => {
  const way = region.roads.find((f) => f.id === 'w656658121')!
  // Include the extra 1.4 m at each kerb and the mitres at the crossings.
  const paving: Feature[] = []
  for (let i = 0; i < way.points.length - 1; i++)
    for (const side of [-1, 1])
      raisedFootway(way, i, side, roadSection(way, i), undefined, (...quad) => {
        paving.push({ ...way, points: quad.map(([x, , z]): Vec2 => [x, z]) })
      })
  checkClearance('lawrenceWeaver', paving)
})

test('Trees clear the paving inside Station Square and walkers can pass to Mill Park', () => {
  checkClearance('stationApproachTrees', region.roads.filter(isStationSquare))
  const way = region.roads.find((f) => f.id === 'w1523588207')!
  const passage = roadSection(way, 1)
  for (let i = 0; i <= 100; i++)
    for (const offset of [-radius, 0, radius]) {
      const [x, , z] = passage.point(i / 100, offset, 0)
      assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), 'Blocked at ' + [x, z])
    }
})
