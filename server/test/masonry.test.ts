import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { build, disposeGroup, Kit } from '../../client/src/three/kit'
import { bonds, readPointing, writePointing } from '../../client/src/three/masonry'
import { courses } from '../../tools/materials/courses'
import { gradeMasonry, surface, texture } from '../../client/src/three/materials'
import { coat, colourOf, dim, face } from '../../client/src/three/regional/homeFinish'
import { beginTextureDetail } from '../../client/src/three/textureDetail'
import { representative } from '../../tools/materials/representative'

function close(actual: number, expected: number, tolerance = 1e-6) {
  assert(Math.abs(actual - expected) < tolerance, actual + ' ≠ ' + expected)
}

test('Firing follows the baked bond and mixed stock reuses the Flemish maps at the same scale', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const bond of ['brick', 'stock', 'mixedStock', 'courtBrick', 'libraryBrick'] as const) {
    const wall = surface(bond)
    assert.ok(wall instanceof T.MeshStandardMaterial)
    gradeMasonry(wall, bond, false)
    const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    wall.onBeforeCompile(shader, {} as T.WebGLRenderer)
    const count = shader.uniforms.firingGrid.value.toArray()
    const layout = bond === 'brick' ? courses.brick : bond === 'mixedStock' ? courses.stock : null
    assert.deepEqual(count, layout ? [layout.pairs, layout.rows] : [0, 0])
    if (bond === 'mixedStock') {
      assert.equal(wall.map, texture('stock'))
      assert.equal(wall.normalMap, texture('stock', 'normal'))
      assert.equal(wall.roughnessMap, texture('stock', 'rough'))
      assert.equal(shader.uniforms.jointMap.value, texture('stock', 'pointing'))
    }
    wall.dispose()
  }
})

test('Unspecified mortar and a perfectly smooth black joint have different encodings', () => {
  assert.equal(readPointing('stock'), undefined)
  assert.equal(readPointing('paintedStock', '#eeeeee'), undefined)
  assert.throws(() => readPointing('brick', '#123'))
  assert.throws(() => readPointing('brick', '', '0.5'))
  for (const grain of ['', ' ', '-0.1', '1.1', 'fine'])
    assert.throws(() => readPointing('stock', '#999999', grain))
  const bytes = new Uint8Array(12)
  writePointing(bytes, 4, readPointing('stock', '#000000', '0')!)
  writePointing(bytes, 8, readPointing('brick', '#FFFFFF')!, 0.25)
  assert.deepEqual([...bytes], [0, 0, 0, 0, 0, 0, 0, 1, 128, 128, 128, 255])
})

test('Different joints and ordinary stock share one box batch and one face batch', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  t.after(beginTextureDetail())
  const tints = ['stock:#ddeeff', 'stock:#ddeeff:#222222:0', 'stock:#ddeeff:#eeeeee:1']
  const jointLevels = [0, new T.Color('#222222').r, new T.Color('#eeeeee').r]
  for (const k of [new Kit(), new Kit('building')]) {
    // Grow the face buffers. Consecutive triangles agree on every shared
    // corner attribute except pointing, including the zero-variation case.
    for (let i = 0; i < 36; i++) {
      const tint = tints[i % 3]
      const x = Math.floor(i / 2)
      k.box(i, 1, 2, 1, 2, 1, tint)
      if (i % 2) k.tri([x + 1, 0, 0], [x + 1, 1, 0], [x, 1, 0], tint)
      else k.tri([x, 0, 0], [x + 1, 0, 0], [x, 1, 0], tint)
    }
    const group = k.finish()
    t.after(() => disposeGroup(group))
    assert.equal(group.children.length, 2)
    const [boxes, wall] = group.children
    assert(boxes instanceof T.InstancedMesh && boxes.count === 36)
    assert(wall instanceof T.Mesh && !(wall instanceof T.InstancedMesh))
    assert.equal(!!wall.geometry.index, k.scope === 'district')
    const mask = texture('stock', 'pointing')
    assert.equal(mask.format, T.RedFormat)
    assert.equal(mask.colorSpace, T.NoColorSpace)
    for (const mesh of [boxes, wall]) {
      const { material, geometry } = mesh
      assert(material instanceof T.MeshStandardMaterial)
      assert.equal(material.map, texture('stock'))
      const attr = geometry.getAttribute('pointing')
      assert.equal(attr instanceof T.InstancedBufferAttribute, mesh === boxes)
      assert(attr.normalized && attr.array instanceof Uint8Array && attr.itemSize === 4)
      const stride: number = mesh === boxes ? 1 : 3
      for (let n = 0; n < 36 * stride; n++) {
        const vertex: number = mesh === boxes ? n : (geometry.index?.getX(n) ?? n)
        const variant: number = Math.floor(n / stride) % 3
        assert.equal(attr.array[vertex * 4 + 3], [0, 1, 255][variant])
        close(attr.getX(vertex) ** 2, jointLevels[variant], 0.004)
      }
      const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
      material.onBeforeCompile(shader, {} as T.WebGLRenderer)
      assert.equal(shader.uniforms.jointMap.value, mask)
      assert.equal(shader.uniforms.jointCoverage.value, bonds.stock.coverage)
      assert.match(shader.fragmentShader, /textureSize\(map, 0\).*textureSize\(jointMap, 0\)/)
      assert.match(shader.fragmentShader, /texelRoughness\.r/)
      assert.match(shader.vertexShader, /attribute vec4 pointing/)
      assert.match(shader.fragmentShader, /texture2D\(jointMap, vMapUv\)/)
      assert.match(shader.fragmentShader, /mapN\.z = sqrt[\s\S]+mapN\.xy \*= normalScale \* \(vPointing/)
    }
  }
})

