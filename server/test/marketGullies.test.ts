import assert from 'node:assert/strict'
import { test } from 'node:test'
import { city, type Vec2 } from '../../client/src/geo'
import { marketPaving, marketWear } from '../../client/src/three/MarketPaving'

test('Market Square wear follows the three iron grilles and stops at the apron', () => {
  const square = city.plazas.find((f) => f.id === 'r8117433')!
  const corners: Vec2[] = []
  const { apron } = marketPaving(
    {
      tri(a, b, c, tint) {
        if (tint.startsWith('grate:')) for (const p of [a, b, c]) corners.push([p[0], p[2]])
      },
    },
    square
  )
  const field = apron.holes.at(-1)!
  const covered = new Set<Vec2>()
  let channels = 0
  marketWear(([x, z], [u, v], radius, weight) => {
    const length = Math.hypot(u - x, v - z)
    const dx = (u - x) / length,
      dz = (v - z) / length
    const along = ([a, b]: Vec2) => (a - x) * dx + (b - z) * dz
    const across = ([a, b]: Vec2) => (a - x) * dz - (b - z) * dx
    const row = corners.filter((p) => Math.abs(across(p)) < 0.3)
    assert.equal(row.length, 6)
    for (const p of row) {
      assert(Math.abs(Math.abs(across(p)) - 0.18) < 1e-6)
      assert(along(p) > 0 && along(p) < length)
      covered.add(p)
    }
    assert(Math.abs(Math.min(...field.map(along)) + radius) < 1e-6)
    assert(Math.abs(Math.max(...field.map(along)) - length - radius) < 1e-6)
    assert(radius > 0.3 && radius < 1 && weight > 0 && weight < 138)
    channels++
  })
  assert.equal(channels, 3)
  assert.equal(covered.size, corners.length)
})
