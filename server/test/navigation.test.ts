import { test } from 'node:test'
import assert from 'node:assert/strict'
import R from '@dimforge/rapier3d-compat'
import { Ray, Vector3 } from 'three'
import {
  anchorSlots,
  cityBoundary,
  cityStops,
  dockPoint,
  hireBerths,
  insetCityPoint,
  millPoint,
  millQuayAt,
  millSlots,
  millStair,
  millStairPoint,
  southPoint,
  southSlots,
  spawn,
  teamSize,
  terrainHeight,
  withinCity,
  type CityStop,
} from '@camwalk/shared'
import { city, type Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { westernTrees } from '../../client/src/geo/trees'
import { regionalApproaches } from '../../client/src/geo/regionalApproaches'
import { landmarkSites } from '../../client/src/geo/landmarkSites'
import { greenFronts } from '../../client/src/geo/greenStreet'
import { frontageAddresses, frontageNodes } from '../../client/src/geo/frontageNodes'
import { andrewFronts } from '../../client/src/geo/stAndrews'
import {
  arcadeFloor,
  arcadePoint,
  arcadeYaw,
  doorHalf,
  doorLocal,
  doorScreenWidth,
  doorSide,
  doorSwingDepth,
  hallLocal,
  hallPoint,
  hallStart,
  hallYaw,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import { arcadeCrossing } from '../../client/src/three/grandArcade/crossing'
import { escalators } from '../../client/src/three/grandArcade/decks'
import { escalatorBelt, escalatorPoint } from '../../client/src/three/grandArcade/escalators'
import { jlHeights } from '../../client/src/three/grandArcade/jlPlan'
import { jlStreetEntrances, jlStreetPoint, jlStreetRing } from '../../client/src/three/grandArcade/jlStreetPlan'
import { first, second } from '../../client/src/three/grandArcade/levels'
import { rise } from '../../client/src/three/grandArcade/plan'
import { stairBank } from '../../client/src/three/grandArcade/stairs'
import { hiltonPoint } from '../../client/src/three/hiltonPlan'
import { xuBench, xuFence, xuZhimo } from '../../client/src/geo/xuZhimo'
import { addressLabels, physicalPosition, sites } from '../../client/src/geo/mapLabels'
import { streetPreview, streetViews } from '../../client/src/geo/previews'
import {
  christsGate,
  destinations,
  distance,
  hireApproaches,
  landmarks,
  mapDirectory,
  publicApproach,
  viewpoints,
  walkingOptions,
  walkingRoute,
  resolveWaypoint,
  searchWaypoints,
  snapDestination,
  type Waypoint,
} from '../../client/src/geo/walkingRoute'
import { onSidneyStreet } from '../../client/src/three/SidneyPaving'
import { fountain } from '../../client/src/three/CitySurface'
import { axisHeight, radius, standingEyeHeight } from '../../client/src/three/motor'
import { safeLanding, followRoute, probeFloor } from '../../client/src/three/navigation'
import { groundWalk } from '../../client/src/three/groundWalk'
import { besideLeader, companionLanding, invitationTrip } from '../../client/src/three/companions'
import { anchorSteps, bridgeSection, raised } from '../../client/src/three/bridgeProfile'
import { initialHeight, walkHeight } from '../../client/src/three/walkHeight'
import { onPembrokeLawn } from '../../client/src/three/pembrokePlan'
import { millBerth, millGate } from '../../client/src/three/life/millBerth'
import { saxCorner } from '../../client/src/three/life/saxCorner'
import { nearbyStreet, occupies, streetClear } from '../../client/src/three/streetPlan'
import { walks } from '../../client/src/three/coveredWalks'
import sample from '../../tools/streets/sample.json'
import { assertGuidedWalk, capsule, land, motor, openCity, player, world } from './walkWorld'

openCity()

test('Every arrival slot fits the standing capsule and can receive a map pin in place', () => {
  for (let slot = 0; slot < teamSize; slot++) {
    const starts = [
      ...(Object.keys(cityStops) as CityStop[]).map((stop) => spawn('centre', slot, stop)),
      spawn('court', slot),
      spawn('market', slot),
      spawn('river', slot),
      spawn('trumpington', slot),
    ]
    for (const p of starts) {
      const { x, z } = p
      const message = `Slot ${slot} at ${x}, ${z}`
      assert.equal(onPembrokeLawn(x, z), false, message)
      const y = initialHeight(p)
      const centre = { x, y: y + axisHeight, z }
      // Printing a Rapier collider on failure expands the entire city mesh.
      const hit = world.intersectionWithShape(
        centre,
        player.rotation(),
        capsule.shape,
        R.QueryFilterFlags.ONLY_FIXED
      )
      if (hit) assert.fail(`${message} overlaps fixed collider ${hit.handle}`)
      const to = safeLanding(world, R, player, [x, z], p.y)
      assert.ok(to && !to.snapped && Math.abs(to.y - y) < 0.045, message)
    }
  }
})

test('Open pins on heightfield rows stay in place at Golding Road and King’s', () => {
  const pins: Vec2[] = [
    [2153.35, 1312],
    [-22, -16],
  ]
  for (const pin of pins) {
    const floor = probeFloor(world, R, ...pin)
    assert.ok(floor && Math.abs(floor.y - walkHeight(...pin)) < 0.001)
    assert.equal(land(pin).snapped, false)
  }
})

test('Long pavement panels keep open pins on grade through dips and crowns', () => {
  const pins: Vec2[] = [
    [306.78, 88.02], // Downing Street
    [93.71, -410.29], // All Saints’ Passage
  ]
  for (const pin of pins) {
    const floor = probeFloor(world, R, ...pin)
    assert.ok(floor && Math.abs(floor.y - walkHeight(...pin)) < 0.032, pin.join(', '))
    assert.equal(land(pin).snapped, false)
  }
})

test('Both players can jump on the first step after strafing on King’s Parade', () => {
  for (const slot of [0, 1]) {
    const start = spawn('parade', slot)
    for (let steps = 8; steps <= 35; steps++) {
      const { p } = land([start.x, start.z])
      const speed = slot ? -4 : 4
      const yaw = start.yaw - 0.23
      for (let i = 0; i < steps; i++) {
        motor.move(player, capsule, p, speed * Math.cos(yaw), -speed * Math.sin(yaw), false)
        world.step()
      }
      const y = p.y
      let high = 0
      for (let i = 0; i < 50; i++) {
        motor.move(player, capsule, p, 0, 0, i === 0)
        world.step()
        high = Math.max(high, p.y - y)
      }
      assert.ok(high > 0.6 && high < 0.9, JSON.stringify({ slot, steps, high, y }))
      assert.ok(Math.abs(p.y - y) < 0.045)
    }
  }
})
test('Sprinting along the diagonal stays on the road at Botolph Lane and the museum', () => {
  // Vary the stride where the capsule meets a heightfield or a mesh seam.
  function cross(x: number, line: number, ticks: number, direction: number) {
    const speed = (direction * 12.8) / Math.SQRT2
    for (const offset of [0.01, 0.004, 0, -0.004, -0.01, -0.014]) {
      const { p } = land([x, x + line + offset])
      for (let i = 0; i < ticks; i++) {
        motor.move(player, capsule, p, speed, speed, false)
        world.step()
        const gap = p.y - terrainHeight(p.x, p.z)
        assert.ok(Math.abs(gap) < 0.05, 'road contact off by ' + gap + ' at ' + [p.x, p.z])
      }
      assert.ok((p.x - x) * direction > 0.12 * ticks)
    }
  }
  cross(125.7, 36, 20, 1)
  cross(128.86, 36, 20, -1)
  cross(166.854, 240, 7, 1)
  cross(167.894, 240, 7, -1)
})
test('Sprinting obliquely onto the sloping kerb by St John’s keeps contact', () => {
  // Approach from the lower side at two headings that graze the edge.
  for (const [x, z, slope] of [
    [58.18, -472.148, 1],
    [58.05, -472.062, 1.02],
  ]) {
    const { p } = land([x, z])
    const speed = 12.8 / Math.hypot(1, slope)
    for (let tick = 0; tick < 16; tick++) {
      motor.move(player, capsule, p, speed, -speed * slope, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z, p.y)
      assert.ok(Math.abs(gap) < 0.055, 'kerb contact off by ' + gap + ' at ' + [p.x, p.z])
    }
    assert.ok(p.x > x + 2)
  }
})

test('A sprint across the Queen’s Road path stays in contact beyond the kerb', () => {
  // Both edges of w910639178, from the road and back. The centre of
  // the foot can overhang an edge while the side still has support.
  for (const [x, z, direction] of [
    [-377.46, 82.82, 1],
    [-377.49, 85.17, 1],
    [-373.44, 82.82, -1],
    [-373.5, 85.16, -1],
  ]) {
    for (const slope of [-0.01, 0, 0.01]) {
      const { p } = land([x, z])
      const speed = (direction * 12.8) / Math.hypot(1, slope)
      for (let tick = 0; tick < 18; tick++) {
        motor.move(player, capsule, p, speed, speed * slope, false)
        world.step()
        const foot = { x: p.x, y: p.y + radius, z: p.z }
        const hit = world.projectPoint(foot, false, R.QueryFilterFlags.ONLY_FIXED)
        assert.ok(hit)
        const q = hit.point
        const gap = Math.hypot(foot.x - q.x, foot.y - q.y, foot.z - q.z) - radius
        assert.ok(gap < 0.03, 'unsupported by ' + gap + ' at ' + [p.x, p.z])
      }
      assert.ok((p.x - x) * direction > 3.7)
    }
  }
})

test('A shallow approach to the Bateman Street flags stays above their edge', () => {
  // Along w3244947 a single step can follow the lip almost parallel
  // to the pavement before the centre reaches the higher surface.
  for (const [x, z, slope, speed] of [
    [864.275, 926.39, 0, 4],
    [864.335, 926.41, 0, 7.5],
    [864.26, 926.43, 0, 12.8],
    [864.29, 926.35, -0.004, 12.8],
  ]) {
    const { p } = land([x, z])
    const vx = speed / Math.hypot(1, slope)
    for (let tick = 0; tick < Math.ceil(5 / (vx * world.timestep)); tick++) {
      motor.move(player, capsule, p, vx, vx * slope, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z, p.y)
      assert.ok(gap > -0.032, 'below paving by ' + -gap + ' at ' + [p.x, p.z])
    }
    assert.ok(p.x > x + 4.8)
  }
})

test('A single jump press works while sprinting down Mill Lane', () => {
  // Cross the change in grade by w143476477 at several tick phases.
  const a: Vec2 = [-38.17, 260.74]
  const b: Vec2 = [-58.34, 265.33]
  const dx = (b[0] - a[0]) / distance(a, b)
  const dz = (b[1] - a[1]) / distance(a, b)
  for (let ticks = 8; ticks <= 14; ticks++) {
    const { p } = land([a[0] + dx * 5.66, a[1] + dz * 5.66])
    for (let i = 0; i < ticks; i++) {
      motor.move(player, capsule, p, dx * 12.8, dz * 12.8, false)
      world.step()
    }
    const y = p.y
    let high = 0
    for (let i = 0; i < 50; i++) {
      motor.move(player, capsule, p, 0, 0, i === 0)
      world.step()
      high = Math.max(high, p.y - y)
    }
    assert.ok(high > 0.6 && high < 0.9, 'jump after ' + ticks + ' ticks')
    assert.ok(Math.abs(p.y - y) < 0.045)
  }
})
test('Barton Road is open across both former boundaries opposite the Red Bull', () => {
  // Cross the old north kerb and the temporary join along the road centre.
  // Both used to carry a continuous perimeter wall and a row of iron posts.
  for (const dir of [1, -1]) {
    const { p, snapped } = land([-606, dir > 0 ? 813.5 : 824.5])
    assert.equal(snapped, false)
    const start = p.z
    for (let i = 0; i < 115 && (p.z - start) * dir < 10.5; i++) {
      motor.move(player, capsule, p, 0, dir * 7.3, false)
      world.step()
    }
    assert.ok((p.z - start) * dir >= 10.5, 'Stopped at ' + [p.x, p.z])
  }
  assert.ok(withinCity(-785.5, -2354, 10)) // Former Darwin Green fence joint
})
test('Repeated jumps at the western perimeter joint keep the capsule inside', () => {
  // Hit the joint from open ground. A glancing contact can carry the
  // player along either rail on subsequent jumps.
  const joint: Vec2 = [-2825.3, -2382.2]
  const start = insetCityPoint(...joint, 2.8)
  const speed = 7.3 / distance(joint, start)
  const dx = (joint[0] - start[0]) * speed
  const dz = (joint[1] - start[1]) * speed
  for (const held of [false, true]) {
    const { p } = land(start)
    let high = 0
    let nearestJoint = Infinity
    for (let i = 0; i < 150; i++) {
      motor.move(player, capsule, p, dx, dz, 'variable', held)
      world.step()
      high = Math.max(high, p.y - walkHeight(p.x, p.z))
      nearestJoint = Math.min(nearestJoint, distance([p.x, p.z], joint))
      assert.ok(withinCity(p.x, p.z, radius))
      if (i >= 30) assert.ok(!withinCity(p.x, p.z, 0.5), 'Lost contact with the perimeter')
    }
    assert.ok(Math.abs(high - (held ? 1.29 : 0.8)) < 0.15, 'Unexpected jump height ' + high)
    assert.ok(nearestJoint < 0.5, 'Missed the joint by ' + nearestJoint)
  }
})
test('Pins along the private Bridge of Sighs lead to its public viewpoint', () => {
  const view = resolveWaypoint('Bridge of Sighs')!.pos
  const way = region.roads.find((f) => f.id === 'w172186487')!
  const middle: Vec2 = [-117.7, -490.7]
  assert.equal(streetClear(...middle), false)
  for (const pin of [...way.points, middle, [-138.49, -496.32] as Vec2]) {
    assert.deepEqual(publicApproach(pin), view)
    const landing = safeLanding(world, R, player, pin)
    assert.ok(landing && landing.snapped && distance([landing.x, landing.z], view) < 0.02)
  }
  const path = walkingRoute(destinations.parade, middle)
  assert.ok(path.length > 1 && distance(path.at(-1)!, view) < 1)
  assert.ok(path.every((p) => distance(p, middle) > 8))
})

test('Fen Road crosses both rails at grade without opening the track beyond the road', () => {
  const west: Vec2 = [2672.93, -1874.74]
  const east: Vec2 = [2702.69, -1894.95]
  const route = walkingRoute(west, east)
  assert.ok(route.length > 1 && distance(route.at(-1)!, east) < 1.5)
  assert.ok(route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0) < 50)
  // Sample along each track, in the carriageway and ten metres either side.
  for (const [x, z] of [
    [2684.2, -1882.8],
    [2689.1, -1886.5],
  ]) {
    assert.ok(streetClear(x, z, radius))
    for (const side of [-1, 1]) assert.ok(!streetClear(x - side * 2.9, z + side * 9.57, radius))
  }
})

test('Rail reserves are fenced below an overpass with the upper deck open to arrivals', () => {
  // Outer track under Hills Road, a siding under Mill Road, Coldhams
  // Lane and Carter Bridge. The outward rays meet the restored fences.
  for (const [x, z, dx, dz] of [
    [1201.531, 1483.462, -0.386, -0.923],
    [1626.114, 601.076, 0.904, 0.429],
    [2028.279, -346.808, 0.914, 0.405],
    [1485.449, 906.946, 0.974, 0.227],
  ]) {
    const y = terrainHeight(x, z)
    assert.equal(probeFloor(world, R, x, z, y), undefined)
    const deck = safeLanding(world, R, player, [x, z])
    assert.ok(deck && !deck.snapped && deck.y > y + 3)
    const ray = new R.Ray({ x, y: y + 0.7, z }, { x: dx, y: 0, z: dz })
    const hit = world.castRay(ray, 3.1, true, R.QueryFilterFlags.ONLY_FIXED)
    assert.ok(hit && hit.timeOfImpact > 2.1)
  }
})

test('A low soffit can clear the capsule even when it is below two metres', () => {
  const pin: Vec2 = [5.723, -25.733]
  const [x, z] = pin
  const y = walkHeight(x, z)
  const soffit = world.createCollider(R.ColliderDesc.cuboid(1, 0.05, 1).setTranslation(x, y + 1.85, z))
  try {
    world.step()
    const open = safeLanding(world, R, player, pin, y)
    assert.ok(open && !open.snapped && Math.abs(open.y - y) < 0.05)
    soffit.setTranslation({ x, y: y + 1.7, z })
    world.step()
    const blocked = safeLanding(world, R, player, pin, y)
    assert.ok(!blocked || blocked.snapped)
  } finally {
    world.removeCollider(soffit, true)
    world.step()
  }
})

test('Teleport preserves open pins, finds bridge elevation and redirects blocked pins to the King’s Parade shopfronts', () => {
  const pin: Vec2 = [5.723, -25.733]
  const { p, snapped } = land(pin)
  assert.ok(!snapped && distance([p.x, p.z], pin) < 0.01)
  assert.ok(land(destinations.bridge).p.y > 3)
  for (const f of city.bridges.filter(raised)) {
    const { point, height } = bridgeSection(f)
    const { p } = land(point(0.5, 0))
    assert.ok(Math.abs(p.y - height(0.5)) < 0.05, f.id)
  }
  for (const point of [fountain, [13, -9], [-158, 220], cityBoundary[0]] as Vec2[]) {
    assert.ok(land(point).snapped, 'Expected a blocked location at ' + point)
  }
  for (const point of [
    [18.954, -6.83],
    [29.476, -38.039],
    [21.033, -30.663],
    [24.726, -46.872],
    [20.979, 1.172],
  ] as Vec2[]) {
    assert.equal(streetClear(...point), false)
    const to = land(point)
    assert.ok(
      to.snapped && to.p.x < 9 && Math.abs(to.p.z - point[1]) < 5,
      'Expected a public approach for ' + point
    )
    assert.ok(walkingRoute(destinations.parade, point).length > 1)
  }
  for (const name of ['The Lantern Pub', 'Rooftop Observatory', 'Cavendish Discovery Hall'])
    assert.equal(resolveWaypoint(name), undefined)
})
test('Sidney Street is searchable on the map and has a continuous shopping street route', () => {
  const street = resolveWaypoint('Sidney Street')!
  assert.equal(street.name, 'Sidney Street')
  assert.deepEqual(resolveWaypoint('Sydney Street'), street)
  assert.deepEqual(resolveWaypoint('Sidney St'), street)
  const stops = [
    'Marks & Spencer',
    'Holy Trinity Church',
    'Lloyds Bank',
    'Boots',
    'Wasabi',
    'MODO',
    'Charles Darwin plaques',
    'Joshua Taylor Building',
    'Waterstones',
    'David Clulow',
    'Superdrug',
    'North Sidney Street',
    'Montagu House',
    'Sidney Sussex College',
    'Sainsbury’s',
  ]
  for (const name of stops) {
    const p = resolveWaypoint(name)!
    assert.equal(p.name, name)
    assert.ok(onSidneyStreet({ x: p.pos[0], z: p.pos[1] }), name)
  }
  const route = walkingRoute(street.pos, resolveWaypoint('Sidney Sussex College')!.pos)
  assert.ok(route.length > 1)
  assert.ok(route.every(([x, z]) => onSidneyStreet({ x, z })))
})
test('The busker is a walkable stop facing the musician beside Holy Trinity', () => {
  const spot = resolveWaypoint('busker')!
  assert.equal(spot.name, 'Street saxophonist')
  assert.deepEqual(resolveWaypoint('saxophone'), spot)
  const route = walkingRoute(destinations.parade, spot.pos)
  assert.ok(route.length && distance(route.at(-1)!, spot.pos) < 1.5)
  const landing = safeLanding(world, R, player, spot.pos)
  assert.ok(landing && !landing.snapped && landing.yaw !== undefined)
  const yaw = Math.atan2(landing.x - saxCorner.x, landing.z - saxCorner.z)
  assert.ok(Math.cos(landing.yaw - yaw) > 0.999)
})
test('Photographed landmarks have clear landing points and walking routes from King’s Parade', () => {
  for (const { name, pos } of landmarks) {
    assert.ok(!land(pos).snapped, name)
    const path = walkingRoute(destinations.parade, pos)
    assert.ok(path.length && distance(path.at(-1)!, pos) < 1.5, name)
  }
})
test('Every registered street camera has a directory approach facing its subject', () => {
  for (const shot of streetViews) {
    const stop = resolveWaypoint(shot.name)
    assert.ok(stop, shot.name)
    assert.deepEqual(stop.pos, shot.pos, shot.name)
    const landing = safeLanding(world, R, player, stop.pos)
    assert.ok(landing && landing.yaw !== undefined, shot.name)
    const yaw = Math.atan2(landing.x - shot.view[0], landing.z - shot.view[1])
    assert.ok(Math.cos(landing.yaw - yaw) >= Math.cos(Math.PI / 12), shot.name)
  }
})
test('A displaced landmark arrival still faces the same subject', () => {
  const site = landmarkSites.find((s) => s.name === 'DNA Double Helix 1953')!
  const block = world.createRigidBody(
    R.RigidBodyDesc.fixed().setTranslation(site.pos[0], walkHeight(...site.pos) + 0.45, site.pos[1])
  )
  world.createCollider(R.ColliderDesc.cuboid(0.34, 0.45, 0.34), block)
  world.step()
  try {
    const to = safeLanding(world, R, player, site.pos)!
    assert.ok(to.snapped)
    assert.equal(to.yaw, Math.atan2(to.x - site.view[0], to.z - site.view[1]))
    assert.ok(
      Math.abs(Math.tan(to.pitch!) * distance([to.x, to.z], site.view) - (site.y - standingEyeHeight)) < 0.001
    )
  } finally {
    world.removeRigidBody(block)
    world.step()
  }
})
test('Viewing positions distinguish both sides of a lane and aliases pick the right facade', () => {
  for (const [i, a] of streetViews.entries()) {
    for (const b of streetViews.slice(0, i))
      assert.ok(distance(a.pos, b.pos) >= 0.01, a.name + ' shares a camera position with ' + b.name)
  }
  for (const [query, name] of [
    ['Turing', 'Scott’s Building · Alan Turing plaque'],
    ['Alan Turing', 'Scott’s Building · Alan Turing plaque'],
    ['Scott’s Building', "Scott's Building"],
    ['DNA plaque', 'DNA Double Helix 1953'],
    ['Eagle pub', 'The Eagle'],
    ['G. David', 'G. David Bookseller · 16 St Edward’s Passage'],
    ['The Cambridge Satchel Company', 'Cambridge Satchel · 2 St Mary’s Passage'],
    ['Michaelhouse Café', 'Michaelhouse'],
    ['Fitzbillies Trumpington Street', 'Fitzbillies · 52 Trumpington Street'],
    ['Fitzbillies King’s Parade', 'Fitzbillies · 15 King’s Parade'],
    ['Cafe Nero Market Street', 'Caffè Nero · Market Street'],
    ['Cafe Nero King’s Parade', 'Caffè Nero · King’s Parade'],
    ['Optical Express', 'Optical Express · 39–41 Petty Cury'],
    ['Scudamore’s boathouse', 'Scudamore’s Punting Company'],
    ['Great Saint Mary, The University Church', 'Great St Mary’s'],
  ]) {
    const site = viewpoints.find((s) => s.name === name)!
    assert.equal(searchWaypoints(query)[0]?.name, name, query)
    assert.deepEqual(resolveWaypoint(query)?.pos, site.pos, query)
  }
  for (const [id, label] of [
    ['n1469982916', 'Fitzbillies Trumpington Street'],
    ['n298291229', 'Fitzbillies King’s Parade'],
    ['n302365445', 'Cafe Nero Market Street'],
    ['n298291231', 'Cafe Nero King’s Parade'],
    ['n581171315', 'Scudamore’s Mill Lane'],
    ['n470931043', 'Michaelhouse Café'],
    ['n781634625', 'G. David'],
    ['n4510848039', 'The Cambridge Satchel Company'],
  ]) {
    const node = city.pois.find((s) => s.id === id)!
    const to = safeLanding(world, R, player, node.point)!
    assert.deepEqual([to.x, to.z], resolveWaypoint(label)?.pos, label)
    assert.ok(Number.isFinite(to.yaw), label)
  }
})
test('Xu Zhimo searches select the poem, with a separate route to the garden', () => {
  const node = city.pois.find((p) => p.id === 'n7344664781')!
  const stone = { name: node.tags.name, pos: xuZhimo.pos }
  for (const query of [
    'Xu Zhimo memorial',
    'Xu Zhimo',
    'Xu Zhi Mo',
    '徐志摩',
    '徐志摩诗碑',
    '再別康橋',
    'Second Farewell to Cambridge',
  ]) {
    assert.deepEqual(searchWaypoints(query)[0], stone, query)
    assert.deepEqual(resolveWaypoint(query), stone, query)
  }
  const garden = resolveWaypoint('Xu Zhimo memorial garden')!
  for (const query of ['Xu Zhimo garden', '徐志摩花园', '徐志摩紀念花園']) {
    assert.deepEqual(resolveWaypoint(query), garden)
  }
  assert.ok(distance(garden.pos, stone.pos) > 8)
  const label = ([x, z]: Vec2) => nearbyStreet({ x, z })
  assert.equal(label(destinations.bridge), 'King’s College Bridge')
  assert.equal(label(stone.pos), stone.name)
  assert.equal(label(garden.pos), garden.name)
  assert.equal(sites.find((s) => s.name === stone.name)?.category, 'Sights')
  assert.match(addressLabels[stone.name], /徐志摩/)
  assert.deepEqual(physicalPosition(stone), node.point)
  const preview = streetViews.find((s) => s.name === stone.name)!
  assert.deepEqual(preview.pos, stone.pos)
  assert.deepEqual(preview.view, node.point)
  for (const pin of [node.point, stone.pos]) {
    const to = safeLanding(world, R, player, pin)!
    assert.deepEqual([to.x, to.z], stone.pos)
    assert.equal(to.pitch, preview.pitch)
    assert.equal(to.yaw, Math.atan2(to.x - node.point[0], to.z - node.point[1]))
  }
})
test('A player walking up to the Xu Zhimo stone stops at its engraved face', () => {
  const { view, yaw, depth } = xuZhimo
  const dx = Math.sin(yaw),
    dz = Math.cos(yaw)
  const { p } = land([view[0] + 2 * dx, view[1] + 2 * dz])
  for (let i = 0; i < 50; i++) {
    motor.move(player, capsule, p, -4 * dx, -4 * dz, false)
    world.step()
  }
  const gap = (p.x - view[0]) * dx + (p.z - view[1]) * dz - depth / 2
  assert.ok(Math.abs(gap - radius) < 0.08, 'Distance from the stone face ' + gap)
})
test('Garden furniture and fence reject pins while the path beside the memorial stays open', () => {
  const [a, b] = xuFence
  const middle: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const { board, view, yaw } = xuZhimo
  const plaque: Vec2 = [
    view[0] + board.x * Math.cos(yaw) + board.z * Math.sin(yaw),
    view[1] - board.x * Math.sin(yaw) + board.z * Math.cos(yaw),
  ]
  for (const pin of [middle, xuBench, plaque]) assert.ok(land(pin).snapped, String(pin))
  assert.ok(!land([-255.4, 35.4]).snapped)
  assert.ok(!land([-262.65, 39.42]).snapped)
})
test('Enclosed courts have clear landings and exact map search results', () => {
  for (const { name, pos } of viewpoints.slice(landmarks.length)) {
    assert.ok(!land(pos).snapped, name)
    assert.deepEqual(resolveWaypoint(name)?.pos, pos, name)
  }
})
test('Rapier and automatic walking agree on the open passage through Gibbs’ Building', () => {
  const path = walkingRoute([-87, -30.78], [-126, -26.69])
  assert.ok(
    path.some(([x, z], i) => {
      if (i === 0 || x > -106.36 || path[i - 1][0] <= -106.36) return false
      const [ax, az] = path[i - 1]
      return Math.abs(az + ((z - az) * (-106.36 - ax)) / (x - ax) + 28.75) < 2.5
    }),
    'route must cross the gate, including steps that span the passage'
  )
  const walk = (offset: number) => {
    const { p } = land([-87, -30.78 + offset])
    for (let i = 0; i < 600; i++) {
      motor.move(player, capsule, p, -4, 0.42, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.1, 'lost ground at ' + JSON.stringify(p))
    }
    return p.x
  }
  assert.ok(walk(0) < -125, 'centreline must reach the Back Lawn')
  assert.ok(walk(5) > -100, 'stonework beside the passage must stop the player')
})
test('Teleport avoids both fixed furniture and dynamic props', () => {
  for (const type of [R.RigidBodyDesc.fixed(), R.RigidBodyDesc.dynamic()]) {
    const prop = world.createRigidBody(type.setTranslation(5, walkHeight(5, -12) + 0.4, -12))
    world.createCollider(R.ColliderDesc.cuboid(0.45, 0.4, 0.45), prop)
    world.step()
    try {
      const { p, snapped } = land([5, -12])
      const offset = distance([p.x, p.z], [5, -12])
      assert.ok(snapped && offset > 0.74 && offset < 1.5)
    } finally {
      world.removeRigidBody(prop)
      world.step()
    }
  }
})
test('The avatar faces travel in all directions and keeps its heading when the camera orbits', () => {
  const { p } = land(destinations.parade)
  const directions = [
    [4, 0],
    [-2, -2],
    [0, 4],
    [-4, 0],
    [0, -4],
  ]
  for (const [dx, dz] of directions) {
    const { yaw, pitch } = p
    motor.move(player, capsule, p, dx, dz, false)
    world.step()
    assert.ok(p.bodyYaw !== undefined && Math.cos(p.bodyYaw - Math.atan2(-dx, -dz)) > 0.999)
    assert.equal(p.yaw, yaw)
    assert.equal(p.pitch, pitch)
    const heading = p.bodyYaw
    p.yaw += 1
    p.pitch = -0.26
    motor.move(player, capsule, p, 0, 0, false)
    world.step()
    assert.equal(p.bodyYaw, heading)
  }
})
test('Ground clicks on King’s Parade walk straight to the mark, even within a single map cell', () => {
  for (const metres of [0.19, 7.42]) {
    const { p } = land(destinations.parade)
    const end: Vec2 = [p.x, p.z - metres]
    const eye = new Vector3(p.x, p.y + 2.1, p.z + 3.8)
    const ray = new Ray(eye, new Vector3(end[0], walkHeight(...end), end[1]).sub(eye).normalize())
    const walk = groundWalk(world, R, ray, p, 60)
    assert.ok(walk)
    const { target, path } = walk
    assert.ok(distance([target.x, target.z], end) < 0.01)
    assert.deepEqual(path.at(-1), [target.x, target.z])
    const guide = followRoute(p, end, target.y, path)
    for (let i = 0; ; i++) {
      assert.ok(i < 130, 'Took a detour on clear pavement')
      const motion = guide.step(p, 4, world.timestep)
      if (typeof motion === 'string') {
        assert.equal(motion, 'arrived')
        assert.ok(distance([p.x, p.z], end) < 0.16)
        break
      }
      // The nearest grid point is behind the walker at spawn.
      assert.ok(motion.z < 0 && Math.abs(motion.x) < 0.01)
      motor.move(player, capsule, p, motion.x, motion.z, false)
      world.step()
    }
  }
})
test('Ground clicks reject sky and stop at the first shop wall instead of selecting pavement beyond it', () => {
  const { p } = land(destinations.parade)
  const eye = new Vector3(p.x, p.y + standingEyeHeight, p.z)
  assert.equal(groundWalk(world, R, new Ray(eye, new Vector3(0, 1, 0)), p, 60), undefined)
  const wall = new Ray(eye, new Vector3(1, -0.1, 0).normalize())
  assert.equal(groundWalk(world, R, wall, p, 60), undefined)
})
test('Ground clicks take a short walk round the market fountain without leaving the square', () => {
  const [x, z] = fountain
  const { p } = land([x - 4, z])
  const end: Vec2 = [x + 4, z]
  const ray = new Ray(new Vector3(x + 4, p.y + 3, z), new Vector3(0, -1, 0))
  const walk = groundWalk(world, R, ray, p, 60)
  assert.ok(walk)
  const guide = followRoute(p, end, walk.target.y, walk.path)
  for (let step = 0; step < 200; step++) {
    const motion = guide.step(p, 4, world.timestep)
    if (motion === 'arrived') break
    if (typeof motion === 'string') assert.fail(motion)
    motor.move(player, capsule, p, motion.x, motion.z, false)
    world.step()
    assert.ok(distance([p.x, p.z], fountain) > 2.2)
  }
  assert.ok(distance([p.x, p.z], end) < 0.16)
})
test('Ground clicks distinguish the raised King’s College Bridge deck from the water beside it', () => {
  const { point, height } = bridgeSection(city.bridges.find((bridge) => bridge.id === 'w12727892')!)
  const { p } = land(point(0.35, 0))
  const down = ([x, z]: Vec2) =>
    groundWalk(world, R, new Ray(new Vector3(x, p.y + 6, z), new Vector3(0, -1, 0)), p, 60)
  const deck = down(point(0.5, 0))
  assert.ok(deck && Math.abs(deck.target.y - height(0.5)) < 0.01)
  assert.equal(down(point(0.5, 8)), undefined)
})
test('Ground clicks trace the floor under a porch and stop on the roof from above', () => {
  const pin = hiltonPoint(0, 1.85)
  const { p } = land(pin)
  const click = (above: number) =>
    groundWalk(world, R, new Ray(new Vector3(pin[0], p.y + above, pin[1]), new Vector3(0, -1, 0)), p, 60)
  const floor = click(1.45)
  assert.ok(floor && Math.abs(floor.target.y - p.y) < 0.05)
  assert.equal(click(6), undefined)
})

test('Ground clicks at Victoria Avenue walk the stairs between coincident map positions', () => {
  const here: Vec2 = [564, -1017.6]
  const top = walkHeight(...here),
    bottom = walkHeight(...here, 1.16)
  assert.ok(top - bottom > 3.5)
  for (const [from, to] of [
    [bottom, top],
    [top, bottom],
  ]) {
    const { p } = land(here, from)
    const ray = new Ray(new Vector3(here[0], to + 1.45, here[1]), new Vector3(0, -1, 0))
    const walk = groundWalk(world, R, ray, p, 60)
    assert.ok(walk && Math.abs(walk.target.y - to) < 0.03)
    const end = assertGuidedWalk(here, here, 5.5, 'click across levels', from, to, walk.path)
    assert.ok(Math.abs(end.y - to) < 0.1)
  }
})

test('Selecting the Mill Lane landing sees past the invisible guard while walking uses the stairs', () => {
  const { p } = land(millStair.entrance)
  const eye = new Vector3(-103.7112, 5.63434, 276.73848)
  const aim = new Vector3(-113.97479, 0.23, 262.40109)
  const ray = new Ray(eye, aim.clone().sub(eye).normalize())
  const hit = world.castRay(new R.Ray(eye, ray.direction), 60, true, R.QueryFilterFlags.ONLY_FIXED)
  assert.ok(hit?.collider.isSensor())
  const walk = groundWalk(world, R, ray, p, 60)
  assert.ok(walk && aim.distanceTo(walk.target) < 0.01)
  const to: Vec2 = [walk.target.x, walk.target.z]
  const end = assertGuidedWalk(millStair.entrance, to, 5.5, 'click on the low landing', p.y, aim.y, walk.path)
  assert.ok(distance([end.x, end.z], to) < 0.16)
  assert.ok(Math.abs(end.y - aim.y) < 0.1)
})

test('Automatic walking in Rapier reaches Sidney Street, the college, courtyard, Cam, market and bridge at different speeds', () => {
  const destinationsWithShops = {
    ...destinations,
    sidney: resolveWaypoint('Sidney Street')!.pos,
    sussex: resolveWaypoint('Sidney Sussex College')!.pos,
    boots: resolveWaypoint('Boots')!.pos,
    modo: resolveWaypoint('MODO')!.pos,
    wasabi: resolveWaypoint('Wasabi')!.pos,
    plaques: resolveWaypoint('Charles Darwin plaques')!.pos,
    opticians: resolveWaypoint('David Clulow')!.pos,
    pharmacy: resolveWaypoint('Superdrug')!.pos,
    lab: resolveWaypoint('Old Cavendish Laboratory')!.pos,
    mill: resolveWaypoint('The Mill')!.pos,
    poem: resolveWaypoint('Xu Zhimo')!.pos,
    garden: resolveWaypoint('Xu Zhimo memorial garden')!.pos,
  }
  for (const [from, to, speed] of [
    ['market', 'sidney', 5],
    ['sidney', 'sussex', 4],
    ['wasabi', 'boots', 4],
    ['boots', 'plaques', 4],
    ['plaques', 'modo', 4],
    ['sidney', 'pharmacy', 4],
    ['pharmacy', 'opticians', 4],
    ['parade', 'lab', 4],
    ['parade', 'mill', 6],
    ['mill', 'dock', 4],
    ['parade', 'court', 4],
    ['court', 'dock', 8],
    ['parade', 'market', 6.4],
    ['parade', 'bridge', 8 * 1.6],
    ['bridge', 'poem', 4],
    ['poem', 'garden', 4],
  ] as const) {
    assertGuidedWalk(destinationsWithShops[from], destinationsWithShops[to], speed, to)
  }
})
test('Western trees keep their collisions and leave the paths open across the layer boundary', () => {
  for (const { id, point } of westernTrees) {
    const [x, z] = point
    // Probe well above the ground so only a trunk should intercept the capsule.
    const centre = { x, y: terrainHeight(x, z) + 1.5, z }
    assert.ok(
      world.intersectionWithShape(centre, player.rotation(), capsule.shape, R.QueryFilterFlags.ONLY_FIXED),
      id
    )
    const pin = snapDestination(point)
    assert.ok(pin && distance(pin, point) > 0.5, id)
  }
  for (const [name, start, end] of [
    ['Burrell’s Walk', [-738.22, -185.36], [-659.41, -198.2]],
    ['Queen’s Road cycle path', [-441.2, -561.7], [-446.92, -504.17]],
  ] as [string, Vec2, Vec2][]) {
    assertGuidedWalk(start, end, 5, name)
    assertGuidedWalk(end, start, 8, name)
  }
})

test('Walk from Silver Street to Mill Lane through the Laundress Lane bollards', () => {
  const { x, z } = spawn('river', 0)
  const street: Vec2 = [x, z]
  for (const reverse of [false, true]) {
    const start = reverse ? destinations.dock : street
    const end = reverse ? street : destinations.dock
    const path = walkingRoute(start, end)
    const metres = path.reduce((s, p, i) => (i ? s + distance(path[i - 1], p) : 0), 0)
    assert.ok(metres < 112, 'detour via Trumpington Street')
    assertGuidedWalk(start, end, reverse ? 12.8 : 4, 'Laundress Lane')
  }
})
test('The Quayside boardwalk stays open on the deck and closed on the river side', () => {
  for (const [id, start, end] of [
    ['w1421108253', [-24, -679.2], [4.8, -733.4]],
    ['w48650737', [4.8, -733.4], [57.7, -853.2]],
    ['w1421108252', [10, -731], [4.8, -733.4]],
    ['w3992997', [-24, -679.2], [10, -731]],
  ] as [string, Vec2, Vec2][]) {
    assertGuidedWalk(start, end, 4, id)
    assertGuidedWalk(end, start, 5.5, id)
  }
  for (const id of ['w1421108253', 'w48650737']) {
    const way = region.roads.find((f) => f.id === id)!
    const [x, z] = way.points[1],
      [u, v] = way.points[2]
    const d = Math.hypot(u - x, v - z)
    const a = (x + u) / 2,
      b = (z + v) / 2
    const { p } = land([a, b])
    for (let tick = 0; tick < 45; tick++) {
      motor.move(player, capsule, p, (5 * (v - z)) / d, (5 * (x - u)) / d, tick === 1)
      world.step()
    }
    assert.ok(Math.hypot(p.x - a, p.z - b) < 0.7, id)
  }
})
test('Mill Lane steps connect the street to the ticket queue, hire berth and public path', () => {
  const counter: Vec2 = [-109.65, 276.54]
  const berth = millPoint(millGate.u, -0.75)
  const path = millPoint(7.5, 1.23)
  const midway = millStairPoint((millStair.top + millStair.bottom) / 2)
  for (const stop of [counter, berth, path]) {
    assert.equal(land(stop).snapped, false)
    const down = assertGuidedWalk(destinations.dock, stop, 4, 'down from Mill Lane')
    assert.ok(distance([down.x, down.z], stop) < 0.25)
    assert.ok(Math.abs(down.y - walkHeight(...stop)) < 0.03)
    const up = assertGuidedWalk(stop, destinations.dock, 12.8, 'back to Mill Lane')
    assert.ok(up.y >= millStair.apron)
  }
  assert.equal(land(midway).snapped, false)
  assertGuidedWalk(midway, counter, 6.4, 'replanning halfway down the steps')
  assertGuidedWalk(counter, berth, 6.4, 'from the ticket window through the hire gate')
})
test('A new route on the Mill Lane landing keeps walking past a turn already taken', () => {
  const gate = millPoint(millGate.u, -0.75)
  const legs: [Vec2, Vec2, Vec2][] = [
    [millStairPoint(millStair.top - 0.3), gate, millStair.turn],
    [millPoint(millGate.u, 0.35), millPoint(25, -0.75), gate],
    [
      [-108.81, 272.77],
      [-109.65, 276.5],
      [-109.65, 276.5],
    ],
  ]
  for (const [start, target, ahead] of legs) {
    const [x, z] = start
    const next = walkingRoute(start, target)[1]
    assert.ok((next[0] - x) * (ahead[0] - x) + (next[1] - z) * (ahead[1] - z) > 0, 'backtrack at ' + start)
  }
})
test('Sprinting down the Mill Lane steps keeps contact with the flight', () => {
  assertStairRun(millStairPoint(millStair.top), millStairPoint(millStair.bottom))
})
test('A running jump from Mill Lane lands on the quay inside the hire rail', () => {
  for (const held of [false, true]) {
    const { p } = land(millStairPoint(millStair.top - 0.4))
    const rail = millPoint(0.85, 0)
    const angle = Math.atan2(rail[1] - p.z, rail[0] - p.x)
    // Reach the rail above its top bar, then release the movement key.
    for (let i = 0; i < 75; i++) {
      const speed = i < 28 ? 12.8 : 0
      motor.move(
        player,
        capsule,
        p,
        speed * Math.cos(angle),
        speed * Math.sin(angle),
        i === 1 && 'variable',
        held
      )
      world.step()
      if (i === 27) assert.ok(p.y > (held ? 2.65 : 1.8) && distance([p.x, p.z], rail) < 0.6)
    }
    assert.equal(millQuayAt(p.x, p.z), 'quay')
    assert.ok(Math.abs(p.y - millGate.height) < 0.03)
  }
})
test('Walk from the Mill Lane kiosk to the self-hire punt, up the ramp and back onto the path', () => {
  const berth = resolveWaypoint('hire a punt')!
  assert.deepEqual(searchWaypoints('self hire')[0], berth)
  assert.deepEqual(resolveWaypoint('punts')?.pos, destinations.dock)
  const landing = safeLanding(world, R, player, berth.pos)!
  assert.ok(!landing.snapped && Math.abs(landing.yaw! - millBerth.yaw - Math.PI) < 0.001)
  const p = assertGuidedWalk(destinations.dock, berth.pos, 4, berth.name)
  const s = Math.sin(landing.yaw!),
    c = Math.cos(landing.yaw!)
  function pace(forward: number, sideways = 0) {
    motor.move(player, capsule, p, sideways * c - forward * s, -sideways * s - forward * c, false)
    world.step()
  }
  const shoreward = () => (p.x - millBerth.x) * s + (p.z - millBerth.z) * c
  const across = () => (p.x - millBerth.x) * c - (p.z - millBerth.z) * s
  // Even with the punt absent the pontoon remains safe to stand on.
  for (let i = 0; i < 80; i++) pace(4)
  assert.ok(Math.abs(p.y - millGate.height) < 0.02)
  assert.ok(shoreward() > 3.7 && shoreward() < 4.25 && Math.abs(across()) < 0.2)
  // The ramp opens onto the entire pontoon. Sidestep to the neighbouring berth and back.
  for (let i = 0; i < 30; i++) pace(0, 4)
  assert.ok(Math.abs(across() - (millSlots[2] - millGate.u)) < 0.3 && shoreward() > 3.7)
  for (let i = 0; i < 30; i++) pace(0, -4)
  assert.ok(Math.abs(across()) < 0.2 && shoreward() > 3.7)
  for (let i = 0; i < 50; i++) pace(-4)
  assert.ok(distance([p.x, p.z], berth.pos) < 0.7 && Math.abs(p.y - walkHeight(p.x, p.z)) < 0.03)
})
test('Map walks use the gangway, stairs and open bank to reach the actual hire decks', () => {
  const terrace = resolveWaypoint('Anchor Terrace')!.pos
  assert.equal(land(terrace).snapped, false)
  for (const speed of [4, 12.8]) {
    const stop = assertGuidedWalk(destinations.parade, terrace, speed, 'Anchor Terrace')
    assert.ok(Math.abs(stop.y - walkHeight(...terrace)) < 0.03)
    assert.ok(distance([stop.x, stop.z], terrace) < 0.2)
    assertGuidedWalk(terrace, destinations.parade, speed, 'ascending from Anchor Terrace')
    assertGuidedWalk(anchorSteps.side(0, 0.6), terrace, speed, 'replanning on the steps')
    assertGuidedWalk(terrace, anchorSteps.side(0, 0.4), speed, 'meeting someone on the steps')
  }
  const decks = [
    millSlots.map((u) => millPoint(u, -0.75)),
    anchorSlots.map((u) => dockPoint(u, 0.1)),
    southSlots.map((u) => southPoint(u - 0.7, 0.65)),
  ]
  for (const [i, stops] of decks.entries()) {
    const { name, pos } = hireApproaches[i]
    for (const stop of stops) {
      assertGuidedWalk(pos, stop, 5.5, name + ' out')
      assertGuidedWalk(stop, pos, 5.5, name + ' back')
    }
    assertGuidedWalk(stops[0], stops.at(-1)!, 5.5, name + ' along deck')
  }
})
test('The Anchor porch keeps its street-level approach above the landing and stairs', () => {
  const porch = dockPoint(1.15, -3.92)
  const terrace = resolveWaypoint('Anchor Terrace')!.pos
  const silver = bridgeSection({ id: 'w13488289' })
  // The first clear position around the porch rail used to be 2.92 m below it.
  const upper = land(porch)
  assert.ok(upper.snapped && Math.abs(upper.p.y - walkHeight(...porch)) < 0.05)
  assert.ok(distance([upper.p.x, upper.p.z], porch) < 0.6)
  for (const pin of [anchorSteps.side(1, 0.22), silver.point(-0.1, 0.03 - silver.w)]) {
    const { p } = land(pin)
    assert.ok(Math.abs(p.y - walkHeight(...pin)) < 0.5)
  }
  const up = assertGuidedWalk(terrace, porch, 4, 'up to the porch')
  const down = assertGuidedWalk(porch, terrace, 12.8, 'down to the landing')
  assert.ok(Math.abs(up.y - upper.p.y) < 0.05 && Math.abs(down.y - walkHeight(...terrace)) < 0.05)
})
test('Granta Place pins and walks pass between the boat shed and the river', () => {
  const pin: Vec2 = [-96.54, 325.07]
  const stop = snapDestination(pin)!
  assert.ok(distance(stop, pin) < 0.25 && streetClear(...stop, 0.55))
  const bend: Vec2 = [-95.11, 328.21]
  const approach = hireApproaches[2].pos
  // Leaving the road crosses the kerb just as the bank drops away.
  assertGuidedWalk([-92.3, 305.8], bend, 12.8, 'sprinting down from Granta Place')
  for (const speed of [4, 12.8]) {
    assertGuidedWalk(approach, bend, speed, 'past the boathouse')
    assertGuidedWalk(bend, approach, speed, 'returning to the landing')
  }
})
test('Walk onto every hire punt and back via the three landing stages', () => {
  const [mill, anchor, granta] = hireApproaches
  for (const { name, pos } of [anchor, granta]) {
    assert.deepEqual(resolveWaypoint(name), { name, pos })
    assertGuidedWalk(destinations.dock, pos, 4, name)
  }
  const routes = [
    ...millSlots.map((u) => [mill.pos, millPoint(millGate.u, -0.75), millPoint(u, -0.75)]),
    ...anchorSlots.map((u) => [anchor.pos, anchorSteps.side(0, 1.08), dockPoint(1.4, 0.1), dockPoint(u, 0.1)]),
    ...southSlots.map((u) => [granta.pos, southPoint(u - 0.7, -2.2), southPoint(u - 0.7, 0.88)]),
  ]
  assert.equal(routes.length, hireBerths.length)
  for (const [i, b] of hireBerths.entries()) {
    const route = routes[i]
    const { p, snapped } = land(route[0])
    assert.ok(!snapped)
    function walk([x, z]: Vec2, steps = 500) {
      for (let t = 0; t < steps; t++) {
        const dx = x - p.x,
          dz = z - p.z
        const d = Math.hypot(dx, dz)
        if (d < 0.035) return true
        motor.move(player, capsule, p, (4 * dx) / d, (4 * dz) / d, false)
        world.step()
      }
      return false
    }
    for (const point of route.slice(1)) assert.ok(walk(point), 'toward boat ' + i)
    // The bank wall stops a walking capsule at the boarding threshold.
    assert.ok(!walk([b.x, b.z], 50))
    const s = Math.sin(b.yaw),
      c = Math.cos(b.yaw)
    assert.ok(Math.abs((p.x - b.x) * s + (p.z - b.z) * c + 4.11) < 0.1, 'bow ' + i)
    assert.ok(Math.abs((p.x - b.x) * c - (p.z - b.z) * s) < 0.1, 'centre ' + i)
    assert.ok(Math.abs(p.y - b.height) < 0.02, 'height ' + i)
    for (const point of route.reverse()) assert.ok(walk(point), 'ashore from boat ' + i)
  }
})
test('Address labels, unit numbers and neighbouring doors lead to the right storefront', () => {
  for (const [name, address] of Object.entries(frontageAddresses)) {
    const place = resolveWaypoint(name)
    assert.equal(place?.name, name)
    assert.equal(addressLabels[name], address)
    assert.deepEqual(resolveWaypoint(address), place, address)
    assert.equal(searchWaypoints(address)[0]?.name, name)
  }
  assert.equal(resolveWaypoint('1 Botolph Lane')?.name, 'Espresso Lane')
  assert.equal(resolveWaypoint('1a Botolph Ln')?.name, 'Bodies in the Bookshop · Botolph Lane')
  assert.equal(resolveWaypoint('Unit 1, 18 Market Street')?.name, 'Tortilla')
  assert.deepEqual(
    searchWaypoints('18 Market Street')
      .slice(0, 2)
      .map((s) => s.name),
    ['Five Guys', 'Tortilla']
  )
  assert.equal(resolveWaypoint('19–22 Market Street')?.name, '19–22 Market Street')
  assert.equal(resolveWaypoint('Optical Express Market Hill')?.name, 'Optical Express · 39–41 Petty Cury')
  for (const [name, category] of [
    ['Bodies in the Bookshop · Botolph Lane', 'Shops'],
    ['Giles & Co · 4 Trinity Street', 'Shops'],
    ['Honest Burgers · Corn Exchange Street', 'Food'],
    ['Franco Manca · 15 Market Hill', 'Food'],
  ])
    assert.equal(sites.find((s) => s.name === name)?.category, category, name)
})

test('Map subjects, original shop pins and search select the same approach', () => {
  function arrival(point: Vec2, { name, pos, y }: Waypoint) {
    const landing = safeLanding(world, R, player, point, y)
    assert.ok(landing, 'No safe landing for ' + name)
    if (y !== undefined) {
      assert.ok(Math.abs(landing.y - y) < 0.04, 'Wrong floor at ' + name)
      if (point === pos) assert.ok(!landing.snapped, 'Displaced ' + name + ' to ' + [landing.x, landing.z])
    }
    // Only the raw pin may have been snapped. The final pose must agree.
    return [landing.x, landing.y, landing.z, landing.yaw, landing.pitch]
  }
  for (const place of mapDirectory) {
    const pin = physicalPosition(place)
    assert.deepEqual(publicApproach(pin, place.y), place.pos, place.name)
    if (pin === place.pos && place.y === undefined) continue
    const target = arrival(place.pos, place)
    if (pin !== place.pos) assert.deepEqual(arrival(pin, place), target, place.name)
  }
  for (const [id, name] of Object.entries(frontageNodes)) {
    const pin = city.pois.find((site) => site.id === id)!.point
    const place = resolveWaypoint(name)!
    assert.equal(place.name, name, id)
    assert.deepEqual(publicApproach(pin), place.pos, id)
  }
  // A click on a solid can be off by half a pixel on each axis.
  for (const name of ['Boots', 'Parker Library', 'Caius Chapel', 'Central Cinema']) {
    const place = resolveWaypoint(name)!
    const [x, z] = physicalPosition(place)
    const blocked: Vec2 = [x - 0.11, z - 0.11]
    assert.ok(!streetClear(...blocked))
    assert.deepEqual(publicApproach(blocked), place.pos, name)
  }
  // Across the same pixel at Boots the pavement is clear.
  const [x, z] = physicalPosition(resolveWaypoint('Boots')!)
  const clear: Vec2 = [x + 0.11, z - 0.11]
  assert.ok(streetClear(...clear))
  assert.deepEqual(publicApproach(clear), clear)
})

test('Enclosed views offer a reachable gate without replacing a walk within the court', () => {
  for (const [query, entrance] of [
    ['Trinity Chapel', 'Trinity Great Gate'],
    ['Nevile’s Court', 'Trinity Great Gate'],
    ['Sherlock Library', 'St Catharine’s College'],
    ['St Catharine’s Main Court', 'St Catharine’s College'],
    ['Catz Chapel', 'St Catharine’s College'],
    ['Christ’s Chapel', 'Christ’s College'],
    ['Corpus Christi Chapel', 'Corpus Christi College'],
    ['Marlowe plaque', 'Corpus Christi College'],
  ]) {
    const view = resolveWaypoint(query)!
    const { path, gate } = walkingOptions(destinations.parade, view)
    assert.deepEqual(path, [], query)
    assert.deepEqual(gate, resolveWaypoint(entrance), query)
    assert.notDeepEqual(gate!.pos, view.pos)
    const to = safeLanding(world, R, player, physicalPosition(view))!
    assert.deepEqual([to.x, to.z], view.pos, query)
  }
  const court = resolveWaypoint('St Catharine’s Main Court')!
  const chapel = resolveWaypoint('Catz Chapel')!
  const local = walkingOptions(court.pos, chapel)
  assert.ok(local.path.length)
  assert.equal(local.gate, undefined)
  assertGuidedWalk(court.pos, chapel.pos, 4, chapel.name)
  assertGuidedWalk(chapel.pos, court.pos, 4, court.name)
  // Neither this other enclosed court nor its street gate is reachable.
  const other = resolveWaypoint('Trinity Chapel')!
  assert.deepEqual(walkingOptions(court.pos, other), { path: [] })
  assert.deepEqual(walkingOptions(destinations.parade, { name: 'Dropped pin', pos: other.pos }), { path: [] })
})

test('The public end of Dead Man’s Alley is reachable in both directions and stops at the gate', () => {
  const alley = resolveWaypoint("Dead Man's Alley")!
  const court = resolveWaypoint('Parsons Court')!
  assert.deepEqual(publicApproach([148.29, -10.47]), alley.pos)
  assertGuidedWalk(destinations.parade, court.pos, 5.5, court.name)
  assertGuidedWalk(court.pos, alley.pos, 4, alley.name)
  assertGuidedWalk(alley.pos, destinations.parade, 5.5, 'Returning from the gate')
  assert.deepEqual(walkingRoute(alley.pos, [143.9, -7.6]), [])
})

test('College and museum rooms keep their own pins but send visitors to the public gates', () => {
  const gate = resolveWaypoint("Christ's College")!
  assert.equal(gate.name, christsGate.name)
  assert.deepEqual(gate, resolveWaypoint('Christ’s College Great Gate'))
  assert.deepEqual(physicalPosition(gate), [304.57, -141.68])
  assert.deepEqual(publicApproach(physicalPosition(gate)), gate.pos)
  assert.equal(sites.find((s) => s.name === gate.name)?.category, 'Colleges')
  assert.notDeepEqual(resolveWaypoint('Hobson Street cycle court')?.pos, gate.pos)
  assert.notDeepEqual(resolveWaypoint('Christ’s College Chapel')?.pos, gate.pos)
  const arch = viewpoints.find((v) => v.name === 'Museum of Zoology')!
  for (const [name, entrance] of [
    ['Whale Café', arch],
    ['Upper Hall', christsGate],
    ["Christ's College Library", christsGate],
  ] as const) {
    const place = resolveWaypoint(name)!
    const pin = physicalPosition(place)
    assert.equal(place.name, name)
    assert.match(addressLabels[name], /Exterior only/)
    assert.ok(distance(pin, entrance.pos) > 30, name)
    assert.deepEqual(place.pos, entrance.pos)
    assert.deepEqual(publicApproach(pin), entrance.pos)
    const to = safeLanding(world, R, player, pin)!
    assert.deepEqual([to.x, to.z], entrance.pos)
    assert.equal(to.yaw, Math.atan2(to.x - entrance.view[0], to.z - entrance.view[1]))
    assertGuidedWalk(destinations.parade, place.pos, 5.5, name)
  }
})

test('Nearby and historic shop aliases resolve to the right side of the street', () => {
  for (const [query, name] of [
    ['2648', '14A Trinity Street'],
    ['14 Trinity Street', 'Free People'],
    ['29 Trinity Street', 'Seasalt'],
    ['31 Trinity Street', 'SageBrown'],
    ['9A Kings Parade', 'Ittou Noodle Bar'],
    ['PH', 'Philip Helliar'],
    ['Campkins Future Vision', 'Campkins Cameras'],
    ['4 Rose Crescent', 'Cellini'],
    ['5 Rose Crescent', 'Molton Brown'],
    ['5A Rose Crescent', 'La Raza'],
    ['6 Rose Crescent', 'Jimmy Fairly'],
    ['Unit A, 59 Sidney Street', 'Pizza Pilgrims'],
    ['59 Sidney Street', 'Joshua Taylor Building'],
    ['13 Sidney Street', 'Next'],
  ])
    assert.equal(resolveWaypoint(query)?.name, name, query)
  const next = resolveWaypoint('Next')!
  assert.deepEqual(publicApproach([258.71, -237.44]), next.pos)
  assert.equal(sites.find((s) => s.name === '14A Trinity Street')?.category, 'Services')
  assert.equal(sites.find((s) => s.name === 'Tapi Carpets')?.category, 'Shops')
  const stops = ['Neal’s Yard Remedies', 'Cellini', 'La Raza', 'McDonald’s', 'Loake', '12 Rose Crescent']
  for (let i = 1; i < stops.length; i++) {
    const a = resolveWaypoint(stops[i - 1])!,
      b = resolveWaypoint(stops[i])!
    assertGuidedWalk(a.pos, b.pos, 4, b.name)
    assertGuidedWalk(b.pos, a.pos, 4, a.name)
  }
})

test('The Anchor reaches the riverside door from Silver Street and back', () => {
  const pub = resolveWaypoint('Anchor Pub')!
  const door = city.entrances.find((n) => n.id === 'n1769222811')!.point
  assert.equal(pub.name, 'The Anchor')
  assert.deepEqual(physicalPosition(pub), door)
  assert.deepEqual(publicApproach(door), pub.pos)
  assert.deepEqual(publicApproach([-123.35, 228.9]), pub.pos)
  const to = safeLanding(world, R, player, door)!
  assert.deepEqual([to.x, to.z], pub.pos)
  assert.equal(to.yaw, Math.atan2(to.x - door[0], to.z - door[1]))
  const bridge = resolveWaypoint('Mathematical Bridge')!.pos
  for (const start of [destinations.parade, bridge]) {
    assertGuidedWalk(start, pub.pos, 4, pub.name)
    assertGuidedWalk(pub.pos, start, 4, 'Leaving The Anchor')
  }
})

test('Free School Lane has a separate Social Anthropology door south of Old Cavendish', () => {
  const department = resolveWaypoint('Department of Social Anthropology')!
  const entrance = city.entrances.find((p) => p.id === 'n921621548')!
  assert.equal(department.name, 'Social Anthropology')
  assert.deepEqual(physicalPosition(department), entrance.point)
  assert.deepEqual(publicApproach(entrance.point), department.pos)
  assert.deepEqual(publicApproach([110, 89]), department.pos)
  assert.notDeepEqual(department.pos, resolveWaypoint('Old Cavendish Laboratory')?.pos)
  assert.equal(streetPreview(department.name), undefined)
  assertGuidedWalk(destinations.parade, department.pos, 5.5, department.name)
})

test('The market aisle is walkable back out and shared buildings keep separate destinations', () => {
  const stall = resolveWaypoint("Coe's Fruit")!
  assertGuidedWalk(stall.pos, destinations.market, 4, stall.name)
  const main = resolveWaypoint("Jack's Gelato")!
  const second = resolveWaypoint('7 All Saints Passage')!
  assert.equal(main.name, resolveWaypoint('6 Benet St')?.name)
  assert.ok(distance(main.pos, second.pos) > 400)
  for (const s of [main, second]) assert.equal(sites.find((p) => p.name === s.name)?.category, 'Food')
  const oldPin = city.pois.find((n) => n.id === 'n4566837192')!.point
  assert.deepEqual(publicApproach(oldPin), resolveWaypoint('17 Rose Crescent')?.pos)
  assert.deepEqual(publicApproach([58.32, -91.85]), resolveWaypoint('G. David')?.pos)
  assert.deepEqual(publicApproach([74, -95]), [74, -95])
  const college = resolveWaypoint('Blue Boar R, S and T')!
  assert.deepEqual(publicApproach(college.pos), college.pos)
})

test('Regional landmarks land facing their subjects and have a walking route from King’s Parade', () => {
  for (const { tags } of region.pois)
    assert.ok(
      regionalApproaches.some((v) => v.name === tags.name),
      tags.name
    )
  for (const { pos: point, view, name, pitch } of regionalApproaches) {
    assert.ok(
      sites.some((site) => site.name === name),
      name
    )
    assert.deepEqual(resolveWaypoint(name)?.pos, point, name)
    const target = safeLanding(world, R, player, point)
    assert.ok(target && !target.snapped && target.yaw !== undefined, name)
    assert.ok(Math.cos(target.yaw - Math.atan2(point[0] - view[0], point[1] - view[1])) > 0.999, name)
    if (pitch !== undefined) assert.equal(target.pitch, pitch)
    const route = walkingRoute(destinations.parade, point)
    assert.ok(route.length && distance(route.at(-1)!, point) < 1.5, name)
  }
})
test('The street search targets the playable side of the roads along the boundary', () => {
  for (const name of [
    'Tavistock Road',
    'Carisbrooke Road',
    'Gilbert Road',
    'High Street',
    'Camside',
    'Brooks Road',
    'Perne Road',
    'Cherry Hinton Road',
    'Hinton Avenue',
    'Cavendish Avenue',
    'Luard Road',
    'Brooklands Avenue',
    'Driftway',
  ]) {
    const goal = resolveWaypoint(name)
    assert.equal(goal?.name, name)
    assert.ok(goal && withinCity(...goal.pos, 1), name)
    const target = safeLanding(world, R, player, goal.pos)
    assert.ok(target && !target.snapped && target.yaw !== undefined, name)
    assert.equal(nearbyStreet(target), name)
    const end = walkingRoute(destinations.parade, goal.pos).at(-1)
    assert.ok(end && distance(end, goal.pos) < 1, name)
    assert.equal(nearbyStreet({ x: end[0], z: end[1] }), name)
  }
  assert.equal(resolveWaypoint('Chesterton High Street')?.name, 'High Street')
})
test('Grantchester searches distinguish the village, meadow walk and Newnham street', () => {
  const village = resolveWaypoint('Grantchester')!
  const walk = resolveWaypoint('Grantchester Meadows walk')!
  const trumpington = resolveWaypoint('Trumpington')!
  assert.deepEqual(resolveWaypoint('High Street, Chesterton'), resolveWaypoint('High Street'))
  assert.notDeepEqual(village.pos, resolveWaypoint('High Street')?.pos)
  for (const name of ['Grantchester village', 'High Street, Grantchester', 'Grantchester High St'])
    assert.deepEqual(resolveWaypoint(name), village)
  assert.equal(nearbyStreet({ x: village.pos[0], z: village.pos[1] }), 'High Street')
  assert.deepEqual(resolveWaypoint('High Street, Trumpington'), trumpington)
  assert.notDeepEqual(trumpington.pos, village.pos)
  assert.notDeepEqual(trumpington.pos, resolveWaypoint('Trumpington Street')?.pos)
  assert.equal(nearbyStreet({ x: trumpington.pos[0], z: trumpington.pos[1] }), 'High Street')
  assert.equal(resolveWaypoint('Grantchester Meadows')?.name, 'Grantchester Meadows')
  assert.equal(resolveWaypoint('The Footpath')?.name, 'The Footpath')
  assert.deepEqual(resolveWaypoint('Grantchester FP 1'), walk)
  assert.equal(nearbyStreet({ x: walk.pos[0], z: walk.pos[1] }), 'Grantchester Meadows cycleway')
  const end = walkingRoute(village.pos, walk.pos).at(-1)
  assert.ok(end && distance(end, walk.pos) < 1.5)
})
test('Regional aliases follow the published map and keep the main railway station distinct', () => {
  assert.equal(resolveWaypoint('station')?.name, 'Cambridge Railway Station')
  for (const [id, query] of [
    ['w1112317383', 'Coton Reserve'],
    ['n23721489', 'Grantchester High Street'],
    ['n3357906643', 'Trumpington High Street'],
    ['w1320049449', 'Perse swimming pool'],
    ['n18352150', 'High Street, Fen Ditton'],
    ['n21139880', 'Barnwell, Cambridge'],
    ['n1993437425', 'Cambridge North station'],
    ['n21139878', 'Chesterton, Cambridge'],
    ['n21449692', 'Orchard Park, Cambridge'],
  ]) {
    const destination = region.pois.find((p) => p.id === id)
    const stop = resolveWaypoint(query)
    assert.ok(destination && stop, query)
    assert.equal(stop.name, destination.tags.name, query)
    assert.deepEqual(stop.pos, destination.point, query)
    assert.ok(withinCity(...stop.pos, 1), query)
    const pin = physicalPosition(stop)
    assert.ok(withinCity(...pin, 1), query)
    assert.deepEqual(publicApproach(pin), stop.pos, query)
  }
})
test('A village view does not redirect a walk to the driveway in the distance', () => {
  const drive = region.roads.find((f) => f.id === 'w211736230')!
  const end = drive.points.at(-1)!
  assert.deepEqual(publicApproach(end), end)
  const route = walkingRoute(drive.points[0], end)
  assert.ok(route.length && distance(route.at(-1)!, end) < 1.5)
})
test('Homerton College faces Mary Allan from Hills Road and keeps its street namesake distinct', () => {
  const stop = resolveWaypoint('Homerton')!
  assert.equal(stop.name, 'Homerton College')
  assert.deepEqual(resolveWaypoint('Mary Allan Building'), stop)
  assert.deepEqual(resolveWaypoint('Homerton College Porters’ Lodge'), stop)
  assert.equal(nearbyStreet({ x: stop.pos[0], z: stop.pos[1] }), 'Hills Road')
  assert.equal(nearbyStreet({ x: 1424.4, z: 2077 }), 'Hills Road (cycleway)')
  assert.equal(resolveWaypoint('Homerton Street')?.name, 'Homerton Street')
  assert.equal(sites.find((s) => s.name === stop.name)?.category, 'Colleges')
  const lodge = region.buildings.find((b) => b.id === 'w148113995')!
  assert.ok(occupies(...physicalPosition(stop), lodge, 0.2))
  assert.ok(streetClear(...stop.pos, 0.5))
  assert.equal(land(stop.pos).snapped, false)
  assert.equal(streetClear(1414.84, 2073.2), false) // the signed rail between the two gates
  assert.ok(streetClear(1413.73, 2066.75, 0.6) && streetClear(1418.34, 2078.72, 0.6))
  assertGuidedWalk(stop.pos, [1375.2, 2085.85], 4, 'Hills Road to the lodge forecourt')
  for (const id of ['w148113995', 'w148113986', 'w148113996', 'w148113985', 'w1054171495', 'w1054171496']) {
    const building = region.buildings.find((b) => b.id === id)
    assert.ok(building && building.points.every(([x, z]) => withinCity(x, z, 1)), id)
  }
})
test('The new riverbanks stop walkers while the Brooklands Avenue and Hills Road bridges stay open', () => {
  assert.equal(streetClear(599.9, 1720, 0), false) // Vicar’s Brook
  assert.equal(streetClear(671.4, 2002.4, 0), false) // Hobson’s Brook
  assert.equal(land([528.6, 1388]).snapped, false)
  assert.equal(land([1199.4, 1478.3]).snapped, false)
  const stop = resolveWaypoint('Homerton College')!.pos
  assertGuidedWalk(resolveWaypoint('Brooklands Avenue')!.pos, stop, 7.5, 'Brooklands to Homerton')
  assertGuidedWalk(stop, resolveWaypoint('Cambridge Station')!.pos, 7.5, 'Homerton to station')
})
test('Rapier auto-walk crosses the centre, reaches both sides of the railway and returns over the Cam', () => {
  for (const [from, to] of [
    ['Eddington', 'Cambridge Station'],
    ['King’s Parade', 'Cambridge Central Mosque'],
    ['Bridge of Sighs', 'King’s Parade'],
  ]) {
    assertGuidedWalk(resolveWaypoint(from)!.pos, resolveWaypoint(to)!.pos, 7.5, from + ' to ' + to)
  }
})
test('A route or a teleport close to the parapet stays on the intended side of the deck', () => {
  const edge: Vec2 = [1712.9583, -1098.5942]
  const away: Vec2 = [1711.02, -1102.86]
  const level = walkHeight(...edge)
  assert.ok(level - terrainHeight(...edge) > 2)
  for (const [a, b] of [
    [edge, away],
    [away, edge],
  ]) {
    const path = walkingRoute(a, b, walkHeight(...a), walkHeight(...b))
    assert.ok(path.length && path.every((p) => Math.abs(walkHeight(...p) - level) < 0.5))
    assertGuidedWalk(a, b, 5.5, 'Equiano Bridge')
  }
  const rail: Vec2 = [566.38855, -1053.27346]
  const upper = land(rail)
  assert.ok(upper.snapped && Math.abs(upper.p.y - walkHeight(...rail)) < 0.1)
  // A little farther south the towpath is open under the parapet.
  const towpath: Vec2 = [566.8, -1017.6]
  const lower = land(towpath, 1.2)
  assert.ok(lower.p.y < walkHeight(...towpath) - 3)
})
test('Guided walks reach Victoria Avenue and Hills Road through the side steps', () => {
  // The two Victoria flights join separate paths. On Hills Road the
  // level return is part of the same way as the steps.
  const points = (id: string) => region.roads.find((f) => f.id === id)!.points
  for (const [id, landing] of [
    ['w1131980869', 'w127722320'],
    ['w127722319', 'w1131980868'],
    ['w108856416', 'w108856416'],
  ]) {
    const [foot, turn] = points(id)
    const top = points(landing).at(-1)!
    assert.ok(walkHeight(...top) > walkHeight(...foot) + 2, id)
    assert.equal(land(turn).snapped, false, id)
    for (const [a, b] of [
      [foot, top],
      [top, foot],
    ]) {
      const path = walkingRoute(a, b)
      const length = path.slice(1).reduce((s, p, i) => s + distance(path[i], p), 0)
      assert.ok(path.length && length < distance(foot, turn) + distance(turn, top) + 3, id)
      assertGuidedWalk(a, b, 5.5, id)
    }
  }
})
test('Victoria Avenue and its towpath connect by the steps even at identical map positions', () => {
  const here: Vec2 = [564, -1017.6]
  const upper = walkHeight(...here),
    lower = walkHeight(...here, 1.16)
  assert.ok(upper > lower + 3.5)
  // Repeat with a warm route cache. The same X/Z on a different floor
  // must not be mistaken for the final cell on the previous journey.
  for (const [from, to] of [
    [lower, upper],
    [upper, lower],
    [lower, upper],
  ]) {
    const path = walkingRoute(here, here, from, to)
    const length = path.slice(1).reduce((s, p, i) => s + distance(path[i], p), 0)
    assert.ok(length > 40 && length < 60, 'unexpected crossing distance ' + length)
    const end = assertGuidedWalk(here, here, 5.5, 'towpath to bridge or back', from, to)
    assert.ok(Math.abs(end.y - to) < 0.1)
  }
})
test('Running down the west steps of Crusoe Bridge follows the full flight', () => {
  const [top, foot] = region.roads.find((way) => way.id === 'w104111897')!.points
  assertStairRun(top, foot)
})
function assertStairRun(top: Vec2, foot: Vec2) {
  const length = distance(top, foot)
  const dx = (foot[0] - top[0]) / length,
    dz = (foot[1] - top[1]) / length
  // Cross the break in grade at several phases of the physics tick.
  for (const runUp of [0.8, 0.857, 0.95]) {
    const { p } = land([top[0] - runUp * dx, top[1] - runUp * dz])
    let travelled = -runUp
    for (let i = 0; i < 60 && travelled < length - 0.15; i++) {
      motor.move(player, capsule, p, dx * 12.8, dz * 12.8, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z, p.y)
      assert.ok(gap > -0.03 && gap < 0.13, 'lost contact with the steps by ' + gap)
      travelled = (p.x - top[0]) * dx + (p.z - top[1]) * dz
    }
    assert.ok(travelled >= length - 0.15, 'did not reach the foot of the stairs')
  }
}
test('A map pin beside the Hills Road steps stays outside the handrail', () => {
  const pin: Vec2 = [1226.97, 1511.51]
  const path: Vec2 = [1230, 1514.05]
  const cell = snapDestination(pin)
  assert.ok(cell && distance(pin, cell) < 1)
  assert.ok(Math.abs(walkHeight(...cell) - walkHeight(...pin)) < 0.1)
  assertGuidedWalk(pin, path, 5.5, 'away from the handrail')
  assertGuidedWalk(path, pin, 5.5, 'towards the handrail')
})
test('Jesus Lock stays directly connected across the 1.65 m footbridge', () => {
  const way = region.roads.find((way) => way.id === 'w30335817')!
  const a = way.points[0],
    b = way.points.at(-1)!
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    const path = walkingRoute(from, to)
    const length = path.slice(1).reduce((s, p, i) => s + distance(path[i], p), 0)
    assert.ok(length > 50 && length < 60, 'unexpected footbridge route ' + length)
    assertGuidedWalk(from, to, 5.5, 'Jesus Lock')
  }
})
test('Jesus Lock clears the rail before turning onto the Jesus Green cycleway', () => {
  const lock = resolveWaypoint('Jesus Lock')!.pos
  const cycleway = region.roads.find((way) => way.id === 'w3992974')!
  for (const point of cycleway.points.slice(0, 2)) {
    assertGuidedWalk(lock, point, 4, 'Off the footbridge')
    assertGuidedWalk(point, lock, 4, 'Onto the footbridge')
  }
})
test('Rapier reaches all Green Street approaches in order and crosses the bend in both directions', () => {
  const east = resolveWaypoint('Green Street')!.pos
  let here = east
  for (const site of [...greenFronts].sort((a, b) => b.pos[0] - a.pos[0])) {
    const next = site.pos as Vec2
    assertGuidedWalk(here, next, 4, site.name)
    here = next
  }
  assertGuidedWalk(here, east, 5.5, 'East towards Sidney Street')
})