test('Pointing stays local to a district when stamping a shared shape', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const shape = new T.BoxGeometry()
  const draw = (tint: string) => {
    const group = build((k) => k.stamp(shape, new T.Matrix4(), tint))
    t.after(() => disposeGroup(group))
    const [batch] = group.children
    assert(batch instanceof T.InstancedMesh)
    return batch.geometry
  }
  const graded = draw('brick:#ad7c64:#e9e3d4')
  assert.equal(shape.userData.shared, true)
  const ordinary = draw('brick:#ad7c64')
  assert.equal(ordinary, shape)
  assert(!shape.hasAttribute('pointing'))
  assert(graded.hasAttribute('pointing') && !graded.userData.shared)
  shape.dispose()
})

test('A pale gault target can brighten the face without changing the requested mortar', () => {
  const spec = 'gault:#efdebd:#968679:0.5'
  const paint = coat(spec)
  assert(paint.gain > 1)
  assert.equal(colourOf(spec), '#efdebd')
  assert.equal(dim(paint.tint, 0.8).split(':').slice(2).join(':'), paint.tint.split(':').slice(2).join(':'))
  const k = new Kit()
  face(
    k,
    [
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
    ],
    paint,
    [
      [0, 0],
      [1, 0],
      [0, 1],
    ],
    [1, 0.25, 0.25]
  )
  let seen = 0
  k.visitGeometry({
    instance: () => assert.fail('Expected a rigid triangle'),
    triangle(_a, _b, _c, finish, colour, pointing) {
      seen++
      assert.equal(finish, 'stock')
      assert(pointing)
      close(pointing.variation, 0.5)
      const wall = new T.Color('#efdebd').toArray()
      const mortar = new T.Color('#968679').toArray()
      // Both colours follow the mean corner light (0.5) in linear space.
      for (let i = 0; i < 3; i++) {
        close(colour.toArray()[i] * bonds.stock.mean[i], wall[i] * 0.5, 0.004)
        close(pointing.joint.toArray()[i], mortar[i] * 0.5, 0.004)
      }
    },
  })
  assert.equal(seen, 1)
})

test('Distant walls mix the measured area of each bond in linear light before the ground stain', () => {
  const body = new T.Color('#a37053')
  const joint = new T.Color('#d3c7b6')
  for (const [name, bond] of Object.entries(bonds)) {
    const [r, g, b] = bond.mean
    const base = body.clone().multiply(new T.Color(r, g, b))
    assert.deepEqual(representative(name, body), base.toArray())
    const expected = base.lerp(joint, bond.coverage)
    // The midpoint of the street-level fade has a light factor of 0.74.
    const middle = 0.45 - 0.18 * expected.r
    for (const variation of [0, 1]) {
      const pointing = { joint, variation }
      for (const [height, light] of [
        [-1, 0.48],
        [middle, 0.74],
        [2, 1],
      ]) {
        const rgb = representative(name, body, pointing, true, height)
        rgb.forEach((v, i) => close(v, expected.toArray()[i] * light))
      }
      assert.deepEqual(representative(name, body, pointing, false, -1), expected.toArray())
    }
  }
})
