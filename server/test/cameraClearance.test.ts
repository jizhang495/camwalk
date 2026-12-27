import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { terrainHeight } from '@camwalk/shared'
import { Euler, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import {
  arcadeFloor,
  arcadeFrontLevel,
  arcadeLip,
  arcadePoint,
  arcadeSoffit,
  arcadeYaw,
  bridgeSoffit,
  bridgeStart,
  centreLeaf,
  doorHalf,
  doorHead,
  doorLocal,
  doorScreenWidth,
  doorSide,
  hallEnd,
  hallHalf,
  hallLocal,
  hallPoint,
  hallYaw,
  lobbyDepth,
  lobbyWidth,
  outerLeaf,
} from '../../client/src/three/arcadePlan'
import { bridgeSection, camHeadroom, raised } from '../../client/src/three/bridgeProfile'
import { cameraArm, cameraRadius, cameraReach, sweepCamera } from '../../client/src/three/cameraArm'
import { cityCollision } from '../../client/src/three/CitySurface'
import { doorCamera } from '../../client/src/three/grandArcade/doorCamera'
import { escalatorHeight, escalatorPoint } from '../../client/src/three/grandArcade/escalators'
import { jlEscalators, jlHeights, jlLift } from '../../client/src/three/grandArcade/jlPlan'
import { jlMatHead, jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { first, second } from '../../client/src/three/grandArcade/levels'
import { mallFar, mallNear, rise } from '../../client/src/three/grandArcade/plan'
import { stairWaist } from '../../client/src/three/grandArcade/stairs'
import { andrewsHead, crossingHead, galleryHead } from '../../client/src/three/grandArcade/upperGalleries'
import { southHead } from '../../client/src/three/grandArcade/upperSouth'
import { till } from '../../client/src/three/life/puntDeck'
import { axisHeight, standingEyeHeight } from '../../client/src/three/motor'
import { probeFloor } from '../../client/src/three/navigation'
import { canopyCheeks } from '../../client/src/three/regional/openings'
import { bridges, streetClear } from '../../client/src/three/streetPlan'

function puntArm(yaw: number, pitch: number, low: number) {
  const forward = new Vector3(0, 0, -1).applyEuler(new Euler(pitch, yaw, 0, 'YXZ'))
  const arm = cameraArm(new Vector3(), forward).addScaledVector(forward, -1.5)
  arm.y += 0.08 - 1.13 * low
  return arm
}

test('Looking up from a punt keeps the camera ball above water and respects nearer obstacles', () => {
  for (const low of [0, 1]) {
    const eye = till.height + standingEyeHeight - 0.54 * low
    const arm = puntArm(0.5, low ? 0.32 : 0.55, low)
    assert.ok(eye + arm.y < 0)
    const reach = cameraReach(eye, arm.y)
    assert.ok(Math.abs(eye + arm.y * reach - cameraRadius) < 1e-8)
    assert.equal(cameraReach(eye, arm.y, 0.25), 0.25 - 0.018)
    assert.equal(cameraReach(eye, arm.y, 0), 0)
    assert.equal(cameraReach(eye, puntArm(0.5, -0.21, low).y), 1)
  }
})

test('The punt camera stops at the soffit while walking and map arrivals use the road above', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  t.after(() => world.free())
  cityCollision().attach(world, R)
  world.step()
  const ball = new R.Ball(cameraRadius)
  const spans = bridges.filter(raised)
  assert.equal(spans.length, 6)
  for (const f of spans) {
    const { point, soffit, height, angle } = bridgeSection(f)
    for (const fraction of [0.43, 0.5, 0.57]) {
      const [x, z] = point(fraction, 0)
      const hit = world.castRay(new R.Ray({ x, y: 0, z }, { x: 0, y: 1, z: 0 }), 6, true)
      assert.ok(hit && Math.abs(hit.timeOfImpact - soffit(fraction)) < 0.0001, f.id)
      const road = probeFloor(world, R, x, z)
      assert.ok(road && Math.abs(road.y - height(fraction)) < 0.02, f.id)
    }
    const [x, z] = point(0.5, 0)
    const eye = new Vector3(x, till.height + standingEyeHeight - 0.54, z)
    const arm = puntArm(angle, -1.2, 1)
    const hit = world.castShape(
      eye,
      { x: 0, y: 0, z: 0, w: 1 },
      arm,
      ball,
      0,
      1,
      true,
      R.QueryFilterFlags.EXCLUDE_SENSORS
    )
    assert.ok(hit, f.id)
    const camera = eye.clone().addScaledVector(arm, cameraReach(eye.y, arm.y, hit.time_of_impact))
    const ceiling = camHeadroom(camera.x, camera.z)
    assert.ok(Number.isFinite(ceiling) && camera.y + cameraRadius < ceiling, f.id)
  }
})

function checkArcade(world: R.World, ball: R.Ball) {
  function look([x, z]: Vec2, yaw: number, pitch = 0, jump = 0, level?: number) {
    const feet = level === undefined ? undefined : arcadeFloor + level
    const ground = probeFloor(world, R, x, z, feet)
    assert.ok(ground, 'Missing camera footing at ' + hallLocal(x, z))
    if (feet !== undefined)
      assert.ok(Math.abs(ground.y - feet) < 0.02, 'Wrong floor at ' + [...hallLocal(x, z), level])
    const eye = new Vector3(x, ground.y + standingEyeHeight + jump, z)
    const forward = new Vector3(0, 0, -1).applyEuler(new Euler(pitch, yaw, 0, 'YXZ'))
    const arm = cameraArm(new Vector3(), forward)
    const reach = doorCamera(eye, arm, sweepCamera(world, R, eye, arm, ball))
    const camera = eye.addScaledVector(arm, reach)
    assert.ok(
      streetClear(camera.x, camera.z, cameraRadius, true, feet),
      'Through a wall at ' + [...hallLocal(x, z), level, yaw]
    )
    return { camera, reach }
  }
  function clearance(gap: number, label: string) {
    assert.ok(gap >= cameraRadius && gap < cameraRadius + 0.1, label + ' gap ' + gap)
  }

  // The arm fits in either direction. A turn at the threshold sweeps
  // across both fixed panes and pitching down lifts it into the header.
  const doors = arcadePoint(0, -lobbyDepth)
  for (let i = 0; i < 24; i++) {
    const { reach } = look(doors, arcadeYaw + (i * Math.PI) / 12)
    if (i % 12 === 0) assert.equal(reach, 1)
  }
  const high = look(doors, arcadeYaw + Math.PI / 2, -1.2).camera
  clearance(arcadeFloor + doorHead - high.y, 'Door head')
  for (const side of [-1, 1]) {
    const yaw = arcadeYaw + (side * Math.PI) / 2
    const pane = look(doors, yaw).camera
    clearance(doorHalf - side * doorLocal(pane.x, pane.z)[0], 'Fixed sidelight')
    const wall = look(arcadePoint(0, 2.3 - lobbyDepth), yaw).camera
    clearance(lobbyWidth - side * doorLocal(wall.x, wall.z)[0], 'Open recess')
    const inside = look(arcadePoint(0, 0.8 - lobbyDepth), yaw).camera
    clearance(centreLeaf.pivot - side * doorLocal(inside.x, inside.z)[0], 'Open centre leaf')
    const outside = look(arcadePoint(side * 2.8, 0.8 - lobbyDepth), yaw + Math.PI).camera
    clearance(side * doorLocal(outside.x, outside.z)[0] - outerLeaf.pivot, 'Open side leaf')
    // A shallow diagonal used to put the lens 3 mm from the glass.
    const turn = look(arcadePoint(0, -2.3 - lobbyDepth), arcadeYaw + (side * 25 * Math.PI) / 180)
    clearance(centreLeaf.pivot - side * doorLocal(turn.camera.x, turn.camera.z)[0], 'Diagonal turn')
  }

  // All three openings must clear a straight chase shot. Include the
  // higher pavement at takeoff for a downhill sprint jump under the sign.
  const flank = (doorHalf + doorScreenWidth + doorSide) / 2
  for (const u of [-flank, 0, flank]) {
    const at = arcadePoint(u, -lobbyDepth)
    for (const yaw of [arcadeYaw, arcadeYaw + Math.PI]) assert.equal(look(at, yaw).reach, 1)
    const apex = look(at, arcadeYaw, -1.39, 1.29 + 0.28)
    assert.ok(apex.reach > 0, 'Camera collapsed at the lintel')
    clearance(arcadeFloor + doorHead - apex.camera.y, 'Downhill jump')
  }

  const aisle = hallPoint(0, 34)
  for (const side of [-1, 1]) {
    const camera = look(hallPoint(side * 2, 34), hallYaw + (side * Math.PI) / 2).camera
    const [x] = hallLocal(camera.x, camera.z)
    clearance(hallHalf - side * x, 'Shopfront')
  }
  clearance(look(aisle, hallYaw, 1.2).camera.y - arcadeFloor, 'Raised floor')

  // By the bridge the terrain has dropped over three metres below the
  // floor. Even at the peak of a held jump the arm must stay inside.
  const takeoff = hallPoint(0.82 - hallHalf, bridgeStart - 0.5)
  const jump = look(takeoff, hallYaw - Math.PI / 2, -1.39, 1.29).camera
  clearance(hallHalf + hallLocal(jump.x, jump.z)[0], 'Upper shopfront')

  // Put the walker on either side of each join and the chase camera
  // on the other. A screen or a leftover exterior wall shortens the arm.
  function through(name: string, from: Vec2, to: Vec2, level?: number) {
    const a = hallPoint(...from)
    const b = hallPoint(...to)
    const yaw = Math.atan2(a[0] - b[0], a[1] - b[1])
    assert.equal(look(b, yaw, 0, 0, level).reach, 1, name + ' forward')
    assert.equal(look(a, yaw + Math.PI, 0, 0, level).reach, 1, name + ' back')
  }
  const linkX = 72.75,
    linkS = 99.725
  through('St Andrew’s Arcade to court', [0, 61], [0, 64.5])
  through('John Lewis entrance', [-8.89, 79.66], [-12.21, 78.58])
  through('South lifts', [-8.5, 86], [-8.5, 89.5])
  through('Court to Grand Arcade', [10.5, 87], [14, 87])
  through('North lifts', [70, 103.5], [70.5, 107])
  through('Lion Yard link', [71, linkS], [74.5, linkS])
  through('North lift passage alongside Lion Yard', [72.3, 131.73], [75.8, 131.73])
  through('Grand Arcade to Fisher Square', [84.6, 131.73], [88.1, 131.73])
  through('Church Walk', [98, 52.6], [98, 49.1])
  through('Petty Cury', [157, 107.4], [160.5, 107.4])
  through('Lion Yard to Fisher Square', [91.5, 126.9], [91.5, 130.4])

  // The bridges and the six-metre link must still catch a rising camera.
  // The low ceilings at the street exits follow different grades.
  for (const [x, s, height] of [
    [0, (bridgeStart + hallEnd) / 2, bridgeSoffit],
    [13.75, 87, bridgeSoffit],
    [70, linkS, bridgeSoffit],
    [linkX, linkS, 3.7],
    [75.875, linkS, 4.275],
    [-9, 93, 4.3],
    [78, 131.73, 3.678], // Underside of the 32 mm metal slats centred at 3.694.
    [98, 56, 3.6 + rise(98, 56)],
    [155, 107.4, 3.6 + rise(155, 107.4)],
    [91.5, 126, 3.6 + rise(91.5, 126)],
  ]) {
    const up = look(hallPoint(x, s), hallYaw, -1.39, 1.29).camera
    clearance(arcadeFloor + height - up.y, 'Soffit at ' + [x, s])
  }
  for (const side of [-1, 1]) {
    const across = look(hallPoint(linkX, linkS), hallYaw + (side > 0 ? Math.PI : 0)).camera
    clearance(3 - side * (hallLocal(across.x, across.z)[1] - linkS), 'Lion Yard return')
  }

  // The shop walls and bridge fascias below must end at the new decks.
  // The chase arm also looks over the rail, through its player-only guard.
  const crossing = hallPoint(0, (bridgeStart + hallEnd) / 2)
  const far = mallFar(13.75)
  for (const y of [first, second]) {
    through('St Andrew’s bridge ' + y, [2.5, 62.2], [6, 62.2], y)
    through('John Lewis bridge ' + y, [-2.5, 62.2], [-6, 62.2], y)
    through('Court bridge ' + y, [13.75, far - 2.3], [13.75, far + 1.2], y)
    through('South lifts ' + y, [-9, 92], [-9, 95.5], y)
    assert.equal(look(crossing, hallYaw, 0, 0, y).reach, 1, 'View over St Andrew’s bridge')
    clearance(look(crossing, hallYaw, 1.2, 0, y).camera.y - arcadeFloor - y, 'Bridge floor ' + y)
  }
  // A level arm can look over the rail. A rising arm must hit the
  // dropped stone fascia before it reaches the edge of either opening.
  for (const side of [-1, 1]) {
    const yaw = side < 0 ? hallYaw : hallYaw + Math.PI
    const { camera } = look(crossing, yaw, -0.72, 0, second)
    const edge = side < 0 ? bridgeStart + 0.162 : hallEnd - 0.162
    clearance(side * (edge - hallLocal(camera.x, camera.z)[1]), 'St Andrew’s bridge fascia ' + side)
  }
  for (const y of [0, first, second])
    through('John Lewis sales floor ' + y, [-19.25, 58.75], [-19.25, 55.25], y)
  for (const e of jlStreetEntrances) {
    through('John Lewis ' + e.id, jlStreetPoint(e, 0, 1.5), jlStreetPoint(e, 0, -2))
    const [x, z] = hallPoint(...jlStreetPoint(e, 0, e.doorZ))
    const mat = hallPoint(...jlStreetPoint(e, 0, -1.6))
    // A steeper arm hits the low ceiling at No. 25 before the door head.
    // Check the two surfaces independently on both street approaches.
    const { camera } = look(mat, hallYaw + e.yaw, -0.71)
    clearance(Math.hypot(camera.x - x, camera.z - z), e.id + ' door head')
    const up = look(mat, hallYaw + e.yaw, -1.39).camera
    clearance(arcadeFloor + e.base + jlMatHead(e) - up.y, e.id + ' entrance ceiling')
  }
  through('Downing Street ramp to store', [-65.5, 18.44], [-62.5, 20.56])
  through('St Andrew’s Street ramp to store', [-49, 13.25], [-49, 16.75])
  through('Upper north lifts', [70, 106], [70.35, 109.5], first)
  through('Upper Lion Yard link', [70.65, 92.4], [74.15, 92.4], first)
  through('Library bridge', [75.875, 92.2], [75.875, 95.7], first)
  through('Library return', [70.5, 104.45], [74, 104.45], first)
  through('Upper Church Walk', [94.55, 89.23], [98.05, 89.23], first)
  const wall = look(hallPoint(94.9, 74), hallYaw - Math.PI / 2, 0, 1.29, first).camera
  clearance(hallLocal(wall.x, wall.z)[0] - 93.8, 'Upper Church Walk shopfront')

  // Pitch down at the top of a held jump under the low ceilings,
  // including on the stair landing directly below the next flight.
  for (const [x, s, y, soffit] of [
    [0, 62.2, first, second - 0.57],
    [0, 62.2, second, andrewsHead],
    [13.75, 87, second, crossingHead],
    [-9, 96, second, second + southHead[2]],
    [-4.6, 99.75, first / 2, (first + second) / 2 - stairWaist],
    [35, mallNear(35) - 1.4, first, galleryHead],
    [35, mallFar(35) + 1.4, first, galleryHead],
    [94.9, 74, first, 8.56],
    [75.875, linkS, first, 8.55],
  ]) {
    const up = look(hallPoint(x, s), hallYaw, -1.39, 1.29, y).camera
    clearance(arcadeFloor + soffit - up.y, 'Upper soffit at ' + [x, s, y])
  }

  // The lift lobby has five distinct floors. The lower ground camera
  // has to clear the basement floor below the old survey.
  const lobby = hallPoint(jlLift.x, jlLift.s + 7)
  const sideLift = hallPoint(jlLift.x + 3, jlLift.s + 2.5)
  for (const y of jlHeights) {
    clearance(look(lobby, hallYaw, 1.2, 0, y).camera.y - arcadeFloor - y, 'John Lewis floor ' + y)
    const { camera } = look(sideLift, hallYaw, 0, 0, y)
    clearance(hallLocal(camera.x, camera.z)[1] - jlLift.s, 'Closed lift ' + y)
  }

  // Midway up the escalator out of the basement the arm meets the
  // inclined underside of the next flight. Measure normal to its slope.
  const [lower, , upper] = jlEscalators
  const mid = hallPoint(...escalatorPoint(lower, lower.track / 2, 0))
  const top = look(mid, hallYaw, -1.39, 1.29, escalatorHeight(lower, 0)).camera
  const height = arcadeFloor + escalatorHeight(upper, 0) - 0.43
  clearance((height - top.y) / Math.hypot(1, upper.rise / upper.run), 'John Lewis escalator')
}

test('The camera stays clear of sloping ground, cantilevers, Grand Arcade and long walls', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  t.after(() => world.free())
  cityCollision().attach(world, R)
  world.step()
  const x = -91.8412,
    z = 306.41382
  const eye = new Vector3(x, terrainHeight(x, z) + standingEyeHeight, z)
  const ball = new R.Ball(cameraRadius)
  for (const yaw of [Math.PI, (13 * Math.PI) / 12]) {
    const forward = new Vector3(0, 0, -1).applyEuler(new Euler(0.58, yaw, 0, 'YXZ'))
    const arm = cameraArm(new Vector3(), forward)
    const reach = sweepCamera(world, R, eye, arm, ball)
    const camera = eye.clone().addScaledVector(arm, reach)
    assert.ok(reach > 0.6 && reach < 1)
    assert.ok(camera.y >= terrainHeight(camera.x, camera.z) + cameraRadius)
  }

  // Looking down towards the river from Granta Place lifts the camera
  // into the projecting storey above the University Centre entrance.
  const floor = probeFloor(world, R, -87.48, 314.48)
  assert.ok(floor)
  const up = new R.Ray({ x: -87.48, y: floor.y + standingEyeHeight, z: 314.48 }, { x: 0, y: 1, z: 0 })
  const overhang = world.castRay(up, 2, true)
  assert.ok(overhang && overhang.timeOfImpact + standingEyeHeight > 2 * axisHeight + 0.84)
  const soffit = up.origin.y + overhang.timeOfImpact
  const road = probeFloor(world, R, -88.5046, 314.8323)
  assert.ok(road)
  const walker = new Vector3(-88.5046, road.y + standingEyeHeight, 314.8323)
  const yaw = 1.8988
  const river = new Vector3(0, 0, -1).applyEuler(new Euler(-0.9, yaw, 0, 'YXZ'))
  const riverArm = cameraArm(new Vector3(), river)
  const riverReach = sweepCamera(world, R, walker, riverArm, ball)
  assert.ok(riverReach > 0.3 && walker.y + riverReach * riverArm.y + cameraRadius < soffit)

  // Looking down towards St Andrew's Street swings the camera up under
  // the Grand Arcade ceiling or back into its leading edge from outside.
  const ceiling = arcadeFrontLevel() + arcadeSoffit
  const streetYaw = arcadeYaw + Math.PI
  const street = new Vector3(0, 0, -1).applyEuler(new Euler(-0.9, streetYaw, 0, 'YXZ'))
  const normal = new Vector3(Math.sin(arcadeYaw), 0, Math.cos(arcadeYaw))
  for (const depth of [-1, arcadeLip + 1.8]) {
    const [a, b] = arcadePoint(0, depth)
    const ground = probeFloor(world, R, a, b)
    assert.ok(ground && ceiling - ground.y > 2 * axisHeight + 0.84)
    const start = new Vector3(a, ground.y + standingEyeHeight, b)
    const arm = cameraArm(new Vector3(), street)
    const reach = sweepCamera(world, R, start, arm, ball)
    const gap = depth < 0 ? ceiling - start.y - reach * arm.y : depth - arcadeLip + reach * arm.dot(normal)
    assert.ok(gap > cameraRadius && gap < cameraRadius + 0.1)
  }
  checkArcade(world, ball)

  // A single narrow triangle spanning Eastbrook used to let the entire
  // camera pass through the wall even though a ray hit its front face.
  // Recorded pose with the camera centred on the walker.
  const origin = new Vector3(787.95148, 7.18987 + standingEyeHeight, 1644.98303)
  const view = new Vector3(0, 0, -1).applyEuler(new Euler(-0.05, Math.PI / 3, 0, 'YXZ'))
  const arm = cameraArm(new Vector3(), view)
  const wall = world.castRay(new R.Ray(origin, arm), 1, true)
  assert.ok(wall && wall.timeOfImpact > 0.8)
  const reach = sweepCamera(world, R, origin, arm, ball)
  assert.ok(reach > 0.7 && (wall.timeOfImpact - reach) * arm.length() >= cameraRadius)
})