test('The graded walk to Wilkins staircase A stays open up to the low sill', () => {
  const court: Vec2 = [-24.56, 0.06]
  const sill: Vec2 = [-23.97, 6.12]
  assert.ok(!land(sill).snapped)
  const p = assertGuidedWalk(court, sill, 4, 'Towards Wilkins A')
  assert.ok(distance([p.x, p.z], sill) < 0.7)
  assertGuidedWalk(sill, court, 12.8, 'Return to the court')
})

test('The diagonal shop door and projecting plinth stay clear of the Silver Street pavement', () => {
  for (const point of [
    [11.302, 175.349],
    [-0.208, 178.283],
  ] as Vec2[]) {
    assert.ok(!streetClear(...point))
    assert.ok(land(point).snapped)
  }
  assert.ok(!land([11.99, 175.35]).snapped)
})

test('Nevile’s Gate stops walkers on either side and leaves Trinity Lane open', () => {
  const oak: Vec2 = [-79.73, -266.09]
  assert.ok(!streetClear(...oak))
  const pin = land(oak)
  assert.ok(pin.snapped && pin.p.x > -79.4 && snapDestination(oak)![0] > -79.4)
  assert.ok(snapDestination([-79.733, -269.795])![0] > -79.4)
  assert.ok(snapDestination([-80.5, -266.12])![0] < -80.5)
  // Both edges of the recessed wall beside the piers remain accessible.
  assert.ok(!land([-79.739, -262.723]).snapped)
  assert.ok(!land([-79.344, -269.431]).snapped)
  for (const [x, direction, low, high] of [
    [-78.59, -1, -79.38, -79.28],
    [-81.6, 1, -80.8, -80.7],
  ]) {
    const { p, snapped } = land([x, -266.1])
    assert.ok(!snapped)
    for (let i = 0; i < 44; i++) {
      motor.move(player, capsule, p, direction * 4, 0, false)
      world.step()
    }
    assert.ok(p.x > low && p.x < high)
  }
  const bend: Vec2 = [-76.67, -269.91]
  const fence: Vec2 = [-79.25, -239.63]
  assertGuidedWalk(fence, bend, 4, 'Past the gate')
  assertGuidedWalk(bend, fence, 12.8, 'Return towards Garret Hostel Lane')
})

