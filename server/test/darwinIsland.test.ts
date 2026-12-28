import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { onWater, streetClear } from '../../client/src/three/streetPlan'
import { inCam } from '../../client/src/three/terrainMesh'

test('The Darwin islands agree with the dry terrain and the channel still blocks walking', () => {
  for (const [x, z] of [
    [-214, 362.2],
    [-226.2, 409.6],
    [-219.5, 425.1],
  ]) {
    assert.equal(inCam(x, z), false)
    assert.equal(onWater(x, z, 0.33), false)
  }
  assert.ok(inCam(-231, 413) && onWater(-231, 413, 0.33))
  assert.equal(streetClear(-231, 413), false)
})

test('The Second Island path is clear from the bridge to the glade in both directions', () => {
  const path = region.roads.find((f) => f.id === 'w740998416')!.points
  const start = path[0],
    end = path.at(-1)!
  for (const [x, z] of path) assert.ok(streetClear(x, z))
  assert.ok(walkingRoute(start, end).length > 1)
  assert.ok(walkingRoute(end, start).length > 1)
})
