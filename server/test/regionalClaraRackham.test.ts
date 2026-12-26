import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { build, Kit } from '../../client/src/three/kit'
import { beds, before, chargerOut, width } from '../../client/src/three/regional/claraFrontsPlan'
import { placeGuards } from '../../client/src/three/regional/places'
import east from '../../client/src/three/regional/places/claraRackhamEast'
import eastPlan, {
  bricks,
  chargers,
  fronts,
  gardens,
} from '../../client/src/three/regional/places/plans/claraRackhamEast'
import southPlan, {
  fronts as southFronts,
  gardens as southGardens,
} from '../../client/src/three/regional/places/plans/claraRackhamSouth'
import south from '../../client/src/three/regional/places/claraRackhamSouth'
import { roadWidth } from '../../client/src/three/roadPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

test('The ground before the houses of Clara Rackham Street fills its bounds and stays light', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [place, { bounds }] of [
    [east, eastPlan],
    [south, southPlan],
  ] as const) {
    let triangles = 0
    const { tri } = Kit.prototype
    const count = t.mock.method(Kit.prototype, 'tri', function (this: Kit, ...args: Parameters<Kit['tri']>) {
      assert.ok(args.slice(0, 3).flat().every(Number.isFinite), 'broken face of ' + args[3])
      triangles++
      return tri.apply(this, args)
    })
    const { min, max } = new T.Box3().setFromObject(
      build((k) => {
        for (const _ of place.paint(k)) continue
      })
    )
    count.mock.restore()
    const gaps = [min.x - bounds[0], min.z - bounds[1], bounds[2] - max.x, bounds[3] - max.z]
    assert.ok(
      gaps.every((g) => g >= 0 && g < 4),
      [min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join(', ')
    )
    assert.ok(triangles < 30000, triangles + ' triangles')
  }
})

test('Beds, chargers, sheds and the brick wall stop a walker, and every way past them is open', () => {
  for (const f of [...fronts, ...southFronts]) {
    for (const [a, b, out = 0] of beds(f))
      assert.ok(!streetClear(...before(f, (a + b) / 2, out + 0.8), 0.2), f[0])
    // Two metres out from the middle of the way to the door.
    const u = f[5] === 'L' ? 2.4 : width(f) - 2.4
    if (!/^(1|19|21|53)$/.test(f[0]) && !/^(59|6.)$/.test(f[0]))
      assert.ok(streetClear(...before(f, u, 0.5), 0.33), 'door of ' + f[0])
  }
  for (const f of chargers) assert.ok(!streetClear(...before(f, width(f), chargerOut + 0.1), 0.2), f[0])
  for (const [f, end] of [...gardens, ...southGardens])
    assert.ok(!streetClear(...before(f, f[5] === 'L' ? width(f) - 1 : 1, 0.8 - end), 0.2), 'shed of ' + f[0])
  for (const [[x, z], [X, Z]] of bricks) assert.ok(!streetClear((x + X) / 2, (z + Z) / 2, 0.2))

  const guards = placeGuards.filter(({ id }) => id.startsWith('claraRackham'))
  for (const f of region.roads) {
    const half = roadWidth(f) / 2 - 0.1
    for (let i = 1; i < f.points.length; i++) {
      const [[x, z], [X, Z]] = [f.points[i - 1], f.points[i]]
      const d = Math.hypot(X - x, Z - z)
      if (Math.min(x, X) > 2030 || Math.max(x, X) < 1820 || Math.min(z, Z) > 270 || Math.max(z, Z) < 30)
        continue
      for (let s = 0.25; s < d; s += 0.5)
        for (const r of [-half, 0, half]) {
          const at: Vec2 = [x + ((X - x) * s - (Z - z) * r) / d, z + ((Z - z) * s + (X - x) * r) / d]
          for (const g of guards) assert.ok(!occupies(...at, g), `${g.id} stands in ${f.id} at ${at}`)
        }
    }
  }
})