test('The three Downing Street doors have a public approach under the canopy', () => {
  const start = hiltonPoint(0, 8)
  for (const u of [-4, 0, 4]) {
    const door = hiltonPoint(u, 1.26)
    const { p, snapped } = land(door)
    assert.ok(!snapped && !streetClear(...hiltonPoint(u, 0.57)))
    const ray = new R.Ray({ x: p.x, y: p.y + standingEyeHeight, z: p.z }, { x: 0, y: 1, z: 0 })
    const roof = world.castRay(ray, 2, true, R.QueryFilterFlags.ONLY_FIXED)
    assert.ok(roof && roof.timeOfImpact + standingEyeHeight > 2 * axisHeight + 0.84)
    assertGuidedWalk(start, door, 4, 'Hilton entrance')
    assertGuidedWalk(door, start, 12.8, 'Return to Downing Street')
  }
  assert.ok(land(hiltonPoint(2.525, 2.877)).snapped)
})

test('Rapier reaches the St Andrew’s Street shops and every Grand Arcade and Lion Yard exit', () => {
  const start = resolveWaypoint('St Andrews Street')!.pos
  let here = start
  for (const site of [...andrewFronts].sort((a, b) => a.pos[1] - b.pos[1])) {
    const next = site.pos as Vec2
    assertGuidedWalk(here, next, 4, site.name)
    here = next
  }
  const lobby = arcadePoint(0, 1.25 - lobbyDepth)
  const p = assertGuidedWalk(here, lobby, 4, 'Grand Arcade lobby')

  // Keep one capsule on foot through both centres. Explicit turns keep
  // this check of the physical passages independent of indoor routing.
  function walk(path: Vec2[], speed: number) {
    const guide = followRoute(p, path.at(-1)!, undefined, path)
    for (let tick = 0; ; tick++) {
      assert.ok(tick < 2000, 'Stalled at ' + hallLocal(p.x, p.z))
      const v = guide.step(p, speed, world.timestep)
      if (typeof v === 'string') {
        assert.equal(v, 'arrived', 'Blocked at ' + hallLocal(p.x, p.z))
        break
      }
      const y = p.y
      motor.move(player, capsule, p, v.x, v.z, false)
      world.step()
      const at = hallLocal(p.x, p.z)
      assert.ok(streetClear(p.x, p.z, radius), 'Clipped an obstacle at ' + at)
      assert.ok(Math.abs(p.y - y) < 0.03, 'Step at ' + at)
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.035, 'Lost floor at ' + at)
    }
  }
  function outAndBack(...path: Vec2[]) {
    walk(path, 4)
    walk(path.reverse(), 12.8)
  }

  const bend = hallPoint(0, hallStart + 1)
  const court = hallPoint(0, 82)
  const south = hallPoint(-8.5, 85)
  const lifts = hallPoint(-9.3, 98)
  walk([lobby, bend, court, south, lifts], 4)
  // The glazed end of the South Lifts lobby stays closed.
  for (let i = 0; i < 18; i++) {
    motor.move(player, capsule, p, -4 * Math.sin(hallYaw), -4 * Math.cos(hallYaw), false)
    world.step()
  }
  const gap = 99 - hallLocal(p.x, p.z)[1]
  assert.ok(gap > radius - 0.02 && gap < radius + 0.08)
  assert.ok(Math.abs(p.y - arcadeFloor) < 0.02)

  // Follow w375384960 under both bridges. Go beyond each street
  // threshold before turning back, including both Fisher Square doors.
  const mall = hallPoint(12, 87)
  const link = hallPoint(70, 99.7)
  const yard = hallPoint(98.6, 99.7)
  walk([lifts, south, court, mall, link], 4)
  outAndBack(link, hallPoint(70.7, 118), hallPoint(71.3, 131.7), hallPoint(88, 131.7))
  walk([link, yard], 4)
  outAndBack(yard, hallPoint(98.6, 49)) // Church Walk
  outAndBack(yard, hallPoint(98.6, 125), hallPoint(91.5, 125), hallPoint(91.5, 130.5))
  outAndBack(yard, hallPoint(98.6, 107.5), hallPoint(161, 107.5)) // Petty Cury
  walk([yard, link, mall, court, bend, lobby], 12.8)
  assertGuidedWalk(lobby, start, 5.5, 'Return past the bus stops')
})