test('The camera stays out of the zinc canopy over the Maxwell Centre doors', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  t.after(() => world.free())
  cityCollision().attach(world, R)
  world.step()
  const ball = new R.Ball(cameraRadius)
  let shortened = 0
  for (const { roof, low, high } of canopyCheeks) {
    const [x, z] = [0, 1].map((i) => roof.reduce((sum, p) => sum + p[i] / 4, 0))
    for (let i = 0; i < 24; i++) {
      const yaw = (i * Math.PI) / 12,
        forward = new Vector3(0, 0, -1).applyEuler(new Euler(-0.3, yaw, 0, 'YXZ')),
        arm = cameraArm(new Vector3(), forward)
      // Stand where the full arm would end inside the cheek.
      const eye = new Vector3(x, 0, z).sub(arm)
      const floor = probeFloor(world, R, eye.x, eye.z)
      if (!floor || !streetClear(eye.x, eye.z, 0.3)) continue
      eye.y = floor.y + standingEyeHeight
      const end = eye.y + arm.y
      if (end < low || end > high) continue
      assert.ok(sweepCamera(world, R, eye, arm, ball) < 0.99, 'Inside the cheek from ' + [eye.x, eye.z])
      shortened++
    }
  }
  assert.ok(shortened > 5, 'Tried ' + shortened + ' views')
})
