import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { portableBuilding } from '../../client/src/export/portable'
import { Kit } from '../../client/src/three/kit'
import { bonds } from '../../client/src/three/masonry'
import { coat, panel } from '../../client/src/three/regional/homeFinish'
import { representative } from '../../tools/materials/representative'

function mockMaps(t: TestContext) {
  t.mock.method(T.TextureLoader.prototype, 'load', (file: string) => {
    const map = new T.Texture()
    // Public source, prepared build and a failed image load.
    if (!file.includes('libraryBrick')) {
      const src = file.includes('courtBrick') ? '/assets/scene-courtBrick-diff-1234.webp' : file
      map.image = { src } as HTMLImageElement
    }
    return map
  })
}

function close(actual: T.Color, target: number[], tolerance = 0.002) {
  actual.toArray().forEach((channel, i) => assert(Math.abs(channel - target[i]) < tolerance))
}

test('Both export modes keep the brick tint and mortar without embedding generated images as CC0 scans', async (t) => {
  mockMaps(t)
  const body = new T.Color('#d9cfbf')
  const joint = new T.Color('#aaa098')
  for (const name of Object.keys(bonds)) {
    const k = new Kit('building')
    const plain = name + ':#d9cfbf'
    const pointed = plain + ':#aaa098:0.4'
    k.box(0, 1, 0, 6, 2, 0.1, plain)
    k.box(10, 1, 0, 6, 2, 0.1, pointed)
    k.tri([0, 3, 0], [2, 3, 0], [0, 5, 0], pointed, undefined, [0.6, 0.6, 0.6])
    const source = k.finish()
    const ordinary = representative(name, body, undefined, true)
    const graded = representative(name, body, { joint, variation: 0.4 })
    for (const split of [false, true]) {
      const { root, warnings } = await portableBuilding(source, split)
      assert.equal(root.children.length, split ? 3 : 2)
      assert.equal(warnings.length, 1)
      assert.match(warnings[0], /CamWalk procedural/)
      for (const mesh of root.children) {
        assert(mesh instanceof T.Mesh)
        const { material, geometry } = mesh
        assert.equal(material.map, null)
        assert.equal(material.name, 'camwalk:' + name)
        assert.equal(material.userData.credit.license, 'Apache-2.0')
        const { position, color, uv } = geometry.attributes
        assert.equal(!!color, !split)
        for (let i = 0; i < position.count; i++) {
          const expected =
            position.getY(i) >= 3 ? graded.map((x) => x * 0.6) : position.getX(i) > 5 ? graded : ordinary
          close(split ? material.color : new T.Color().fromBufferAttribute(color, i), expected)
        }
        // Front face of a six-metre box, including an ungraded neighbour.
        if (position.count >= 24) {
          const span = Math.abs(uv.getX(16) - uv.getX(17))
          assert.ok(Math.abs(span - (name === 'brick' ? 2 : 3)) < 1e-6, `Unexpected UV span ${span}`)
        }
      }
    }
  }
})

test('irregular rubble retains bright stone tints without embedding the rectangular joint pattern', async (t) => {
  mockMaps(t)
  const k = new Kit('building')
  const stone = 'roughRubble:#fff8da'
  k.box(0, 1, 0, 2, 2, 0.1, stone)
  k.tri([0, 3, 0], [2, 3, 0], [0, 5, 0], stone, undefined, [1.83, 1.83, 1.83])
  const source = k.finish()
  const tint = new T.Color('#fff8da')
  const block = representative('roughRubble', tint, undefined, true)
  const face = representative('roughRubble', tint.clone().multiplyScalar(1.83))
  for (const split of [false, true]) {
    const { root, warnings } = await portableBuilding(source, split)
    assert.equal(root.children.length, 2)
    assert.match(warnings.join(' '), /Irregular rubble/)
    for (const mesh of root.children) {
      assert(mesh instanceof T.Mesh)
      assert.equal(mesh.material.name, 'camwalk:roughRubble')
      assert.equal(mesh.material.map, null)
      const { position, color } = mesh.geometry.attributes
      const actual = split ? mesh.material.color : new T.Color().fromBufferAttribute(color, 0)
      close(actual, position.getY(0) >= 3 ? face : block)
    }
  }
})

test('direct Kit roof faces preserve the finish colour without baking in dark asphalt', async (t) => {
  mockMaps(t)
  const k = new Kit('building')
  const roofs = ['plainClay', 'agedClay', 'mossyClay', 'concreteTile']
  for (const name of roofs) {
    k.tri([0, 0, 0], [2, 0, 0], [0, 1, 2], name + ':#ad6758')
  }
  const { root, warnings } = await portableBuilding(k.finish())
  assert.equal(root.children.length, roofs.length)
  assert.match(warnings.join(' '), /roof tiles/)
  for (const mesh of root.children) {
    assert(mesh instanceof T.Mesh)
    assert.equal(mesh.material.map, null)
    const colour = new T.Color().fromBufferAttribute(mesh.geometry.attributes.color, 0)
    close(colour, representative(mesh.material.name.slice('camwalk:'.length), new T.Color('#ad6758')))
  }
})

test('Pale home-plan masonry and granite preserve their linear surface colours in an editing copy', async (t) => {
  mockMaps(t)
  const k = new Kit('building')
  panel(k, 0, 1, 0, 2, 0, coat('gault:#efdebd:#968679:0.5'))
  k.tri([0, 0, 0], [2, 0, 0], [0, 0, 2], 'setts:#efeded')
  const { root } = await portableBuilding(k.finish())
  assert.equal(root.children.length, 2)
  const gault = new T.Color('#efdebd').lerp(new T.Color('#968679'), bonds.stock.coverage)
  for (const mesh of root.children) {
    assert(mesh instanceof T.Mesh)
    assert.equal(mesh.material.map, null)
    assert.equal(mesh.material.userData.credit.creator, 'CamWalk contributors')
    const colour = new T.Color().fromBufferAttribute(mesh.geometry.attributes.color, 0)
    if (mesh.material.name === 'camwalk:stock') close(colour, gault.toArray(), 0.006)
    else close(colour, representative('setts', new T.Color('#efeded')))
  }
})
