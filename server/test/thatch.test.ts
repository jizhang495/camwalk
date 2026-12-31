import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { finish } from '../../client/src/export/materials/finish'
import { surface } from '../../client/src/three/materials'
import { representative } from '../../tools/materials/representative'

test('Thatched slopes share short grain, unbiased normals and the same tint at distance and export', (t) => {
  const roof = surface('thatch')
  const ridge = surface('thatch')
  assert.ok(roof instanceof T.MeshStandardMaterial && ridge instanceof T.MeshStandardMaterial)
  const map = roof.normalMap
  assert.ok(map instanceof T.DataTexture)
  t.after(() => {
    roof.dispose()
    ridge.dispose()
    map.dispose()
  })
  assert.equal(ridge.normalMap, map)
  assert.equal(map.wrapS, T.RepeatWrapping)
  assert.equal(map.wrapT, T.RepeatWrapping)
  assert.ok(map.generateMipmaps)
  const { data, width, height } = map.image
  assert.ok(data instanceof Uint8Array)
  const n = width * height
  let across = 0,
    up = 0
  const mean = [0, 0, 0, 0]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = 4 * (y * width + x)
      for (let c = 0; c < 4; c++) mean[c] += (data[i + c] / 127.5 - 1) / n
      across += Math.abs(data[i + 3] - data[4 * (y * width + ((x + 1) % width)) + 3])
      up += Math.abs(data[i + 3] - data[4 * (((y + 1) % height) * width + x) + 3])
    }
  }
  assert.ok(up > 0 && across > up, 'short straw ends run up the slope')
  assert.ok(Math.hypot(mean[0], mean[1]) < 0.01 && mean[2] > 0)
  assert.ok(Math.abs(mean[3]) < 0.01, 'grain must not darken or bleach the painted roof')

  roof.name = 'thatch'
  roof.color.set('#887c6c')
  const { material, tint } = finish(roof, false, new Map(), new Set())
  assert.deepEqual(tint.toArray(), representative(roof.name, roof.color))
  assert.equal(material.name, 'camwalk:thatch')
  material.dispose()
})
