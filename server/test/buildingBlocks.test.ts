import { test } from 'node:test'
import assert from 'node:assert/strict'
import { city } from '../../client/src/geo'
import { views } from '../../tools/blocks/views'
import { buildingFootprints } from '../../client/src/geo/buildingFootprints'
import { region } from '../../client/src/geo/region'
import { arrivalViews, distance, inCity, resolveWaypoint, viewpoints } from '../../client/src/geo/walkingRoute'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { collisionRing, occupies, streetClear } from '../../client/src/three/streetPlan'

test('Road and path ownership follows the full feature ID even when a street spans both layers', () => {
  const ids = new Set<string>()
  for (const roads of [city.roads, region.roads]) {
    assert.ok(roads.some((road) => road.tags.name === 'Silver Street'))
    for (const { id } of roads) {
      assert.ok(!ids.has(id), 'Duplicate road or path ' + id)
      ids.add(id)
    }
  }
})

test('Regional buildings are distinct from the detailed core and block movement along their walls', () => {
  const ids = new Set(city.buildings.map((b) => b.id))
  for (const building of region.buildings) {
    const { id, points } = building
    assert.ok(!ids.has(id), id)
    ids.add(id)
    assert.ok(points.length >= 3 && points.every(([x, z]) => Number.isFinite(x + z)), id)
    // The front of a home which stands back behind its outline is open ground. Try the
    // middle of its front wall instead of a corner.
    const back = homePlans.get(id)?.filter(({ options }) => options.setBack || options.splay) ?? []
    // The corners of a building over a cloister are open as well.
    const floor = openGround.get(building)
    // Walls measured in place of a deeper map outline are solid at each corner of their own.
    const ring = collisionRing(building)
    if (inCity(points[0]))
      if (floor?.solid.length)
        // A building on piers can be open at every corner, but not at its piers and halls.
        assert.ok(
          floor.solid.every((part) => part.some((p) => !streetClear(...p))),
          id
        )
      else if (ring !== points)
        assert.ok(
          ring.every((p) => !streetClear(...p)),
          id
        )
      else
        assert.ok(
          back.length
            ? back.every(({ frame, wide }) => !streetClear(...toWorld(frame, [wide / 2, 0.2])))
            : (floor ? points : [points[0]]).some((p) => !streetClear(...p)),
          id
        )
  }
})

// buildingRecords.test.ts checks every model against its generated camera.
test('Each review camera has a clear view of its footprint and a searchable public approach', () => {
  const core = new Set(city.buildings.map((b) => b.id))
  assert.equal(buildingFootprints.size, core.size + region.buildings.length)
  for (const site of views) {
    const b = buildingFootprints.get(site.id)
    assert.ok(b, site.id)
    assert.equal(site.regional, !core.has(site.id), site.id)
    const {
      name,
      pos: [x, z],
      view: [u, v],
    } = site
    assert.ok(streetClear(x, z, 0.45), name)
    assert.ok(occupies(u, v, b, 1.6), name)
    const partOf = 'partOf' in site ? site.partOf : undefined
    // A satellite camera still needs a clear view of its own footprint.
    // Travel should only offer the public entrance of its parent block.
    const entrance = partOf === undefined ? site : views.find((v) => v.id === partOf)
    assert.ok(entrance, name)
    if (partOf !== undefined) {
      assert.ok(site.regional && entrance.regional && !('partOf' in entrance), name)
      const stops = arrivalViews.filter((v) => v.name === name || v.name === entrance.name)
      assert.deepEqual(
        stops.map((v) => [v.name, v.pos]),
        [[entrance.name, entrance.pos]],
        name
      )
    }
    assert.deepEqual(resolveWaypoint(entrance.name)?.pos, entrance.pos, name)
    if (site.regional) {
      // The landing chooses a bearing by position, including other
      // public stops outside the building catalogue.
      const [px, pz] = entrance.pos
      const bearing = arrivalViews.find((v) => distance(v.pos, [px, pz]) < 0.01)
      assert.deepEqual(bearing?.view, entrance.view, name + ' shares a pin with ' + bearing?.name)
      assert.equal(bearing?.pitch, entrance.pitch, name)
    }
  }
})

test('Regional blocks keep one arrival per place without claiming a centre street preview', () => {
  for (const id of ['w5639400', 'w1064052676', 'w5649709', 'w674380818']) {
    const site = views.find((v) => v.id === id)
    assert.ok(site?.regional && site.connected, id)
    const arrivals = arrivalViews.filter((v) => v.name === site.name)
    assert.equal(arrivals.length, 1, id)
    assert.deepEqual(arrivals[0].view, site.view)
    assert.ok(!viewpoints.some((v) => v.name === site.name), id)
  }
  assert.deepEqual(resolveWaypoint('Cambridge Station')?.pos, views.find((v) => v.id === 'w5639400')?.pos)
})

test('Wesley House searches follow the college to Castle Street and retain its Jesus Lane frontage', () => {
  for (const [id, ...queries] of [
    ['w127761108', 'Wesley House', 'Wesley House, St Giles Court', '24 Castle Street'],
    ['w408942229', 'Wesley House Jesus Lane', 'Former Wesley House'],
  ]) {
    const site = views.find((v) => v.id === id)
    assert.ok(site?.connected && !('partOf' in site), id)
    for (const query of queries) {
      const result = resolveWaypoint(query)
      assert.equal(result?.name, site.name, query)
      assert.deepEqual(result?.pos, site.pos, query)
    }
  }
})
