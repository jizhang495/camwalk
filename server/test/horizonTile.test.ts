import assert from 'node:assert/strict'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { MeshBasicMaterial, Vector3 } from 'three'
import { decodeTile, maxTileBytes, tileFormat } from '../../client/src/three/horizonTile'
import { TileEncoder } from '../../tools/horizon/encode'
import type { Point, RGB } from '../../tools/horizon/types'

function inflate(encoder: TileEncoder) {
  return new Uint8Array(gunzipSync(encoder.finish().bytes)).buffer
}

const a: Point = [-543.217, -0.022, 203.122]
const b: Point = [-543.217, 5, 203.122]
const c: Point = [-542, -0.022, 203.122]
const brick: RGB = [0.4, 0.25, 0.13]
const stone: RGB = [0.8, 0.7, 0.6]

test('leaf cutouts only draw visible tree ranges and keep a single material for buildings and ground', () => {
  const source = new TileEncoder()
  for (const owner of ['tree:0,0', 'block:1,0', 'tree:0,1', 'land']) source.sink(owner)(a, b, c, brick)
  const tile = decodeTile(inflate(source), new MeshBasicMaterial(), new MeshBasicMaterial())
  const ranges = () => tile.mesh.geometry.groups.map((g) => [g.start, g.count, g.materialIndex])
  tile.update(() => false)
  assert.deepEqual(ranges(), [
    [0, 6, 0],
    [6, 6, 1],
  ])
  // A shift in projected foliage detail must not upload the indices again.
  const up = tile.mesh.geometry.index!.version
  tile.update(() => false, false)
  assert.deepEqual(ranges(), [[0, 12, 0]])
  tile.update(() => false, true)
  assert.deepEqual(ranges(), [
    [0, 6, 0],
    [6, 6, 1],
  ])
  assert.equal(tile.mesh.geometry.index!.version, up)
  tile.update((key) => key.startsWith('tree:'))
  assert.deepEqual(ranges(), [[0, 6, 0]])
  tile.update((key) => !key.startsWith('tree:'))
  assert.deepEqual(ranges(), [[0, 6, 1]])
  tile.update(() => true)
  assert.deepEqual(ranges(), [])
  assert.equal(tile.mesh.visible, false)
  tile.dispose()
})

test('a crown can share its vertex gradient across faces without extra attributes', () => {
  const source = new TileEncoder()
  const middle: RGB = [0.1, 0.12, 0.06]
  const leaf = source.sink('tree:0,0')
  leaf(a, b, c, brick, middle, stone)
  leaf(b, [-542, 5, 203.122], c, middle, brick, stone)
  const tile = decodeTile(inflate(source), new MeshBasicMaterial())
  const colour = tile.mesh.geometry.getAttribute('color')
  assert.equal(colour.count, 4)
  for (const [i, tint] of [brick, middle, stone, brick].entries()) {
    const got = new Vector3().fromBufferAttribute(colour, i)
    assert(got.distanceTo(new Vector3(...tint)) < 1 / 255)
  }
  tile.dispose()
})

test('tile quantises world metres and linear colour, retaining hard colour boundaries and winding', () => {
  const source = new TileEncoder()
  source.sink('block:0,1')(a, b, c, brick)
  source.sink('mary')(a, b, c, stone)
  source.sink('block:0,1')(b, [-542, 5, 203.122], c, brick)
  source.sink('collapsed')([0, 0, 0], [0.002, 0, 0], [2, 1, 0], brick)
  assert.equal(source.triangles, 3)
  const out = source.finish()
  assert.deepEqual(out, source.finish())
  assert.deepEqual(out.bounds, [-543.22, -0.02, 203.12, -542, 5, 203.12])

  const material = new MeshBasicMaterial()
  const data = inflate(source)
  const tile = decodeTile(data, material)
  const { mesh } = tile
  const geometry = mesh.geometry
  const position = geometry.getAttribute('position')
  const colour = geometry.getAttribute('color')
  assert.equal(position.count, 7)
  assert.equal(position.array.buffer, data)
  assert.equal(colour.array.buffer, data)
  assert.ok(colour.normalized)
  assert.ok(
    new Vector3()
      .fromBufferAttribute(position, 0)
      .applyMatrix4(mesh.matrix)
      .distanceTo(new Vector3(...a)) < 0.01
  )
  assert.ok(Math.abs(colour.getY(0) - brick[1]) <= 0.5 / 255)
  assert.equal(colour.getX(3), stone[0])
  assert.deepEqual(geometry.index!.array, new Uint16Array([0, 1, 2, 1, 6, 2, 3, 4, 5]))
  assert.equal(tile.bytes, data.byteLength + 2 * 9 * 2 + 7 * 9)
  let disposed = 0
  geometry.addEventListener('dispose', () => disposed++)
  material.addEventListener('dispose', () => assert.fail('shared material disposed'))
  tile.dispose()
  assert.equal(disposed, 1)
})

