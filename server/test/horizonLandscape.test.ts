import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainGrids, terrainHeight } from '@camwalk/shared'
import { camCutCells, inCam } from '../../client/src/three/terrainMesh'
import { reduceLandscape } from '../../tools/horizon/landscape'
import type { Point } from '../../tools/horizon/types'

const step = terrainGrids[0].step
const origin = (n: number) => Math.floor(n / step) * step

function vertices(left: number, top: number, width: number) {
  const points: Point[] = []
  reduceLandscape(left, top, width, (a, b, c) => points.push(a, b, c))
  return points
}

test('Every coarse square intersecting the Cam stays below the visible river and punt hulls', () => {
  const checked = new Set<string>()
  for (const [x, z] of camCutCells()) {
    const left = origin(x),
      top = origin(z)
    const key = left + ',' + top
    if (checked.has(key)) continue
    const points = vertices(left, top, step)
    assert.equal(points.length, 6)
    assert.ok(
      points.every(([, y]) => y < -0.1),
      'Exposed distant terrain at ' + key
    )
    checked.add(key)
  }
  // Independent controls along the Backs, Mathematical Bridge and Mill Pond.
  for (const [x, z] of [
    [-241, -216],
    [-228, 37],
    [-190, 145],
    [-167.51, 198.865],
    [-129.8, 289],
  ]) {
    assert.ok(inCam(x, z))
    assert.ok(checked.has(origin(x) + ',' + origin(z)))
  }
})

test('Adjacent horizon tiles share the same river corners and retain relief on dry ground', () => {
  // A tile boundary crosses the Cam between King's and Queens'. The last
  // square starts at −224 m on the west tile and ends at −208 m on the east.
  const west = vertices(-432, 0, 216)
  const east = vertices(-216, 0, 216)
  const edge = (points: Point[]) => new Map(points.filter(([x]) => x === -208).map(([, y, z]) => [z, y]))
  const seam = edge(west)
  assert.deepEqual(seam, edge(east))
  assert.ok(seam.get(112)! < -0.1)
  const dry = east.filter(([x, , z]) => x === -176 && (z === 96 || z === 112))
  assert.ok(dry.length > 0)
  for (const [x, y, z] of dry) {
    assert.ok(!inCam(x, z))
    assert.ok(y > 0 && y < terrainHeight(x, z))
  }
  assert.ok(new Set(dry.map(([, y]) => y)).size > 1)
})
