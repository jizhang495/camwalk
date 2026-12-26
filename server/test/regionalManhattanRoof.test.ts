import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { bare, look, paint } from './homeChecks'

test('At 22 Manhattan Drive the north wing has two slopes above the low rear addition', () => {
  const [home] = homePlans.get('w578674159')!
  const faces = paint([bare(home)])
  const height = (x: number, z: number) => {
    const hit = look(faces, new Vector3(x, 30, z), new Vector3(0, -1, 0))
    assert.ok(hit.front, 'open roof at ' + [x, z])
    return 30 - hit.distance - home.datum
  }

  // EA 1 m flight P_10771, 11 December 2019. Cell centres on the front
  // slope, ridge and rear slope in map coordinates, then DSM minus DTM.
  // Allow for the 1 m sampling footprint and the ridge tile.
  for (const [x, z, measured] of [
    [1112.562, -829.112, 5.272],
    [1109.533, -828.2, 6.557],
    [1106.504, -827.289, 5.407],
  ]) {
    const y = height(x, z)
    assert.ok(Math.abs(y - measured) < 0.35, [x, z, y, measured].join(' '))
  }
  const rear = height(1104.35, -826.45)
  assert.ok(rear > 1.8 && rear < 3.8)
})
