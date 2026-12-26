import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Mesh, Texture, TextureLoader, DataTexture, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import hall from '../../client/src/three/blocks/w137145300'
import workshop from '../../client/src/three/blocks/w171152277'
import corner from '../../client/src/three/blocks/w171152266'
import painted from '../../client/src/three/blocks/w171152267'
import west from '../../client/src/three/blocks/w171421235'
import pub from '../../client/src/three/blocks/w171421243'
import eden from '../../client/src/three/blocks/w171421254'
import row from '../../client/src/three/blocks/w171900548'
import fourteen from '../../client/src/three/blocks/w171900573'
import east from '../../client/src/three/blocks/w172005206'
import thirteen from '../../client/src/three/blocks/w172147511'
import twelve from '../../client/src/three/blocks/w172147526'
import eleven from '../../client/src/three/blocks/w172147527'
import { disposeGroup, Kit } from '../../client/src/three/kit'

/** Greatest number of triangles, about 2,500 for each house. */
const models = [
  [west, 32500], [pub, 9000], [painted, 17500], [corner, 21000], [workshop, 4000], [east, 17500], [eden, 12000],
  [row, 17500], [eleven, 4000], [twelve, 4500], [thirteen, 4000], [fourteen, 4000], [hall, 6000],
] as const

test('The homes of City Road and Christchurch Street follow the map and stay light', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const heavy: string[] = [],
    at = new Vector3()
  for (const [model, most] of models) {
    const f = region.buildings.find((b) => b.id === model.id)!,
      k = new Kit('building')
    assert.ok(model.mass!(k, f), `${model.name}: its outline has changed`)
    const group = k.finish()
    let triangles = 0
    const [xs, zs] = [f.points.map((p) => p[0]), f.points.map((p) => p[1])]
    const [l, r, n, s] = [Math.min(...xs) - 0.9, Math.max(...xs) + 0.9, Math.min(...zs) - 0.9, Math.max(...zs) + 0.9]
    group.updateMatrixWorld(true)
    group.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const { position } = o.geometry.attributes
      triangles += ((o.geometry.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
      if (o instanceof InstancedMesh) return
      // Walls and slates stay on the plot, but for eaves and steps.
      for (let i = 0; i < position.count; i++) {
        const { x, z } = at.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld)
        assert.ok(x > l && x < r && z > n && z < s, model.name)
      }
    })
    if (triangles > most) heavy.push(`${model.name}: ${triangles} of ${most}`)
    disposeGroup(group)
  }
  assert.deepEqual(heavy, [])
})
