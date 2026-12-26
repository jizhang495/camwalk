import { test } from 'node:test'
import assert from 'node:assert/strict'
import R from '@dimforge/rapier3d-compat'
import { city, type Vec2 } from '../../client/src/geo'
import { addressLabels, physicalPosition, sites } from '../../client/src/geo/mapLabels'
import { shopApproaches } from '../../client/src/geo/shopApproaches'
import {
  destinations,
  publicApproach,
  resolveWaypoint,
  searchWaypoints,
} from '../../client/src/geo/walkingRoute'
import { safeLanding } from '../../client/src/three/navigation'
import { occupies } from '../../client/src/three/streetPlan'
import { assertGuidedWalk, openCity, player, world } from './walkWorld'

openCity()

test('Central shop addresses, mapped POIs and frontage pins share a walkable stop facing the right building', () => {
  for (const { id, node, name, address, pos, view, aliases } of shopApproaches) {
    const building = city.buildings.find((b) => b.id === id)!
    const place = sites.find((site) => site.name === name)!
    assert.deepEqual(place.pos, pos, name)
    assert.deepEqual(physicalPosition(place), view, name)
    assert.equal(addressLabels[name], address, name)
    assert.ok(occupies(...view, building, 1.2), name)
    for (const query of [name, ...aliases]) {
      assert.deepEqual(resolveWaypoint(query), { name, pos }, query)
      assert.equal(searchWaypoints(query)[0]?.name, name, query)
    }
    // A named building without a POI used to be pinned at its vertex mean.
    const pin = node
      ? city.pois.find((p) => p.id === node)!.point
      : building.points.reduce<Vec2>(
          ([x, z], [u, v]) => [x + u / building.points.length, z + v / building.points.length],
          [0, 0]
        )
    for (const target of [pin, view, pos]) {
      assert.deepEqual(publicApproach(target), pos, name)
      const to = safeLanding(world, R, player, target)!
      assert.deepEqual([to.x, to.z], pos, name)
      assert.equal(to.yaw, Math.atan2(to.x - view[0], to.z - view[1]), name)
    }
    assertGuidedWalk(destinations.parade, pos, 5.5, name)
  }
})