test('Grand Arcade and Lion Yard floors meet the planned grades and the street flags', () => {
  // Check the actual collision surface against the plan, even where the
  // two height queries could agree on bare terrain beneath a missing deck.
  for (const [x, s] of [
    [0, 63.5], // St Andrew’s hall into the court
    [12, 87],
    [72.7, 99.7], // under the link
    [82, 99.7],
    [98.6, 99.7], // Lion Yard
    [82, 131.7], // Fisher Square from Grand Arcade
    [91.5, 126], // Fisher Square from Lion Yard
    [98.6, 59], // Church Walk
    [145, 107.5], // Petty Cury
    [158.5, 107.5],
  ]) {
    const pos = hallPoint(x, s)
    const floor = probeFloor(world, R, ...pos)
    const y = Math.max(terrainHeight(...pos), arcadeFloor + rise(x, s))
    assert.ok(floor && Math.abs(floor.y - y) < 0.003, 'Off grade at ' + [x, s])
  }
})

test('Grand Arcade searches land on each public floor of both centres and John Lewis', () => {
  for (const [query, height] of [
    ['John Lewis LG', jlHeights[0]],
    ['John Lewis ground', 0],
    ['John Lewis level 1', first],
    ['John Lewis level 2', second],
    ['John Lewis level 3', jlHeights[4]],
    ['Grand Arcade ground floor', 0],
    ['Grand Arcade first floor', first],
    ['Grand Arcade second floor', second],
    ['Lion Yard ground floor', rise(98, 102)],
    ['Lion Yard first floor', first],
  ] as const) {
    const place = resolveWaypoint(query)
    assert.ok(place, query)
    const expected = arcadeFloor + height
    assert.equal(place.y, expected, query)
    const { p, snapped } = land(place.pos, place.y)
    assert.ok(!snapped && Math.abs(p.y - expected) < 0.035, query)
  }
  // There is no first-floor deck above the centre of the St Andrew’s
  // aisle. A missing landing must not drop a visitor onto the shop floor.
  const voidPin = hallPoint(0, 36)
  assert.ok(safeLanding(world, R, player, voidPin, arcadeFloor))
  assert.equal(safeLanding(world, R, player, voidPin, arcadeFloor + first), undefined)
  const above = { name: 'Dropped pin', pos: voidPin, y: arcadeFloor + first }
  assert.deepEqual(walkingOptions(voidPin, above, arcadeFloor).path, [])
})

