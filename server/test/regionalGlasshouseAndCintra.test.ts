import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { siteOutlines } from '../../client/src/geo/glasshouseAndCintra'
import { addressLabels, physicalPosition, regionalSites } from '../../client/src/geo/mapLabels'
import { region } from '../../client/src/geo/region'
import {
  distance,
  publicApproach,
  resolveWaypoint,
  searchWaypoints,
  snapDestination,
} from '../../client/src/geo/walkingRoute'
import { placeGuards } from '../../client/src/three/regional/places'
import { range } from '../../client/src/three/regional/places/plans/botanicWest'
import { cintra } from '../../client/src/three/regional/places/plans/russellStreet'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const footprints = siteOutlines.map((points) => ({ id: 'atlas', points, tags: {} }))
const onMap = (point: Vec2) => footprints.some((shape) => occupies(...point, shape))

test('The range joins the houses to their corridor without filling the open beds', () => {
  const houses = placeGuards.filter(({ id }) => id.startsWith('botanicWest-'))
  assert.ok(houses.length)
  for (const { centre, id } of houses) assert.ok(onMap(centre), id)
  assert.ok(onMap([600, 1064]))
  assert.ok(onMap(range(40, 11)))
  for (const u of [21, 40, 54, 63, 75, 84]) assert.ok(!onMap(range(u, 27)))
})

test('Cintra House shares its neighbour’s party wall and excludes the entrance steps', () => {
  const house = placeGuards.find(({ id }) => id === 'russellStreet-cintra')
  assert.ok(house)
  const outline = footprints.find((shape) => occupies(...house.centre, shape))?.points
  assert.ok(outline)
  for (const p of house.points) assert.ok(outline.some((q) => distance(p, q) < 0.01))
  const neighbour = region.buildings.find(({ id }) => id === 'w169704335')
  assert.deepEqual(outline.slice(2, 4), neighbour?.points.slice(0, 2))
  assert.ok(onMap(cintra(14, -7)))
  assert.ok(!onMap(cintra(14, 1)))
})

test('Both sights have searchable pins on the building and clear exterior arrivals', () => {
  for (const [name, aliases, address] of [
    ['Glasshouse Range', ['Main Glasshouse Range', 'Botanic Garden Glasshouses'], /Admission required/],
    ['Cintra House', ['Cintra', '12 Hills Road', '12-18 Hills Rd'], /Exterior only/],
  ] as const) {
    const place = resolveWaypoint(name)
    assert.ok(place)
    assert.equal(regionalSites.find((s) => s.name === name)?.category, 'Sights')
    assert.match(addressLabels[name], address)
    for (const query of aliases) {
      assert.deepEqual(resolveWaypoint(query), place, query)
      assert.deepEqual(searchWaypoints(query)[0], place, query)
    }
    const pin = physicalPosition(place)
    assert.ok(onMap(pin))
    assert.ok(!streetClear(...pin))
    assert.deepEqual(publicApproach(pin), place.pos)
    assert.ok(streetClear(...place.pos, 0.55))
    const landing = snapDestination(place.pos)
    assert.ok(landing && distance(landing, place.pos) < 1e-6)
  }
  assert.equal(resolveWaypoint('Botanic Garden')?.name, 'Cambridge University Botanic Garden')
  assert.equal(resolveWaypoint('Alpine Glasshouse')?.name, 'Alpine Glasshouse')
})
