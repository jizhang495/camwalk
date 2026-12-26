import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { region } from '../../../client/src/geo/region'
import { Kit } from '../../../client/src/three/kit'
import type { Place } from '../../../client/src/three/regional/placePainters'
import { placeGuards } from '../../../client/src/three/regional/places'
import babbage from '../../../client/src/three/regional/places/babbage'
import pond from '../../../client/src/three/regional/places/hauserPond'
import square from '../../../client/src/three/regional/places/hauserSquare'
import { localFootway, roadSection } from '../../../client/src/three/regional/roadSection'
import { occupies, streetClear } from '../../../client/src/three/streetPlan'
import { surfaceBuilder, surfaceHeight } from '../../../client/src/three/surfaceIndex'
import { walkHeight } from '../../../client/src/three/walkHeight'

// Use the same triangle interpolation as the draped ground, including
// the top of an overlaid crossing. A missing face returns -Infinity.
function paving(...places: Place[]) {
  const k = new Kit()
  const mesh = surfaceBuilder()
  k.tri = (a, b, c, material) => {
    if (/^(asphalt|flags|pavement):/.test(material)) mesh.add(a, b, c)
  }
  for (const place of places) Array.from(place.paint!(k) ?? [])
  const index = mesh.finish()
  return (x: number, z: number) => {
    const top = terrainHeight(x, z) + surfaceHeight(index, x, z, -Infinity)
    assert.ok(Math.abs(top - walkHeight(x, z)) < 0.02, 'paving at ' + [x, z])
  }
}

test('Charles Babbage Road has a level asphalt apron behind the raised footway', () => {
  const check = paving(babbage)
  const road = region.roads.find((f) => f.id === 'w4195859')!
  const { point, half, d } = roadSection(road, 0)
  check(-1823, -614.3)
  for (const station of [33, 35.5, 41.68, 42, 44, 50, 54.3]) {
    for (const offset of [-0.3, -0.02, 0.02, 0.58]) {
      const [x, , z] = point(station / d, -(half + localFootway + offset), 0)
      check(x, z)
    }
  }
})

test('The full width of the Hauser Forum ramp meets the square at walking height', () => {
  const check = paving(square, pond)
  for (let x = -1870.3; x < -1866.6; x += 0.2) {
    const edge = -519.1 + ((x + 1865.3) * 1.2) / 10.1
    for (const dz of [-0.1, -0.004, 0.004, 0.1]) check(x, edge + dz)
  }
})

test('Solid timber protects the water sides of the Hauser boardwalk, leaving the turn and steps open', () => {
  // The route planner already excludes the pools. Check actual solid
  // footprints above the automatic step height, independently of water.
  const edges = placeGuards.filter((g) => g.id.startsWith('hauserPond-') && g.height > 0.29)
  const way = region.roads.find((f) => f.id === 'w164021977')!
  for (const leg of [0, 1]) {
    const { d, point } = roadSection(way, leg)
    for (let s = 2; s < d - 2; s += 0.5) {
      for (const r of leg ? [-1.3, 1.3] : [-1.3]) {
        const [x, , z] = point(s / d, r, 0)
        assert.ok(
          edges.some((g) => occupies(x, z, g, 0.05)),
          'open edge at ' + [x, z]
        )
      }
    }
  }
  for (const x of [-1874.1, -1873, -1872, -1871, -1870.4])
    assert.ok(streetClear(x, -506.4 + ((x + 1874.1) * 0.4) / 3.7, 0.35), 'blocked treads at ' + x)
})
