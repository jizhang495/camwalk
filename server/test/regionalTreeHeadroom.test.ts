import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { Matrix4, MeshBasicMaterial, Vector3 } from 'three'
import type { Marker, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { regionalTreePoint } from '../../client/src/geo/trees'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { placeTrees } from '../../client/src/three/regional/places'
import { Grove, grow, leafyShape } from '../../client/src/three/vegetation/growth'
import { clearHeight } from '../../client/src/three/vegetation/headroom'
import { walkHeight } from '../../client/src/three/walkHeight'

// The near mesh has a fold. The distant one drops a column. Check all
// three rows used by the higher-resolution survey shape as well.
function inspect(trees: Marker[]) {
  const material = new MeshBasicMaterial()
  const grove = new Grove()
  const matrix = new Matrix4(),
    p = new Vector3()
  let walks = 0,
    roads = 0,
    lowest = Infinity
  for (const leaf of [leafyShape(false), leafyShape(false, 2), leafyShape(false, 2, 1)]) {
    const positions = leaf.getAttribute('position')
    const uv = leaf.getAttribute('uv')
    for (const tree of trees) {
      grove.clear()
      grow(grove, tree, true)
      const mesh = grove.leaves.mesh(leaf, material, grove.detail)
      assert.ok(mesh.count > 0, tree.id + ' lost its crown')
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix)
        for (let j = 0; j < positions.count; j++) {
          const t = uv.getY(j)
          // Outer envelope of both independent sway terms in leafSurface.
          for (const side of [-1, 1])
            for (const bend of [-1, 1]) {
              p.fromBufferAttribute(positions, j)
              p.x += side * 0.02 * t * t
              p.z += bend * 0.009 * t
              const { x, y, z } = p.applyMatrix4(matrix)
              lowest = Math.min(lowest, y - terrainHeight(x, z))
              const clear = clearHeight(x, z)
              if (!clear) continue
              if (clear === 3) walks++
              else roads++
              const height = y - walkHeight(x, z)
              assert.ok(height >= clear, tree.id + ' hangs to ' + height + ' at ' + [x, z])
            }
        }
      }
      mesh.dispose()
    }
    leaf.dispose()
  }
  material.dispose()
  return { walks, roads, lowest }
}

test('The low branches at the station and along the streets clear paths and traffic in the breeze', () => {
  // Includes the measured broadleaves, conifers and hornbeams, and
  // individual street trees whose height and diameter were not surveyed.
  const sites: Vec2[] = [
    [1269, 1127],
    [1299, 482],
    [1189, 1039],
    [1245, 1288],
    [-36, -667],
    [-1797, -2661],
    [1185, 1095],
    [1610, -282],
  ]
  const nearby = ({ point: [x, z] }: Marker) => sites.some(([u, v]) => Math.hypot(x - u, z - v) < 18)
  const surveyed = placeTrees.filter(nearby)
  const mapped = region.trees
    .map((p, i): Marker => ({ point: regionalTreePoint(p), id: 'r' + (i + 1), tags: {} }))
    .filter(nearby)
  assert.ok(inspect(surveyed).walks > 0)
  const { walks, roads } = inspect(mapped)
  assert.ok(walks > 0 && roads > 0)
})

test('Headroom follows the cycle lane setback and the interior of Station Square', () => {
  const way = region.roads.find((f) => f.id === 'w656658121')!
  const s = roadSection(way, 1)
  const [x, , z] = s.point(0.5, s.half + footWidth(way) - 0.05, 0)
  assert.equal(clearHeight(x, z), 3)
  assert.equal(clearHeight(1302.3, 1113.7), 3)
})

test('A low unsurveyed crown keeps its shape over open ground', () => {
  const marker: Marker = { id: 'r2110', point: [-1880, -2420], tags: {} }
  const { walks, roads, lowest } = inspect([marker])
  assert.equal(walks + roads, 0)
  assert.ok(lowest < 1.5)
})
