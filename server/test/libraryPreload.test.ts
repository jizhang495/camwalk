import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PerspectiveCamera } from 'three'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { first } from '../../client/src/three/grandArcade/levels'
import {
  libraryBase,
  libraryDoor,
  libraryFloor,
  libraryLevels,
  libraryLift,
} from '../../client/src/three/grandArcade/libraryPlan'
import { arcadeView } from '../../client/src/three/grandArcade/sightlines'
import { standingEyeHeight } from '../../client/src/three/motor'

test('A library map arrival builds the Lion Yard bridge before the books behind the glass', () => {
  const view = arcadeView()
  const { prepare, visible } = view(75.9, 104.4, first + standingEyeHeight)
  assert.deepEqual([...visible].slice(0, 3), ['yard', 'library', 'library1'])
  assert.ok(prepare.has('mall'))
  assert.ok(prepare.has('libraryStacks1'))
  assert.ok(!visible.has('libraryStacks1'))
  const promenade = view(75.9, 89, first + standingEyeHeight)
  for (const part of ['library', 'library1'] as const) {
    assert.ok(promenade.prepare.has(part))
    assert.ok(!promenade.visible.has(part))
  }
})

test('Turning away from the glazed entrance keeps the next view ready behind the camera', () => {
  const view = arcadeView()
  const camera = new PerspectiveCamera(66, 1.5, 0.08, 310)
  const [x, z] = hallPoint(76, 117.3)
  const eye = libraryFloor + standingEyeHeight
  camera.position.set(x, arcadeFloor + eye, z)
  for (const s of [libraryDoor.s, 125, libraryDoor.s]) {
    const [u, v] = hallPoint(libraryDoor.x, s)
    camera.lookAt(u, arcadeFloor + eye, v)
    camera.updateMatrixWorld()
    const { visible, prepare } = view(76, 117.3, eye, camera)
    assert.ok(visible.has('libraryStacks1'))
    assert.ok(!visible.has('libraryStacks2'))
    assert.ok(prepare.has('yard'))
    assert.equal(visible.has('yard'), s === libraryDoor.s)
  }
})

test('The landing and foyer overlap throughout a crossing and on the return from reception', () => {
  const view = arcadeView()
  for (const [x, s] of [
    [75.9, 102],
    [75.9, 105.5],
    [75.9, 107],
    [74.38, 105.5],
    [74.38, 107],
    [74.5, 108.8],
    [libraryDoor.x, libraryDoor.s],
    [75.9, 110.5],
    [75.9, 113.9],
    [78, 117.3],
    [75.9, 124.8],
  ]) {
    const base = s <= 105.5 ? first : libraryFloor
    const { visible } = view(x, s, base + standingEyeHeight)
    for (const part of ['yard', 'library', 'library1'] as const)
      assert.ok(visible.has(part), part + ' at ' + [x, s])
  }
})

test('All library landings prepare adjacent floors and give the current room priority', () => {
  const view = arcadeView()
  for (const level of libraryLevels) {
    const eye = libraryBase(level) + standingEyeHeight
    for (const [x, s] of [
      [libraryLift.x, libraryLift.s + 1],
      [93, 114.4],
      [103.6, 120],
    ]) {
      const { visible, prepare } = view(x, s, eye)
      assert.deepEqual([...visible].slice(0, 2), ['library', 'library' + level])
      for (const next of libraryLevels)
        if (Math.abs(level - next) === 1) assert.ok(prepare.has(`library${next}`))
    }
  }
})

test('Library detail leaves the distant aisles and the shops below independent', () => {
  const view = arcadeView()
  assert.deepEqual(
    [...view(142, 117, libraryBase(2) + standingEyeHeight).prepare],
    ['library', 'library2', 'libraryStacks2']
  )
  for (const [x, s] of [
    [76, 104],
    [93, 114],
    [142, 117],
    [0, 64],
  ]) {
    const { prepare } = view(x, s, standingEyeHeight)
    assert.ok(![...prepare].some((section) => section.startsWith('library')))
  }
})
