import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ImageLoader, PerspectiveCamera, Scene, type WebGLRenderer } from 'three'
import { beginUploads, endUploads } from '../../client/src/three/firstUpload'
import { loadScan } from '../../client/src/three/scanPreview'
import { beginTextureDetail, onScanLoad, updateTextureDetail } from '../../client/src/three/textureDetail'

test('late opening scans keep their previews and replace at most four per draw', (t) => {
  const gl = {} as WebGLRenderer
  const frame = { gl, camera: new PerspectiveCamera(), scene: new Scene() }
  const stop = beginTextureDetail()
  t.after(stop)
  t.after(beginUploads(gl))
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'ImageData')
  Object.defineProperty(globalThis, 'ImageData', { value: class {}, configurable: true })
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'ImageData', previous)
    else Reflect.deleteProperty(globalThis, 'ImageData')
  })

  const loaded: (() => void)[] = []
  t.mock.method(ImageLoader.prototype, 'load', (...[url, accept]: Parameters<ImageLoader['load']>) => {
    const image = { src: url } as HTMLImageElement
    loaded.push(() => accept!(image))
    return image
  })
  const request = (i: number) => {
    const file = '/materials/' + i + (i % 2 ? '-normal.jpg' : '-rough.jpg')
    return loadScan(file, file)
  }
  const maps = Array.from({ length: 15 }, (_, i) => request(i))
  const completed = () => maps.filter((map) => map.version === 2).length
  let disposals = 0
  for (const map of maps) map.addEventListener('dispose', () => disposals++)
  loaded[0]()
  assert.equal(completed(), 1)
  const colour = () => {}
  assert.equal(onScanLoad('/materials/asphalt-diff.jpg', colour), colour)
  endUploads(gl)
  for (const finish of loaded.slice(1)) finish()
  assert.equal(loaded.length, 15)
  assert.equal(completed(), 1)
  assert.ok(maps[1].image instanceof ImageData)

  // A newly seen surface can resolve while the first street drains.
  const visiting = request(15)
  loaded[15]()
  assert.equal(visiting.version, 2)
  for (const expected of [5, 9, 13]) {
    updateTextureDetail(frame)
    assert.equal(completed(), expected)
    assert.equal(disposals, expected)
  }
  stop()
  assert.equal(completed(), 15)
  assert.equal(disposals, 15)
  for (const [i, map] of maps.entries()) assert.ok(map.image.src.startsWith('/materials/' + i + '-'))
})
