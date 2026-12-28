import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collegeGlazing } from '../../client/src/three/blocks/collegeGlazing'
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
