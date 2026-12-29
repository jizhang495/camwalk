import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { finish as exported } from '../../client/src/export/materials/finish'
import { portableBuilding } from '../../client/src/export/portable'
import { Kit } from '../../client/src/three/kit'
import { surface } from '../../client/src/three/materials'
import { coat } from '../../client/src/three/regional/homeFinish'
import { representative } from '../../tools/materials/representative'

function compile(material: T.Material) {
  const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
  material.onBeforeCompile(shader, {} as T.WebGLRenderer)
  return shader
}

test('mineral finishes keep the chosen colour and share metre-scale relief', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [finish, source, period] of [
    ['render', 'plaster', 1],
    ['honedStone', 'plaster', 1],
    ['tooledStone', 'plaster', 1],
    ['castConcrete', 'asphalt', 4.04],
    ['concreteBlock', 'asphalt', 4.04],
  ] as const) {
    for (const instanced of [true, false]) {
      const painted = surface(finish, instanced)
      const original = surface(source)
      assert.ok(painted instanceof T.MeshStandardMaterial && original instanceof T.MeshStandardMaterial)
      assert.equal(painted.map, null)
      assert.equal(painted.color.getHex(), 0xffffff)
      assert.equal(painted.normalMap, original.normalMap)
      assert.equal(painted.roughnessMap, original.roughnessMap)
      assert.equal(painted.normalMap?.repeat.x, 1 / period)
      const shader = compile(painted)
      assert.equal(shader.uniforms.tooledStone.value, finish === 'tooledStone')
      assert.equal(shader.vertexShader.includes('uvMetres'), instanced)
      assert.doesNotMatch(shader.fragmentShader, /wetness|stoneUV/)
      painted.dispose()
      original.dispose()
    }
  }
  assert.equal(coat('render:#c3bab1').tint, 'render:#c3bab1')
  assert.equal(coat('render').scale, 1)
  assert.equal(coat('painted:#c3bab1').tint, 'paintedStock:#c3bab1')
})

test('flint and pebbledash use the same colour at different physical scales', () => {
  const target = new T.Color('#b7afa9').toArray()
  const wall = coat('flint:#b7afa9')
  const dash = coat('dash:#b7afa9')
  assert.equal(wall.tint, dash.tint)
  assert.ok(wall.scale < dash.scale)
  const [name, multiplier] = wall.tint.split(':')
  const distant = representative(name, new T.Color(multiplier).multiplyScalar(wall.gain))
  assert.ok(distant.every((value, i) => Math.abs(value - target[i]) < 0.005))
})

test('dressed limestone reuses the metre-scale ashlar and broadens highlights on the same courses', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const { tint, gain } = coat('portland:#aaa9a2')
  const [name, multiplier] = tint.split(':')
  assert.equal(name, 'portland')
  const mean = representative(name, new T.Color(multiplier).multiplyScalar(gain))
  const target = new T.Color('#aaa9a2').toArray()
  assert.ok(mean.every((x, i) => Math.abs(x - target[i]) < 0.004))
  for (const instanced of [true, false]) {
    const dressed = surface('portland', instanced),
      plain = surface('stone', instanced)
    assert.ok(dressed instanceof T.MeshStandardMaterial && plain instanceof T.MeshStandardMaterial)
    assert.equal(dressed.map, plain.map)
    assert.equal(dressed.normalMap, plain.normalMap)
    assert.equal(dressed.roughnessMap, plain.roughnessMap)
    assert.equal(exported(dressed, false, new Map(), new Set()).metres, instanced)
    assert.equal(exported(plain, false, new Map(), new Set()).metres, instanced)
    const limestone = compile(dressed)
    const sandstone = compile(plain)
    assert.equal(dressed.customProgramCacheKey(), plain.customProgramCacheKey())
    assert.equal(limestone.fragmentShader, sandstone.fragmentShader)
    assert.equal(limestone.uniforms.mineralMean.value, sandstone.uniforms.mineralMean.value)
    assert.ok(limestone.uniforms.mineralResponse.value.x > sandstone.uniforms.mineralResponse.value.x)
    assert.ok(dressed.normalScale.x < plain.normalScale.x)
    dressed.dispose()
    plain.dispose()
  }
})

test('irregular coursing shares the rubble maps, physical scale and distant colour', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const tint = new T.Color('#fff8da')
  assert.deepEqual(representative('roughRubble', tint.clone()), representative('rubble', tint))
  for (const instanced of [false, true]) {
    const broken = surface('roughRubble', instanced)
    const plain = surface('rubble', instanced)
    assert.ok(broken instanceof T.MeshStandardMaterial && plain instanceof T.MeshStandardMaterial)
    assert.equal(broken.map?.repeat.x, 1 / 2.5)
    assert.equal(broken.map, plain.map)
    assert.equal(broken.normalMap, plain.normalMap)
    assert.equal(broken.roughnessMap, plain.roughnessMap)
    assert.notEqual(broken.customProgramCacheKey(), plain.customProgramCacheKey())
    assert.notEqual(compile(broken).fragmentShader, compile(plain).fragmentShader)
    broken.dispose()
    plain.dispose()
  }
})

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
