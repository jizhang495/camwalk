import { test } from 'node:test'
import assert from 'node:assert/strict'
import R from '@dimforge/rapier3d-compat'
import { city, type Vec2 } from '../../client/src/geo'
import { entranceViews, sharedEntrances } from '../../client/src/geo/indoorStops'
import { crippsApproach, landmarkSites } from '../../client/src/geo/landmarkSites'
import { addressLabels, physicalPosition, sites } from '../../client/src/geo/mapLabels'
import { streetPreview, streetViews } from '../../client/src/geo/previews'
import {
  arrivalViews,
  destinations,
  distance,
  exteriorStops,
  publicApproach,
  resolveWaypoint,
  viewpoints,
  walkingRoute,
} from '../../client/src/geo/walkingRoute'
import { safeLanding } from '../../client/src/three/navigation'
import { assertGuidedWalk, openCity, player, world } from './walkWorld'

openCity()

test('Indoor destinations keep their pins and face the shared gate without inheriting its image', () => {
  // A missing OSM feature or renamed camera must not silently drop a room.
  assert.ok(exteriorStops.length >= 164)
  for (const { entrance, rooms } of sharedEntrances) {
    for (const [id] of rooms) assert.equal(exteriorStops.find((s) => s.id === id)?.gate.name, entrance, id)
  }
  // Several rooms and aliases lead to the same gate from King's Parade.
  const walked = new Set<string>()
  function walkToGate(pos: Vec2, name: string) {
    const key = pos.join(',')
    if (walked.has(key)) return
    assertGuidedWalk(destinations.parade, pos, 5.5, name)
    walked.add(key)
  }
  for (const { name, pos, aliases } of entranceViews) {
    const gate = resolveWaypoint(name)!
    assert.deepEqual(gate.pos, pos, name)
    assert.deepEqual(streetViews.find((v) => v.name === name)?.pos, pos, name)
    for (const alias of aliases) assert.deepEqual(resolveWaypoint(alias), gate, alias)
    walkToGate(pos, name)
  }
  for (const { name, aliases, pin, gate } of exteriorStops) {
    const place = resolveWaypoint(name)!
    assert.equal(place.name, name)
    assert.deepEqual(place.pos, gate.pos, name)
    assert.deepEqual(physicalPosition(place), pin, name)
    assert.notDeepEqual(pin, gate.view, name)
    assert.deepEqual(publicApproach(pin), gate.pos, name)
    assert.match(addressLabels[name], /Exterior only$/, name)
    assert.ok(
      sites.some((s) => s.name === name),
      name
    )
    assert.equal(streetPreview(name), undefined, name)
    for (const alias of aliases) assert.deepEqual(resolveWaypoint(alias), place, alias)
    const to = safeLanding(world, R, player, pin)!
    assert.deepEqual([to.x, to.z], gate.pos, name)
    assert.equal(to.yaw, Math.atan2(to.x - gate.view[0], to.z - gate.view[1]), name)
  }
  for (const [room, entrance] of [
    ['Winstanley Lecture Theatre', 'Whewell’s Court'],
    ['Blue Boar R, S and T', 'Blue Boar Court'],
    ['King’s Hostel', 'Trinity Great Gate'],
    ['The Screens', 'Trinity Great Gate'],
    ['Windy Passage', 'Trinity Great Gate'],
    ['Trinity College Laundry', 'Trinity Great Gate'],
    ['Caius Chapel', 'Caius Porters’ Lodge'],
    ['Westcott House Chapel', 'Westcott House'],
    ['The Old Granary', 'Darwin College'],
    ['Harvey Court', 'Caius West Road'],
    ['New Court Cloisters', 'Emmanuel College'],
    ['William Mong Hall', 'Sidney Sussex College'],
    ['Parker Library', 'Corpus Christi College'],
    ['Shakeshaft Library', 'St Catharine’s College'],
    ['Yusuf Hamied Centre', 'Christ’s College'],
    ['Department of Plant Sciences', 'Downing Site'],
    ['Cockcroft Building', 'Pembroke Arch'],
    ['Rayleigh Wing', 'Old Cavendish Laboratory'],
    ['Tapi Carpets', '10 Downing Street'],
  ]) {
    const place = resolveWaypoint(room)!
    const gate = resolveWaypoint(entrance)!
    assert.deepEqual(place.pos, gate.pos, room)
    assert.deepEqual(publicApproach(physicalPosition(gate)), gate.pos, entrance)
    walkToGate(gate.pos, room)
  }
  assert.notDeepEqual(resolveWaypoint('Blue Boar Court')?.pos, resolveWaypoint('Trinity Great Gate')?.pos)
  assert.notDeepEqual(
    resolveWaypoint('Corpus Christi College Chapel')?.pos,
    resolveWaypoint('Parker Library')?.pos
  )
  assert.deepEqual(resolveWaypoint('Corpus Christi'), resolveWaypoint('Corpus Christi College'))
})