for (const door of jlStreetEntrances) {
  const name = door.id === 'downing' ? 'Downing Street' : 'St Andrew’s Street'
  test('Grand Arcade court to the John Lewis ' + name + ' entrance and back', () => {
    // Follow the angled party wall, then the aisles between departments.
    // Start and end on opposite sides of both the store and street doors.
    const court = hallPoint(0, 82)
    const street = hallPoint(...jlStreetPoint(door, 0, 1.5))
    const [, , a, b] = jlStreetRing(door)
    const x = (a[0] + b[0]) / 2
    const s = (a[1] + b[1]) / 2
    const mouth = hallPoint(x, s)
    assert.ok(!land(mouth, arcadeFloor).snapped, name)
    const path = [
      court,
      hallPoint(-10.55, 79.125),
      hallPoint(-15.65, 77.2),
      hallPoint(-15.65, 67.3),
      hallPoint(-19.25, 58),
      hallPoint(-19.25, 47.5),
      hallPoint(-41.5, 47.5),
      hallPoint(-41.5, 38.9),
      hallPoint(-60.5, 38.9),
      hallPoint(-60.5, 18.8),
      door.id === 'downing' ? hallPoint(-60.5, s) : hallPoint(x, 18.8),
      mouth,
      hallPoint(...jlStreetPoint(door, 0, -2.3)),
      street,
    ]
    assertGuidedWalk(court, street, 4, door.id + ' out', arcadeFloor, undefined, path)
    assertGuidedWalk(street, court, 12.8, door.id + ' in', undefined, arcadeFloor, path.reverse())
  })
}

