import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import cape from '../../client/src/three/blocks/w4195927'
import { occupies } from '../../client/src/three/streetPlan'

test('the west office wall clears the CAPE pool and the view across it to W048-A', () => {
  const site = region.buildings.find((b) => b.id === cape.id)!
  const pool = region.water.find((w) => w.id === 'w161871537')!
  const office = cape.shell!(site)
  for (const [x, z] of pool.points) {
    assert.ok(occupies(x, z, site), 'the pond remains inside the protected footprint')
    assert.ok(!occupies(x, z, office), 'the glazed wall sits behind the water')
  }

  // Trace the original 2024 Geograph sightline to the mapped doorway.
  const x = -1670.95
  const z = -710
  for (let i = 1; i <= 100; i++)
    assert.ok(!occupies(x + ((-1709.564 - x) * i) / 100, z + ((-700.317 - z) * i) / 100, office))
  assert.ok(occupies(x + 0.4, z, office), 'the entrance wall is still present')
  assert.ok(!occupies(x - 0.8, z, site, 0.33), 'the doorstep remains clear')
})
