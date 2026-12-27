import { terrainHeight } from '@camwalk/shared'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { coreRoads } from '../../client/src/three/coreRoads'
import type { Kit } from '../../client/src/three/kit'
import { paradeCovers, paradeWear } from '../../client/src/three/ParadePaving'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { signedArea, surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'
import { drapeTriangle } from '../../client/src/three/terrainDrape'

type Point = [number, number, number]

test('King’s Parade inspection covers sit flush across the lane and both sloping footways', () => {
  // Measure against the rendered road, including surfaces below the walking plane.
  const road = surfaceBuilder()
  coreRoads({
    at() {},
    absolute() {},
    box() {},
    cyl() {},
    ball() {},
    rod() {},
    sign() {},
    groundWall() {},
    tri(a: Point, b: Point, c: Point) {
      if (Math.min(a[2], b[2], c[2]) > -15 || Math.max(a[2], b[2], c[2]) < -120) return
      if (Math.min(a[0], b[0], c[0]) > 19 || Math.max(a[0], b[0], c[0]) < 3) return
      drapeTriangle(a, b, c, road.add)
    },
  } as unknown as Kit)
  const bed = road.finish()
  const level = (x: number, z: number) => surfaceHeight(bed, x, z, -Infinity)
  const lids = surfaceBuilder()
  const kit = {
    tri(a: Point, b: Point, c: Point) {
      assert.ok(signedArea(a, b, c) > 0, 'cover face points up')
      drapeTriangle(a, b, c, (p, q, r) => {
        lids.add(p, q, r)
        for (const [x, y, z] of [p, q, r]) {
          const mm = 1000 * (y - level(x, z))
          assert.ok(mm > 2 && mm < 6.5, `clearance at ${x}, ${z} is ${mm} mm`)
        }
      })
    },
    groundWall(a: Point, b: Point, c: Point, d: Point, material: string) {
      if (!material.startsWith('metal:')) return
      for (const [[x, top, z], foot] of [
        [a, b],
        [d, c],
      ]) {
        const lift = level(x, z) - terrainHeight(x, z)
        assert.ok(foot[1] < lift && Math.abs(top - lift - 0.0025) < 0.0002, `rim at ${x}, ${z}`)
      }
    },
  } as unknown as Kit
  paradeCovers(kit, pavementLift)
  const tops = lids.finish()
  let sites = 0
  paradeWear((a, b) => {
    for (const [x, z] of [a, b]) {
      const rise = surfaceHeight(tops, x, z, -Infinity) - level(x, z)
      assert.ok(Math.abs(rise - 0.004) < 0.0002, `missing lid or infill at ${x}, ${z}`)
    }
    sites++
  })
  assert.equal(sites, 8)
})