test('one draw per tile, no index uploads until an owner changes coverage', () => {
  const source = new TileEncoder()
  source.sink('tree:0,-1')(a, b, c, brick)
  source.sink('0,-1')(a, b, c, stone)
  const tile = decodeTile(inflate(source), new MeshBasicMaterial())
  const { geometry } = tile.mesh
  const index = geometry.index!
  const active = () => Array.from(index.array.slice(0, geometry.drawRange.count))
  tile.update(() => false)
  assert.equal(index.version, 0)
  assert.deepEqual(active(), [0, 1, 2, 3, 4, 5])
  tile.update((key) => key === 'tree:0,-1')
  assert.deepEqual(active(), [3, 4, 5])
  assert.equal(index.version, 1)
  tile.update((key) => key === 'tree:0,-1')
  assert.equal(index.version, 1)
  tile.update(() => true)
  assert.equal(index.version, 1)
  assert.equal(tile.mesh.visible, false)
  assert.deepEqual(active(), [])
  tile.update((key) => key === '0,-1')
  assert.equal(tile.mesh.visible, true)
  assert.deepEqual(active(), [0, 1, 2])
  tile.update(() => false)
  assert.deepEqual(active(), [0, 1, 2, 3, 4, 5])
  assert.equal(index.version, 3)
  tile.dispose()
})

test('tile rejects corrupt payloads, out-of-range indices and malformed owner runs', () => {
  const source = new TileEncoder()
  source.sink('town')(a, b, c, brick)
  source.sink('mary')(b, a, c, brick)
  const data = inflate(source)
  const material = new MeshBasicMaterial()
  const decode = (input: ArrayBuffer) => decodeTile(input, material)
  assert.throws(() => decode(new ArrayBuffer(maxTileBytes + 1)))
  assert.throws(() => decode(data.slice(0, -1)))
  assert.throws(() => decode(data.slice(0, tileFormat.header + 4)))
  for (const [offset, value] of [
    [0, tileFormat.magic + 1],
    [4, 0xffffffff],
    [8, 0xffffffff],
    [12, tileFormat.owners + 1],
    [16, tileFormat.extent + 1],
    [tileFormat.header, 4],
    [tileFormat.header + 9, 3],
    [tileFormat.header + 9 + 5, new DataView(data).getUint32(tileFormat.header + 5, true)],
    [data.byteLength - 4, 3],
  ]) {
    const broken = data.slice(0)
    new DataView(broken).setUint32(offset, value, true)
    assert.throws(() => decode(broken), /Invalid horizon tile/)
  }
})

test('tile encoder guards empty, nonfinite and oversized geometry', () => {
  const source = new TileEncoder()
  const add = source.sink('kings')
  add([0, 0, 0], [1, 1, 1], [2, 2, 2], brick)
  assert.equal(source.triangles, 0)
  assert.throws(() => source.finish(), /Empty/)
  assert.throws(() => add([NaN, 0, 0], b, c, brick), /coordinate/)
  assert.throws(() => add(a, b, c, [0, Infinity, 0]), /colour/)
  add([0, 0, 0], [0, 1, 0], [655.36, 1, 0], brick)
  assert.throws(() => source.finish(), /exceeds/)
})

test('CWH2 checks reconstructed indices and coordinates, including wrapped negative deltas', () => {
  const source = new TileEncoder()
  source.sink('mary')([9999.5, 1, 0], [9999.8, 0, 0], [10000, 1, 0], brick)
  const data = inflate(source)
  const material = new MeshBasicMaterial()
  // 28-byte header + 9-byte owner entry, then padding to a four-byte boundary.
  const xyz = (buffer: ArrayBuffer) => new Uint16Array(buffer, 40, 9)
  const indices = (buffer: ArrayBuffer) => new Uint16Array(buffer, buffer.byteLength - 6, 3)
  assert.equal(new DataView(data).getUint32(0, true), 0x32485743)
  assert.deepEqual([...xyz(data)], [0, 100, 0, 30, 65436, 0, 20, 100, 0])
  assert.deepEqual([...indices(data)], [0, 1, 1])

  const badIndex = data.slice(0)
  indices(badIndex)[2] = 2 // delta is in range but resolves to vertex 3
  assert.throws(() => decodeTile(badIndex, material), /Invalid horizon tile/)
  const badPosition = data.slice(0)
  xyz(badPosition)[6] = 21 // x would resolve to 10000.01 m
  assert.throws(() => decodeTile(badPosition, material), /Invalid horizon tile/)

  const tile = decodeTile(data, material)
  assert.deepEqual([...xyz(data)], [0, 100, 0, 30, 0, 0, 50, 100, 0])
  assert.deepEqual([...indices(data)], [0, 1, 2])
  tile.dispose()

  // Unsupported on-disk formats stay off screen.
  new DataView(data).setUint32(0, 0x31485743, true)
  assert.throws(() => decodeTile(data, material), /Invalid horizon tile/)
})

test('busy tiles promote the WebGL primitive restart index to 32 bits', () => {
  const source = new TileEncoder()
  const add = source.sink('area:1,2')
  for (let i = 0; i < 65535 / 3; i++) {
    const x = i % 200
    const z = Math.floor(i / 200)
    add([x, 0, z], [x, 1, z], [x + 0.5, 1, z], brick)
  }
  const material = new MeshBasicMaterial()
  const small = decodeTile(inflate(source), material)
  assert.ok(small.mesh.geometry.index!.array instanceof Uint16Array)
  small.dispose()
  add([0, 0, 0], [0, 1, 0], [200, 1, 0], brick)
  add([0, 0, 0], [200, 1, 0], [0, 1, 0], brick)
  const big = decodeTile(inflate(source), material)
  assert.ok(big.mesh.geometry.index!.array instanceof Uint32Array)
  assert.deepEqual([...big.mesh.geometry.index!.array.slice(-6)], [0, 1, 65535, 0, 65535, 1])
  big.dispose()
})