test('Between the Lines opens on clear paving from either the map pin or the modelled plinth', () => {
  const site = landmarkSites.find((s) => s.name === 'Between the Lines')!
  const pin = city.pois.find((p) => p.id === site.id)!.point
  assert.deepEqual(resolveWaypoint(site.name)?.pos, site.pos)
  for (const point of [pin, site.view, site.pos]) {
    const to = safeLanding(world, R, player, point)!
    assert.deepEqual([to.x, to.z], site.pos)
    assert.equal(to.yaw, Math.atan2(to.x - site.view[0], to.z - site.view[1]))
  }
})

test('Every named memorial leads to its own safe approach and points the camera at its subject', () => {
  const memorials = city.pois.filter(
    ({ tags }) => tags.name && ['memorial', 'monument'].includes(tags.historic)
  )
  assert.equal(memorials.length, 10)
  const approaches = new Set<string>()
  for (const { id, tags, point } of memorials) {
    const destination = resolveWaypoint(tags.name)
    assert.ok(destination, id)
    const { name, pos } = destination
    const shot = arrivalViews.find((s) => s.name === name)!
    approaches.add(JSON.stringify(pos))
    assert.equal(sites.find((s) => s.name === name)?.category, 'Sights', name)
    assert.ok(addressLabels[name], name)
    const exteriorOnly = id === crippsApproach.id
    assert.equal(
      streetViews.some((s) => s.name === name),
      !exteriorOnly,
      name
    )
    assert.deepEqual(physicalPosition(destination), exteriorOnly ? pos : shot.view)
    if (exteriorOnly) assert.match(name, /exterior/i)
    for (const pin of [point, pos, shot.view]) {
      const to = safeLanding(world, R, player, pin)!
      assert.deepEqual([to.x, to.z], pos, name)
      assert.equal(to.pitch, shot.pitch, name)
      assert.equal(to.yaw, Math.atan2(to.x - shot.view[0], to.z - shot.view[1]), name)
    }
    const route = walkingRoute(destinations.parade, point)
    if (landmarkSites.find((s) => s.id === id)?.connected === false) {
      assert.match(addressLabels[name], /teleport/i, name)
      assert.equal(route.length, 0, name)
    } else {
      assert.ok(route.length && distance(route.at(-1)!, pos) < 1.5, name)
      assertGuidedWalk(destinations.parade, pos, 4, name)
    }
  }
  assert.equal(approaches.size, memorials.length)
})
test('Public museums and theatres have reachable exterior approaches and face their own frontage', () => {
  for (const [query, name, id] of [
    ['Whipple Museum', 'Whipple Museum of the History of Science', 'n1448802317'],
    ['Pembroke Arch', 'Museum of Zoology', 'n8687402376'],
    ['Sedgwick Museum', 'Sedgwick Museum of Earth Sciences', 'n497841920'],
    ['MAA', 'Museum of Archaeology and Anthropology', 'n497841913'],
    ['10 St Edward’s Passage', 'Corpus Playroom'],
    ['Town & Gown', 'Town and Gown'],
  ]) {
    const shot = viewpoints.find((s) => s.name === name)!
    assert.equal(resolveWaypoint(query)?.name, name)
    assert.equal(sites.find((s) => s.name === name)?.category, 'Sights', name)
    const point = id ? city.pois.find((poi) => poi.id === id)!.point : shot.pos
    const to = safeLanding(world, R, player, point)!
    assert.deepEqual([to.x, to.z], shot.pos, name)
    assert.equal(to.yaw, Math.atan2(to.x - shot.view[0], to.z - shot.view[1]), name)
    assert.equal(to.pitch, shot.pitch, name)
    assertGuidedWalk(destinations.parade, shot.pos, 4, name)
  }
})