test('Grand Arcade upper-floor fixtures leave the ground floor clear', () => {
  const gallery = arcadeFloor + first
  for (const [x, s] of [
    [-36.85, 45.1], // John Lewis café table
    [99.4, 86.75], // Church Walk kiosk
  ]) {
    const pin = hallPoint(x, s)
    assert.ok(!land(pin, arcadeFloor + rise(x, s)).snapped)
    assert.ok(!streetClear(...pin, radius, false, gallery))
    const to = safeLanding(world, R, player, pin, gallery)
    assert.ok(!to || (to.snapped && Math.abs(to.y - gallery) < 0.04))
  }
  // Press the capsule against the 82 cm deep table on the first floor.
  const { p } = land(hallPoint(-36.85, 47.5), gallery)
  for (let tick = 0; tick < 45; tick++) {
    motor.move(player, capsule, p, 4 * Math.sin(hallYaw), 4 * Math.cos(hallYaw), false)
    world.step()
  }
  const gap = hallLocal(p.x, p.z)[1] - (45.1 + 0.82 / 2)
  assert.ok(gap > radius - 0.02 && gap < radius + 0.08, 'Table clearance ' + gap)
  assert.ok(Math.abs(p.y - gallery) < 0.035)
})

test('Grand Arcade stairs and every escalator lane connect their landings on foot', async (t) => {
  // Pick the lanes explicitly. A route planner could bypass a blocked
  // flight by choosing a different bank, particularly inside John Lewis.
  function walk(label: string, path: Vec2[], from: number, to: number) {
    return t.test(label, () => {
      const target = arcadeFloor + to
      const p = assertGuidedWalk(path[0], path.at(-1)!, 4, label, arcadeFloor + from, target, path)
      assert.ok(Math.abs(p.y - target) < 0.05, 'Wrong landing at ' + label)
    })
  }
  for (const pair of escalators) {
    const end = pair.depth / 2 + 0.7
    for (const u of pair.lanes) {
      const direction = escalatorBelt(pair, u, 0)
      const path = [-end, end].map((z) => hallPoint(...escalatorPoint(pair, u, z)))
      const high = pair.base + pair.rise
      if (direction > 0) await walk(pair.id + ' up', path, pair.base, high)
      else await walk(pair.id + ' down', path.reverse(), high, pair.base)
    }
  }
  for (const bank of Object.values(stairBank)) {
    const { x, s, levels } = bank
    const point = (u: number, d: number) => (bank.yaw ? hallPoint(x - d, s + u) : hallPoint(x + u, s + d))
    const u = bank.width / 4
    const start = bank.entry - 0.75
    const turn = bank.depth - bank.turn / 2
    for (let i = 1; i < levels.length; i++) {
      const path = [point(-u, start), point(-u, turn), point(u, turn), point(u, start)]
      await walk(bank.id + ' stair up ' + i, path, levels[i - 1], levels[i])
      await walk(bank.id + ' stair down ' + i, path.reverse(), levels[i], levels[i - 1])
    }
  }
})

