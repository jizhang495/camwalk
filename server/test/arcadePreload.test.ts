import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PerspectiveCamera, Vector3 } from 'three'
import { arcadeFloor, hallLocal, hallPoint } from '../../client/src/three/arcadePlan'
import { cameraArm } from '../../client/src/three/cameraArm'
import { jlHeights, jlLift } from '../../client/src/three/grandArcade/jlPlan'
import { jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { first, second } from '../../client/src/three/grandArcade/levels'
import { rise } from '../../client/src/three/grandArcade/plan'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { arcadeView, type Section } from '../../client/src/three/grandArcade/sightlines'
import { standingEyeHeight } from '../../client/src/three/motor'

type Stop = [x: number, s: number, base?: number]

// The renderer builds prepared sections between frames. A room first
// requested on the frame it comes into view can leave an empty doorway.
function approach(from: Stop, to: Stop, ...rooms: Section[]) {
  const view = arcadeView()
  const camera = new PerspectiveCamera(66, 1.5, 0.08, 310)
  const [a, b] = hallPoint(from[0], from[1])
  const [c, d] = hallPoint(to[0], to[1])
  camera.position.set(a, 0, b)
  camera.lookAt(c, 0, d)
  function look([x, s, base = rise(x, s)]: Stop) {
    const [u, v] = hallPoint(x, s)
    const eye = base + 1.65
    camera.position.set(u, arcadeFloor + eye, v)
    camera.updateMatrixWorld()
    return view(x, s, eye, camera)
  }
  // arcadeView reuses the sets on each call.
  const prepared = new Set(look(from).prepare)
  const { visible } = look(to)
  for (const room of rooms) {
    assert.ok(visible.has(room), room + ' missing at ' + to)
    assert.ok(prepared.has(room), room + ' was not prepared at ' + from + ' on the way to ' + to)
  }
}

test('Street approaches prepare the concourse before the walker crosses each threshold', () => {
  approach([0, -3], [0, 13], 'floor', 'hall')
  approach([164, 107.5], [154, 107.5], 'floor', 'petty')
  approach([98.5, 46], [98.5, 55], 'floor', 'church')
  approach([91.5, 133], [91.5, 125.5], 'floor', 'yard')
  approach([91.5, 131.7], [82, 131.7], 'floor', 'north')
  for (const e of jlStreetEntrances) {
    const at = (z: number): Stop => [...jlStreetPoint(e, 0, z), e.base]
    approach(at(5), at(-1), 'street', 'store', 'ground')
  }
})

test('The open links between the two centres prepare both directions on each public level', () => {
  for (const [s, base] of [[99.725], [92.5, first], [104.4, first]]) {
    const mall: Stop = [70, s, base]
    const yard: Stop = [75.8, s, base]
    approach(mall, yard, 'yard')
    approach(yard, mall, 'mall')
  }
})

test('Turning on an upper gallery always draws the deck under the walker', () => {
  const view = arcadeView()
  const camera = new PerspectiveCamera(75, 16 / 9, 0.08, 310)
  const arm = new Vector3()
  // Both ends of the Castle escalators, then the east promenade,
  // New Look landing, and library return above the Lion Yard link.
  for (const [u, s, base, wing] of [
    [17.26, 63.38, first, 'court'],
    [21.1, 64, second, 'court'],
    [103, 89, first, 'yard'],
    [112.56, 88.94, first, 'yard'],
    [75, 108.6, first - 0.7, 'yard'],
  ] as const) {
    const [x, z] = hallPoint(u, s)
    for (let i = 0; i < 16; i++) {
      // The first view over Søstrene Grene used to put the camera
      // in the hall, with the ground opening to the court behind it.
      camera.rotation.set(-0.31, 0.923 + (i * Math.PI) / 8, 0, 'YXZ')
      cameraArm(arm, camera.getWorldDirection(new Vector3()))
      camera.position.set(x, arcadeFloor + base + standingEyeHeight, z).add(arm)
      camera.updateMatrixWorld()
      const eye = camera.position.y - arcadeFloor
      const { visible } = view(...hallLocal(camera.position.x, camera.position.z), eye, camera)
      assert.ok(visible.has(wing), wing + ' at ' + [u, s, base, i])
    }
  }
})

test('Looking across an escalator landing shows the rooms at the edges of the frame', () => {
  const view = arcadeView()
  const camera = new PerspectiveCamera(75, 16 / 9, 0.08, 310)
  // Swept camera positions at Castle, New Look and the east promenade.
  for (const [x, s, eye, yaw, pitch, wing] of [
    [21.19, 81.71, 6.38, -1.013, 0.22, 'hall'],
    [115.52, 98.74, 7.7, -2.761, -0.31, 'church'],
    [105.39, 88.13, 8.06, 1.798, -0.25, 'petty'],
  ] as const) {
    const [u, v] = hallPoint(x, s)
    camera.position.set(u, arcadeFloor + eye, v)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
    camera.updateMatrixWorld()
    assert.ok(view(x, s, eye, camera).visible.has(wing), wing)
  }
})

test('Entering the sales floor prepares the passages visible beyond it', () => {
  // From each street ramp into the store, then from the arcade dogleg
  // onto the long side aisle looking back towards the street.
  approach([-67, 17.5, 0.23], [-62, 19.5], 'approaches')
  approach([-49, 12, 0.19], [-49, 16], 'approaches')
  approach([-17.5, 61], [-19, 55], 'street')
})

test('The ground passage and both open bridges prepare the sales floor and the return to the arcade', () => {
  approach([-8, 80], [-15.5, 77.5], 'store', 'ground')
  approach([-19, 54], [-15.5, 68], 'floor', 'court')
  for (const [base, room] of [
    [first, 'first'],
    [second, 'second'],
  ] as const) {
    approach([-7, 62.2, base], [-17, 62.2, base], 'store', room)
    approach([-19, 54, base], [-19, 62.2, base], 'floor', 'hall')
  }
})

test('The John Lewis lift prepares the next landing in both directions', () => {
  const floors = ['lower', 'ground', 'first', 'second', 'third'] as const
  for (const [i, base] of jlHeights.entries()) {
    for (const next of [i - 1, i + 1]) {
      if (next < 0 || next >= floors.length) continue
      const car: Stop = [jlLift.x, jlLift.s - 0.8, base]
      const landing: Stop = [jlLift.x, jlLift.s + 0.8, jlHeights[next]]
      approach(car, landing, floors[next])
    }
  }
})

test('The aisle towards the escalator well prepares the departments above and below', () => {
  approach([-32, 31, 0], [-42, 31, 0], 'lower', 'first')
  approach([-32, 31, second], [-42, 31, second], 'first', 'third')
})

test('Each display is ready at the entrance and remains visible while turning inside the shop', () => {
  const view = arcadeView()
  const camera = new PerspectiveCamera(75, 16 / 9, 0.08, 310)
  for (const shop of shops) {
    const at = (d: number): Stop => [...shopPoint(shop, shop.door, d), shop.base]
    const rooms: Section[] = ['floor', shop.wing, `shop:${shop.id}`]
    approach(at(-1.25), at(-0.15), ...rooms)
    approach(at(shop.depth - 0.7), at(0.1), ...rooms)
    const eye = shop.base + standingEyeHeight
    for (const d of [0.02, shop.depth - 0.7]) {
      const [u, s] = at(d)
      const [x, z] = hallPoint(u, s)
      camera.position.set(x, arcadeFloor + eye, z)
      for (let i = 0; i < 8; i++) {
        camera.rotation.set(-0.14, (i * Math.PI) / 4, 0, 'YXZ')
        camera.updateMatrixWorld()
        const { visible } = view(u, s, eye, camera)
        for (const room of rooms) assert.ok(visible.has(room), shop.id + ' lost ' + room)
      }
    }
  }
})
