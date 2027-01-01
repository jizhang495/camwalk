import assert from 'node:assert/strict'
import { test } from 'node:test'
import { city } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import regionalViews from '../../client/src/geo/regionalBlockViews.json'
import {
  arrivalViews,
  isDirectoryStreet,
  mapDirectory,
  physicalPosition,
  resolveWaypoint,
  searchWaypoints,
} from '../../client/src/geo/walkingRoute'
import { placeHomes } from '../../client/src/three/regional/places'
import { nearest, occupies } from '../../client/src/three/streetPlan'

test('The Perse School drive name leads to the Prep frontage on Trumpington Road', () => {
  const prep = resolveWaypoint('The Perse School')
  const path = region.roads.find((way) => way.id === 'w1113730543')
  const school = region.buildings.find((b) => b.id === 'w172275062')
  assert.ok(prep && path && school)
  assert.equal(prep.name, 'The Perse Prep School')
  assert.ok(!mapDirectory.some(({ name }) => name === 'The Perse School'))
  for (const query of ['Perse Prep', 'Perse Preparatory School', 'Perse Prep, Trumpington Road'])
    assert.deepEqual(resolveWaypoint(query), prep, query)
  assert.ok(path.points.some((b, i) => i > 0 && nearest(...prep.pos, path.points[i - 1], b) < 1))
  assert.ok(occupies(...physicalPosition(prep), school))
  assert.equal(resolveWaypoint('Perse swimming pool')?.name, 'The Perse Sports Centre')
})

test('Only the three drives named after the Petersfield flats are omitted from named streets', () => {
  const omitted = [...city.roads, ...region.roads].filter((way) => way.tags.name && !isDirectoryStreet(way))
  assert.deepEqual(omitted.map((way) => way.id).sort(), ['w3986799', 'w642028186', 'w642028187'])
  for (const { tags } of omitted) {
    assert.equal(tags.name, 'Petersfield Mansions')
    assert.equal(tags.highway, 'service')
  }
  for (const name of ['Queen Anne Terrace', 'Henley Road']) {
    assert.ok(region.roads.some((way) => way.tags.name === name && way.tags.highway === 'service'))
    assert.equal(resolveWaypoint(name)?.name, name)
  }
  assert.equal(resolveWaypoint('Petersfield')?.name, 'Petersfield')
  assert.equal(resolveWaypoint('Petersfield Pharmacy')?.name, 'Petersfield Pharmacy')
})

test('Railway Cottages, Petersfield Mansions and the Hazell Street gatehouse have no destination pins', () => {
  for (const id of ['w134949672', 'w134555065', 'w1005422082']) {
    const home = region.buildings.find((site) => site.id === id)
    assert.ok(home && placeHomes.has(id), id)
    assert.ok(!mapDirectory.some((place) => occupies(...physicalPosition(place), home, 0)), id)
  }
  for (const name of ['Railway Cottages', 'Petersfield Mansions']) {
    assert.equal(resolveWaypoint(name), undefined)
    assert.deepEqual(searchWaypoints(name), [])
  }
  assert.deepEqual(resolveWaypoint('The Gatehouse'), resolveWaypoint('Memorial Court west gate'))
  assert.match(resolveWaypoint('The Gatehouse')?.name ?? '', /Clare College/)
})

test('A former tenant cannot return through a generated block alias or a partial search', () => {
  for (const [id, oldName] of [
    ['w134808009', 'Smokeworks'],
    ['w134995426', 'H Gee'],
    ['w132854413', 'EF Executive Language Institute'],
  ]) {
    const view = regionalViews.find((site) => site.id === id)!
    assert.ok(!view.aliases.includes(oldName), id)
    assert.deepEqual(resolveWaypoint(view.name)?.pos, view.pos, id)
    assert.ok(!arrivalViews.find((site) => site.name === view.name)!.aliases.includes(oldName), id)
    for (const term of [oldName, oldName.slice(0, -1)]) {
      assert.ok(!searchWaypoints(term).some((place) => place.name === view.name), term)
      assert.notEqual(resolveWaypoint(term)?.name, view.name)
    }
  }
  assert.deepEqual(resolveWaypoint('Great Northern Hotel'), resolveWaypoint('Fat Lounge'))
  assert.equal(resolveWaypoint('Fat Lounge')?.name, 'The Fat Lounge, 1 to 5 Station Road')
  assert.equal(resolveWaypoint('EF International Language Schools')?.name, 'EF Cambridge')
  assert.equal(resolveWaypoint('Smokeworks')?.name, 'Smokeworks')
  assert.deepEqual(resolveWaypoint('Smokeworks'), resolveWaypoint('2 Free School Lane'))
  assert.equal(resolveWaypoint('Smoke Works Tap')?.name, 'SmokeWorks Tap')
  assert.deepEqual(resolveWaypoint('Smoke Works Tap'), resolveWaypoint('13 Bene’t Street'))
})
