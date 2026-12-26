import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import { build, Kit } from '../../client/src/three/kit'
import { homePaths } from '../../client/src/three/regional/homePlan'
import { placeGuards } from '../../client/src/three/regional/places'
import bend from '../../client/src/three/regional/places/cromwellBend'
import east from '../../client/src/three/regional/places/cromwellEast'
import west from '../../client/src/three/regional/places/cromwellWest'
import bendPlan from '../../client/src/three/regional/places/plans/cromwellBend'
import eastPlan, { stores as eastStores } from '../../client/src/three/regional/places/plans/cromwellEast'
import westPlan, { stores as westStores } from '../../client/src/three/regional/places/plans/cromwellWest'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const places = [
  [east, eastPlan],
  [west, westPlan],
  [bend, bendPlan],
] as const

test('The gardens behind Cromwell Road fill their bounds and stay light', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [place, { bounds }] of places) {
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
    assert.ok(triangles < 40000, triangles + ' triangles')
  }
})

test('Garages and boards stop a walker, and the lanes and front paths past them are open', () => {
  for (const { at } of [...eastStores, ...westStores]) assert.ok(!streetClear(...at, 0.2), 'store at ' + at)
  const guards = placeGuards.filter(({ id }) => /^cromwell(East|West|Bend)-/.test(id))
  assert.ok(guards.length > 30, guards.length + ' guards')
  const shut = (x: number, z: number) => guards.find((g) => occupies(x, z, g))?.id
  for (const [, { bounds: b }] of places) {
    const box = { west: b[0], north: b[1], east: b[2], south: b[3] }
    const inside = (x: number, z: number) => x > b[0] && x < b[2] && z > b[1] && z < b[3]
    const ways = region.roads.map((f) => ({
      id: f.id,
      points: f.points,
      half: Math.min(roadWidth(f) / 2 - 0.1, 1.2),
    }))
    const paths = homePaths(box).map((points, i) => ({ id: 'front path ' + i, points, half: 0.3 }))
    for (const { id, points, half } of [...ways, ...paths])
      for (let i = 1; i < points.length; i++) {
        const [[x, z], [X, Z]] = [points[i - 1], points[i]],
          long = Math.hypot(X - x, Z - z)
        for (let s = 0; s <= long; s += 0.5) {
          for (const r of [-half, 0, half]) {
            const [a, c] = [x + ((X - x) * s - (Z - z) * r) / long, z + ((Z - z) * s + (X - x) * r) / long]
            if (long && inside(a, c))
              assert.equal(shut(a, c), undefined, `${id} at ${a.toFixed(1)}, ${c.toFixed(1)}`)
          }
        }
      }
  }
})

test('Trees stand off the carriageways', () => {
  for (const [, { trees }] of places)
    for (const [x, z] of trees)
      for (const f of region.roads) {
        const off = Math.sqrt(Math.min(...f.points.slice(1).map((p, i) => nearest(x, z, f.points[i], p))))
        assert.ok(off > roadWidth(f) / 2 + 0.2, `${x}, ${z} on ${f.id}`)
      }
})
