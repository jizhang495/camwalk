import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ShapeUtils, Vector2 } from 'three'
import { region } from '../../client/src/geo/region'
import { paveEddingtonSquare } from '../../client/src/three/regional/eddington'
import { signedArea, surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'

test('Mixed flag courses replace the east end of Market Square without raising or doubling the ground', () => {
  const square = region.roads.find((f) => f.id === 'w501347148')!
  const area = Math.abs(ShapeUtils.area(square.points.map((p) => new Vector2(...p))))
  for (const near of [true, false]) {
    const ground = surfaceBuilder()
    const tints = new Set<string>()
    let covered = 0,
      faces = 0
    paveEddingtonSquare(
      {
        tri(a, b, c, finish, uv) {
          const size = signedArea(a, b, c)
          assert.ok(size >= 0.02, 'Upward and large enough for dry foot contact')
          assert.ok([a, b, c].every((p) => p[1] === -0.034))
          assert.ok(uv && uv.flat().every(Number.isFinite))
          assert.match(finish, /^flags:/)
          tints.add(finish)
          ground.add(a, b, c)
          covered += size / 2
          faces++
        },
        later: near
          ? (paint) => {
              const rows = paint()
              if (rows) while (!rows.next().done) continue
            }
          : undefined,
      },
      square
    )
    assert.ok(Math.abs(covered - area) < 1e-6)
    assert.ok(near ? tints.size >= 3 : tints.size === 1)
    assert.ok(near ? faces < 2500 : faces < 20)
    const surface = ground.finish()
    // Walk across all six widths and out onto the uninterrupted field.
    for (let z = -1577; z > -1591; z -= 0.04)
      assert.ok(Math.abs(surfaceHeight(surface, -2024.45, z, -1) + 0.034) < 1e-5)
  }
})
