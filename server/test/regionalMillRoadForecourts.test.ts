import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import millRoad from '../../client/src/three/regional/places/millRoadForecourts'
import romsey from '../../client/src/three/regional/places/romseyMillRoad'
import { signedArea, surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { Faces } from './homeChecks'

test('The Mill Road shop forecourts support walkers on both sides of the road', () => {
  const paving = surfaceBuilder()
  const k = new Kit()
  k.tri = (a, b, c) => {
    assert.ok(signedArea(a, b, c) > 0)
    paving.add(a, b, c)
    // At junctions the adjoining pavement can cover part of the apron.
    const x = (a[0] + b[0] + c[0]) / 3
    const z = (a[2] + b[2] + c[2]) / 3
    const height = terrainHeight(x, z) + (a[1] + b[1] + c[1]) / 3
    assert.ok(walkHeight(x, z) >= height - 0.001, `Unsupported tarmac at ${x}, ${z}`)
  }
  for (const _ of millRoad.paint(k)) continue
  const surface = paving.finish()
  // Check each parade away from the public flags and their edge overlap.
  for (const [x, z] of [
    [1758, 660],
    [1869, 704],
    [1791.5, 687],
    [1820, 700],
    [1862.1, 713.6],
  ]) {
    const y = surfaceHeight(surface, x, z, 0)
    assert.ok(y > 0.02, `Missing raised paving at ${x}, ${z}`)
    const feet = walkHeight(x, z)
    assert.ok(streetClear(x, z, 0.32, false, feet))
    assert.ok(Math.abs(feet - terrainHeight(x, z) - y) < 0.001, `Wrong height at ${x}, ${z}`)
  }
})

test('Both entrances at 163–167 Mill Road open onto the shop forecourt', () => {
  const site = region.buildings.find((b) => b.id === 'w133641315')!
  const k = new Faces()
  let doors = 0
  k.box = (x, _, z, width, height, depth, tint) => {
    // The projecting stone sills of the two glazed entrances.
    if (tint !== 'stone:#ac9d83' || width < 1 || height > 0.1 || depth < 0.25) return
    const m = k.base.elements
    const out = z + depth / 2 + 0.32
    const u = m[12] + m[0] * x + m[8] * out
    const v = m[14] + m[2] * x + m[10] * out
    const feet = walkHeight(u, v)
    assert.ok(streetClear(u, v, 0.32, false, feet), `Blocked entrance at ${u}, ${v}`)
    assert.ok(feet - terrainHeight(u, v) > 0.02, `Door faces away from Mill Road at ${u}, ${v}`)
    doors++
  }
  romsey.homes.w133641315(k as unknown as Kit, site)
  assert.equal(doors, 2)
})
