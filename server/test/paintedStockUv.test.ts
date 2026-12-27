import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { portableBuilding } from '../../client/src/export/portable'
import { Kit } from '../../client/src/three/kit'
import { surface } from '../../client/src/three/materials'

function compile(material: T.Material) {
  const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
  material.onBeforeCompile(shader, {} as T.WebGLRenderer)
  return shader
}

test('Painted stock keeps the two-metre brick scan on rotated walls, returns and caps', async (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const kit = new Kit('building')
  kit.at(123, 0, 50, -1.18, () => {
    // Wide infill on the Austin Building (w780634444) and a short pier.
    kit.box(0, 3.329, 0, 8.898, 6.75, 0.099, 'paintedStock:#e0cbab')
    kit.box(5, 1.5, 0, 0.25, 3, 0.47, 'paintedStock:#eeece6')
  })
  const group = kit.finish()
  assert.equal(group.children.length, 1)
  const [boxes] = group.children
  assert.ok(boxes instanceof T.InstancedMesh)
  assert.equal(boxes.count, 2)
  const paint = boxes.material
  const stock = surface('stock', true)
  assert.ok(paint instanceof T.MeshStandardMaterial && stock instanceof T.MeshStandardMaterial)
  assert.equal(paint.map, null)
  assert.ok(paint.color.equals(new T.Color(0xffffff)))
  assert.equal(paint.normalMap, stock.normalMap)
  assert.equal(paint.roughnessMap, stock.roughnessMap)
  for (const map of [paint.normalMap, paint.roughnessMap]) {
    assert.ok(map)
    assert.deepEqual(map.repeat.toArray(), [0.5, 0.5])
    assert.equal(map.wrapS, T.RepeatWrapping)
    assert.equal(map.wrapT, T.RepeatWrapping)
  }

  const shader = compile(paint)
  assert.equal(shader.vertexShader, compile(stock).vertexShader)
  assert.equal(shader.vertexShader, compile(paint.clone()).vertexShader)
  assert.match(shader.vertexShader, /#else\s+vNormalMapUv\s*=\s*\(normalMapTransform\s*\*\s*vec3\(uvMetres/)
  assert.match(shader.vertexShader, /vRoughnessMapUv\s*=\s*vNormalMapUv/)
  assert.match(shader.fragmentShader, /texelRoughness\.r/)
  assert.doesNotMatch(compile(surface('paintedStock')).vertexShader, /uvMetres/)

  // The export path bakes the same projection in metres. Every triangle
  // edge, including a diagonal across a thin return, keeps its length.
  const [baked] = (await portableBuilding(group)).root.children
  assert.ok(baked instanceof T.Mesh)
  const { index, attributes } = baked.geometry
  assert.ok(index)
  const point = (i: number) => new T.Vector3().fromBufferAttribute(attributes.position, index.getX(i))
  const uv = (i: number) => new T.Vector2().fromBufferAttribute(attributes.uv, index.getX(i))
  for (let i = 0; i < index.count; i++) {
    const j = i % 3 === 2 ? i - 2 : i + 1
    assert.ok(Math.abs(point(i).distanceTo(point(j)) - uv(i).distanceTo(uv(j))) < 0.0001)
  }
})
