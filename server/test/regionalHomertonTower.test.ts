import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { region } from '../../client/src/geo/region'
import east from '../../client/src/three/blocks/w148113981'
import west from '../../client/src/three/blocks/w148113994'
import type { Kit } from '../../client/src/three/kit'
import { flatBlocks } from '../../client/src/three/regional/homeBlockPaint'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { Faces, look } from './homeChecks'

test('The Cavendish tower rises west of Great Hall and the east range steps down to Queen’s Wing', () => {
  // Heights above terrain at EA 1 m cell centres, P_10771, 11 December
  // 2019. Allow for the sloped roofs and crenellations within each cell.
  const painted = (model: typeof west) => {
    const site = region.buildings.find((b) => b.id === model.id)!
    const k = new Faces('building')
    assert.ok(flatBlocks(k as unknown as Kit, site, model.extra))
    return k
  }
  const tower = painted(west)
  const court = painted(east)
  assert.equal(west.partOf, 'w148113995')
  assert.ok(tower.bounds[4] > 22 && tower.bounds[4] < 23)
  assert.ok(court.bounds[4] < 19)
  for (const [roof, x, z, h] of [
    [tower, 1249.28, 2001.52, 22.45],
    [court, 1328.95, 1978.85, 15.08],
    [court, 1328.1, 1973.82, 4.7],
    [court, 1325.51, 1993.76, 6.83],
    [court, 1331.51, 1993.94, 4.36],
  ] as const) {
    const hit = look(roof, new Vector3(x, 30, z), new Vector3(0, -1, 0))
    assert.ok(hit.front && Math.abs(30 - hit.distance - h) < 1, 'roof near ' + [x, z])
  }
})

test('The lawn and station approaches stop before the unsurveyed indoor links', () => {
  // Queen’s Wing Archway, the Station Square stair and the west cycle ramp.
  for (const [x, z, insideX, insideZ] of [
    [1322.63, 1996.54, 1328.73, 1994.8],
    [1378.3, 1017.64, 1382.79, 1008.62],
    [1364.66, 977.57, 1372.67, 980.44],
  ]) {
    assert.ok(streetClear(x, z, 0.33, false, walkHeight(x, z)), 'approach near ' + [x, z])
    assert.ok(!streetClear(insideX, insideZ, 0.33, false, walkHeight(insideX, insideZ)), 'link near ' + [x, z])
  }
})
