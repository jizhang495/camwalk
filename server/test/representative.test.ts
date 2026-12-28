import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Color } from 'three'
import { rooms } from '../../client/src/three/materials'
import { skyline } from '../../client/src/three/textureURL'
import { representative } from '../../tools/materials/representative'

test('Photographic walls use cropped stone and glazing colours even under a white Kit tint', () => {
  const white = new Color(0xffffff)
  for (const finish of [...Object.keys(skyline), 'guild']) {
    const mean = representative(finish, white)
    assert(
      mean.every((c) => c > 0.08 && c < 0.5),
      finish
    )
    const tint = new Color('#fffaf3')
    const tinted = representative(finish, tint)
    assert.deepEqual(tinted, new Color(...mean).multiply(tint).toArray())
  }
  // The large crop of Senate House is warm ashlar, while the sky above
  // its cornice gives the uncropped photograph a blue cast.
  const [r, g, b] = representative('senate', white)
  assert(r > g && g > b)
  assert.deepEqual(representative('matte', white), [1, 1, 1])
})

test('Every shared shop interior has a diffuse estimate without loading a panorama', () => {
  const white = new Color(0xffffff)
  for (const finish of rooms.keys()) {
    const mean = representative(finish, white, undefined, true)
    assert(
      mean.every((c) => c > 0 && c < 0.43),
      finish
    )
    assert.deepEqual(mean, representative(finish, white))
  }
})

test('the skyline includes ground weathering once on instanced finishes and honours painted targets', () => {
  const target = new Color('#e4dfdc')
  for (const name of ['render', 'honedStone', 'castConcrete', 'concreteBlock', 'paintedStock']) {
    assert.deepEqual(representative(name, target, undefined, true, 0.35), target.toArray())
    assert.deepEqual(
      representative(name, target, undefined, true, 0),
      target.clone().multiplyScalar(0.8).toArray()
    )
    assert.deepEqual(representative(name, target, undefined, false, 0), target.toArray())
  }
  for (const name of ['stone', 'portland', 'plaster']) {
    const foot = representative(name, target, undefined, true, 0)
    const wall = representative(name, target, undefined, true, 2)
    assert.ok(foot.every((v, i) => v / wall[i] > 0.47 && v / wall[i] < 0.56))
  }
  assert.deepEqual(representative('glass', target, undefined, true, 0), representative('glass', target))
})
