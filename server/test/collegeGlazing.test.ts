import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collegeGlazing, foldedPane } from '../../client/src/three/blocks/collegeGlazing'
import type { Kit } from '../../client/src/three/kit'

test('College glazing fills the reveal in the walk and the building export', () => {
  const examples: Parameters<typeof collegeGlazing>[6][] = [
    { style: 'leaded', seed: 1, cols: 3, rows: 7, skyRows: 2 },
    { style: 'sash', seed: 1, curtain: 'drawn' },
    { style: 'sash', seed: 2, curtain: 'parted', rail: 0.6 },
    { style: 'sash', seed: 3, curtain: 'none', rail: 0 },
  ]
  for (const scope of ['district', 'building'] as const)
    for (const example of examples) {
      const glazing = new Map<number, number>()
      const k: Pick<Kit, 'scope' | 'tri'> = {
        scope,
        tri(a, b, c, tint, _uv, shade) {
          if (scope === 'building') assert.equal(shade, undefined)
          const area = ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2
          assert.ok(area > 0, 'faces the street')
          for (const [x, y] of [a, b, c]) assert.ok(Math.abs(x - 2) <= 0.500001 && Math.abs(y - 3) <= 1.000001)
          if (!tint.startsWith('glass:')) return
          assert.ok(a[2] <= -0.1, 'stays behind the joinery')
          glazing.set(a[2], (glazing.get(a[2]) ?? 0) + area)
        },
      }
      collegeGlazing(k as Kit, 2, 3, -0.1, 1, 2, example)
      assert.ok(
        Math.abs(Math.max(...glazing.values()) - 2) < 1e-6,
        'one complete pane even behind parted curtains'
      )
    }
})

test('A single curtain fits its pane with reflective glass or a matte display backing', () => {
  for (const scope of ['district', 'building'] as const)
    for (const finish of [undefined, 'matte:#cac6b8']) {
      let triangles = 0,
        area = 0
      const k: Pick<Kit, 'scope' | 'tri'> = {
        scope,
        tri(a, b, c, tint, _uv, shade) {
          assert.equal(tint, finish ?? 'glass:#e5e1ce')
          assert.equal(!!shade, scope === 'district')
          for (const [x, y, z] of [a, b, c]) {
            assert.ok(x >= 0.25 - 1e-6 && x <= 0.9 + 1e-6 && Math.abs(y - 2) <= 0.5)
            assert.equal(z, -0.1)
          }
          triangles++
          area += ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2
        },
      }
      foldedPane(k as Kit, 0.25, 2, -0.1, 0.65, 1, finish)
      assert.equal(triangles, scope === 'district' ? 20 : 2)
      assert.ok(Math.abs(area - 0.65) < 1e-6)
    }
})