for (const [start, end] of [
  ['John Lewis LG', 'John Lewis level 3'],
  ['John Lewis level 3', 'John Lewis LG'],
  ['John Lewis level 1', 'Lion Yard first floor'],
  ['John Lewis level 2', 'Grand Arcade second floor'],
]) {
  test('Grand Arcade walk from ' + start + ' to ' + end, () => {
    const from = resolveWaypoint(start)!
    const to = resolveWaypoint(end)!
    const { p } = land(from.pos, from.y)
    const goal = to.y!
    if (from.y !== goal) {
      // A coincident map pin cannot finish a walk on an earlier floor.
      assert.deepEqual(from.pos, to.pos)
      for (const levels of [undefined, [from.y, goal]]) {
        const wrong = followRoute(p, to.pos, levels ? undefined : goal, [from.pos, to.pos], levels)
        assert.equal(wrong.step(p, 4, world.timestep), 'blocked')
      }
    }
    // Click up to the third floor, then use map directions for the
    // return and for the upper bridges between the three buildings.
    const ray = new Ray(new Vector3(to.pos[0], goal + 1.45, to.pos[1]), new Vector3(0, -1, 0))
    const plan =
      start === 'John Lewis LG' ? groundWalk(world, R, ray, p, 60) : walkingOptions(from.pos, to, p.y)
    assert.ok(plan && plan.path.length > 2 && plan.heights?.length === plan.path.length, to.name)
    const guide = followRoute(p, to.pos, goal, plan.path, plan.heights)
    for (let tick = 0; ; tick++) {
      assert.ok(tick < 4000, to.name)
      const step = guide.step(p, 4, world.timestep)
      if (typeof step === 'string') {
        assert.equal(step, 'arrived', to.name + ' stopped at ' + [...hallLocal(p.x, p.z), p.y])
        break
      }
      motor.move(player, capsule, p, step.x, step.z, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z, p.y)
      assert.ok(gap > -0.035 && gap < 0.13, 'Lost floor at ' + [...hallLocal(p.x, p.z), p.y])
      if (from.y === goal) assert.ok(Math.abs(p.y - goal) < 0.035, 'Left the gallery at ' + hallLocal(p.x, p.z))
    }
    assert.ok(distance([p.x, p.z], to.pos) < 0.16 && Math.abs(p.y - goal) < 0.035, to.name)
  })
}

