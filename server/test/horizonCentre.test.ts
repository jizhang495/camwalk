import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { Color } from 'three'
import { clipTerrainTriangle } from '../../client/src/three/terrainDrape'
import { inCam } from '../../client/src/three/terrainMesh'
import { reduceCentre } from '../../tools/horizon/centre'
import { TileEncoder } from '../../tools/horizon/encode'
import type { Point, RGB } from '../../tools/horizon/types'
import { representative } from '../../tools/materials/representative'

test('Central lawns, carriageways and market paving stay below the near ground and out of the Cam', (t) => {
  const tiles = new Map<string, TileEncoder>()
  const probes = [
    [-165, -40], // King's back lawn
    [4, 5], // King's Parade, on the shifted carriageway
    [108, -151.5], // Market Square, between the two rows of stalls
  ]
  const hits = new Map<number, RGB>()
  let clearance = Infinity
  reduceCentre((a, b, c, colour) => {
    const key = [0, 2].map((axis) => Math.floor((a[axis] + b[axis] + c[axis]) / (3 * 216))).join(',')
    if (!tiles.has(key)) tiles.set(key, new TileEncoder())
    tiles.get(key)!.sink('land')(a, b, c, colour)
    clipTerrainTriangle(a, b, c, (p, q, r) => {
      for (const [x, y, z] of [p, q, r]) clearance = Math.min(clearance, terrainHeight(x, z) - y)
      assert(!inCam((p[0] + q[0] + r[0]) / 3, (p[2] + q[2] + r[2]) / 3))
    })
    for (const [i, [x, z]] of probes.entries()) {
      const edge = (p: Point, q: Point) => (x - p[0]) * (q[2] - p[2]) - (z - p[2]) * (q[0] - p[0])
      const sides = [edge(a, b), edge(b, c), edge(c, a)]
      if (Math.min(...sides) >= 0 || Math.max(...sides) <= 0) hits.set(i, colour)
    }
  })
  let bytes = 0,
    triangles = 0
  for (const tile of tiles.values()) {
    if (!tile.triangles) continue
    bytes += tile.finish().bytes.length
    triangles += tile.triangles
  }
  t.diagnostic(`${triangles} triangles and ${bytes} bytes in isolation, minimum depth ${clearance} m`)
  assert(clearance >= 0.159)
  assert.equal(hits.size, probes.length)
  assert.equal(new Set(hits.values()).size, probes.length)
  assert.deepEqual(hits.get(1), representative('aggregate', new Color('#b8aea2')))
  const [r, g, b] = hits.get(0)!
  assert(g > r && g > b)
  assert(triangles < 10000)
  assert(bytes < 100000)
})