test('Grand Arcade guidance finishes all three door crossings on foot after key release', () => {
  function cross(u: number, entering: boolean, speed: number) {
    const start = entering ? 4.4 : -3.5
    const release = entering ? 2.3 : -1.75
    const stop = entering ? -1.32 : 2.22
    const label = [entering ? 'Entering' : 'Leaving', u, speed].join(' ')
    const { p, snapped } = land(arcadePoint(u, start - lobbyDepth))
    assert.ok(!snapped, label)
    p.yaw = entering ? arcadeYaw : arcadeYaw + Math.PI
    const crossing = arcadeCrossing()
    let forward = 1,
      elapsed = 0
    for (let tick = 0; ; tick++) {
      assert.ok(tick < 120, 'Did not stop ' + label)
      const [, v] = doorLocal(p.x, p.z)
      if (entering ? v <= release : v >= release) forward = 0
      const dx = -forward * speed * Math.sin(p.yaw)
      const dz = -forward * speed * Math.cos(p.yaw)
      const step = crossing.step(p, dx, dz, forward, 0, world.timestep)
      if (!step) break
      elapsed += world.timestep
      const y = p.y
      motor.move(player, capsule, p, step.x, step.z, false)
      world.step()
      assert.ok(streetClear(p.x, p.z, radius), 'Clipped a sidelight ' + label)
      assert.ok(Math.abs(p.y - y) < 0.03 && Math.abs(p.y - walkHeight(p.x, p.z)) < 0.035, label)
    }
    const [x, v] = doorLocal(p.x, p.z)
    assert.ok(Math.abs(x - u) < 0.05 && Math.abs(v - stop) < 0.04, label + ' stopped at ' + [x, v])
    assert.equal(forward, 0)
    assert.ok(elapsed >= 5.6 / speed && elapsed <= 5.8 / speed + 0.15, label + ' took ' + elapsed + ' s')
  }
  const outer = (doorHalf + doorScreenWidth + doorSide) / 2
  for (const u of [-outer, 0, outer])
    for (const speed of [4, 12.8]) {
      cross(u, true, speed)
      cross(u, false, speed)
    }

  // A slow diagonal from the inner mat has to travel farther than the
  // projected distance to the glass. It must finish beyond the swing.
  // Check both release and a thumbstick easing back towards neutral.
  for (const stick of [0, 0.16]) {
    const { p } = land(arcadePoint(-0.25, -lobbyDepth - 3.59))
    const crossing = arcadeCrossing()
    const yaw = arcadeYaw + Math.PI - Math.PI / 6
    for (let tick = 0; tick < 480; tick++) {
      const forward = tick === 0 ? 1 : stick
      const step = crossing.step(
        p,
        -forward * Math.sin(yaw),
        -forward * Math.cos(yaw),
        forward,
        0,
        world.timestep
      )
      if (!step) break
      assert.ok(Math.hypot(step.x, step.z) <= 1.00001)
      motor.move(player, capsule, p, step.x, step.z, false)
      world.step()
    }
    const [u, v] = doorLocal(p.x, p.z)
    assert.ok(u < -doorHalf - doorScreenWidth - radius && v > doorSwingDepth + radius, 'Inside the swing')
    assert.ok(Math.abs(v - 2.22) < 0.02, 'Handed back too soon at ' + v)
  }
})

test('The player can stand on and take a step from every fixed street survey viewpoint', () => {
  const blocked: string[] = []
  assert.equal(sample.length, 100)
  for (const { id, pos, view } of sample) {
    const { p } = land([pos[0], pos[1]])
    if (distance([p.x, p.z], [pos[0], pos[1]]) > 0.32) blocked.push(id + ' displaced')
    const dx = view[0] - pos[0],
      dz = view[1] - pos[1],
      d = Math.hypot(dx, dz)
    for (let j = 0; j < 18; j++) {
      motor.move(player, capsule, p, (4 * dx) / d, (4 * dz) / d, false)
      world.step()
      assert.ok(p.y >= walkHeight(p.x, p.z) - 0.032, id + ' below ground')
    }
    if (((p.x - pos[0]) * dx + (p.z - pos[1]) * dz) / d < 0.84) blocked.push(id + ' blocked')
  }
  assert.deepEqual(blocked, [])
})
test('Garret Hostel Lane stays open between the slip rail and the library', () => {
  const [a, b] = city.roads.find((f) => f.id === 'w1243707570')!.points
  const length = distance(a, b),
    c = (b[0] - a[0]) / length,
    s = (a[1] - b[1]) / length
  const at = (u: number, v: number): Vec2 => [a[0] + c * u + s * v, a[1] - s * u + c * v]
  const start = at(-6, 0),
    end = at(length + 3, 0)
  assertGuidedWalk(start, end, 4, 'East from Garret Hostel Bridge')
  assertGuidedWalk(end, start, 4, 'West between bollards')
  const slip = at(8, -2.85)
  const lane = at(8, 0)
  assertGuidedWalk(slip, lane, 4, 'Leave the slip beyond the lamp')
  assertGuidedWalk(lane, slip, 12.8, 'Enter the slip beyond the lamp')
  const bank = at(-1, -2.4)
  assertGuidedWalk(bank, lane, 4, 'Leave the slip from beside the bridge')
  assertGuidedWalk(lane, bank, 12.8, 'Reach the bank beside the bridge')
  for (const side of [-1, 1]) {
    const { p } = land(at(10, -1.93 + side * 0.84))
    for (let step = 0; step < 30; step++) {
      motor.move(player, capsule, p, -side * s * 4, -side * c * 4, false)
      world.step()
    }
    const gap = side * ((p.x - a[0]) * s + (p.z - a[1]) * c + 1.93)
    assert.ok(gap > radius - 0.025 && gap < radius + 0.08)
  }
})

test('Rapier traverses the covered passages and the crown of Garret Hostel Bridge', () => {
  for (const { mouth, exit, bridge } of [
    ...Object.values(walks).map((passage) => ({ ...passage, bridge: false })),
    { mouth: [-254.87, -198.06], exit: [-229.47, -213.66], bridge: true },
  ]) {
    const at = (t: number): Vec2 => [mouth[0] + (exit[0] - mouth[0]) * t, mouth[1] + (exit[1] - mouth[1]) * t]
    const length = Math.hypot(exit[0] - mouth[0], exit[1] - mouth[1])
    for (const reverse of [false, true]) {
      // Start on dry ground west of the Garret Hostel apron. Starting
      // over the river would miss a broken link between lane and deck.
      const a = bridge ? -0.14 : -Math.min(0.55, 2.3 / length),
        b = bridge ? 1.055 : 1 - a
      const start = at(reverse ? b : a),
        end = at(reverse ? a : b)
      const { p } = land(start)
      const guide = followRoute(p, end)
      let high = 0,
        near = Infinity
      for (let i = 0; ; i++) {
        assert.ok(i < 750, 'detour from ' + start)
        const v = guide.step(p, 4, world.timestep)
        if (typeof v === 'string') {
          assert.equal(v, 'arrived', start + ' ' + JSON.stringify(p))
          break
        }
        motor.move(player, capsule, p, v.x, v.z, false)
        world.step()
        high = Math.max(high, p.y)
        near = Math.min(near, distance(at(0.5), [p.x, p.z]))
        assert.ok(p.y >= walkHeight(p.x, p.z) - 0.03)
      }
      assert.ok(near < 1.05, 'missed midpoint of ' + start)
      if (bridge) assert.ok(high > 4 && Math.abs(p.y - walkHeight(p.x, p.z)) < 0.1)
    }
  }
})
test('King’s Lane connects both covered sections without a detour or teleport', () => {
  const west: Vec2 = [-68, 58.16]
  const east: Vec2 = [-1.92, 51.86]
  for (const [start, end] of [
    [west, east],
    [east, west],
  ]) {
    const { p, snapped } = land(start)
    assert.ok(!snapped)
    const guide = followRoute(p, end)
    for (let step = 0; ; step++) {
      assert.ok(step < 1250, 'Detour from ' + start)
      const move = guide.step(p, 4, world.timestep)
      if (typeof move === 'string') {
        assert.equal(move, 'arrived')
        assert.ok(distance(end, [p.x, p.z]) < 1.2)
        break
      }
      motor.move(player, capsule, p, move.x, move.z, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.2)
    }
  }
})
test('Auto-walk stops at an unexpected wall without adjusting the view', () => {
  const wall = world.createCollider(
    R.ColliderDesc.cuboid(5, 1, 0.17).setTranslation(5, walkHeight(5, -7) + 1, -7)
  )
  world.step()
  try {
    const { p } = land(destinations.parade)
    const guide = followRoute(p, [5, 22])
    const yaw = p.yaw
    for (let i = 0; ; i++) {
      assert.ok(i < 220)
      const move = guide.step(p, 4, world.timestep)
      assert.ok(p.z < -7.4)
      assert.equal(p.yaw, yaw)
      if (typeof move === 'string') {
        assert.equal(move, 'blocked')
        break
      }
      motor.move(player, capsule, p, move.x, move.z, false)
      world.step()
    }
  } finally {
    world.removeCollider(wall, true)
    world.step()
  }
})

test('Fixed survey and street cameras sit above the same floor as the player', () => {
  for (const { name, pos } of [...sample, ...streetViews]) {
    const [x, z] = pos
    const floor = probeFloor(world, R, x, z)
    assert.ok(floor, 'No walkable floor at ' + name)
    const gap = Math.abs(floor.y - walkHeight(x, z))
    assert.ok(gap < 0.04, name + ' camera ground differs from collision by ' + gap)
  }
})

test('Blocked pins beside Silver Street and Jesus Lock prefer a nearby bank over the bridge', () => {
  const banks: Vec2[] = [
    [-134.1, 232],
    [221.3, -977.4],
  ]
  for (const pin of banks) {
    const { p, snapped } = land(pin)
    assert.ok(snapped && distance([p.x, p.z], pin) < 2)
    assert.ok(Math.abs(p.y - walkHeight(...pin)) < 0.15)
  }
  // Farther into the water a bank is out of reach. Retain a safe local stop.
  const edge: Vec2 = [219.7, -979]
  const stop = safeLanding(world, R, player, edge)
  assert.ok(stop?.snapped && distance([stop.x, stop.z], edge) < 2.5)
})

test('Meeting a walker on the Victoria Avenue towpath preserves the lower level', () => {
  const pin: Vec2 = [564, -1017.6]
  const upper = safeLanding(world, R, player, pin)
  const lower = safeLanding(world, R, player, pin, 1.16)
  assert.ok(upper && lower && !upper.snapped && !lower.snapped)
  assert.ok(Math.abs(lower.y - 1.16) < 0.05 && upper.y > lower.y + 3.5)
  // The same height hint cannot select the bare-earth survey in the river.
  const channel = safeLanding(world, R, player, [564, -1034], 1.16)
  assert.ok(!channel || channel.y > 5)
})

test('An invitation and a mirrored teleport meet on the chosen level at Victoria Avenue', () => {
  const pin: Vec2 = [564, -1017.6]
  const land = (point: Vec2, y?: number) => safeLanding(world, R, player, point, y)
  const upper = land(pin)!
  const lower = land(pin, 1.16)!
  const host = { ...spawn('parade', 0), id: 'host', name: 'Ada', x: lower.x, y: lower.y, z: lower.z }
  assert.equal(besideLeader(upper, lower, 3), false)
  assert.equal(besideLeader({ ...lower, y: lower.y + 1.94 }, lower, 2.15), false)
  assert.equal(besideLeader({ ...lower, y: lower.y + 0.82 }, lower, 1.55), true)
  for (let slot = 0; slot < 6; slot++) {
    const invite = invitationTrip(1, slot, host)
    const onPath = companionLanding(invite, land)
    assert.ok(onPath && besideLeader(onPath, lower, 3), 'Towpath slot ' + slot)
    const pose = { ...host, y: upper.y }
    const leader = { id: 'host', pose, slot, mirror: true, warp: true }
    const follow = { id: 2, kind: 'walk' as const, label: host.name, point: pin, leader }
    const onDeck = companionLanding(follow, land)
    assert.ok(onDeck && besideLeader(onDeck, upper, 3), 'Deck slot ' + slot)
    leader.pose = host
    const moved = companionLanding(follow, land)
    assert.ok(moved && besideLeader(moved, lower, 3), 'Moved slot ' + slot)
  }
  // An otherwise safe offset outside the parapet can be a floor away.
  const trip = invitationTrip(3, 1, host)
  assert.equal(
    companionLanding(trip, (pos) => (pos[0] === host.x && pos[1] === host.z ? lower : upper)),
    lower
  )
  assert.equal(
    companionLanding(trip, () => upper),
    undefined
  )
})
