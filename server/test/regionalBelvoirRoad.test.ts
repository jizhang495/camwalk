import assert from 'node:assert/strict'
import test from 'node:test'
import plan, {
  at,
  axis,
  fence,
  pillarBox,
  pollard,
} from '../../client/src/three/regional/places/plans/belvoirRoad'
import { streetClear } from '../../client/src/three/streetPlan'

const long = (i: number) => Math.hypot(axis[i + 1][0] - axis[i][0], axis[i + 1][1] - axis[i][1])

test('Limes, lamps and the pillar box leave both pavements of Belvoir Road open', () => {
  const shut: string[] = []
  // The far side of the bend is the mouth of Manhattan Drive.
  for (const segment of [0, 1])
    for (let s = segment ? 0 : 9; s < long(segment) - (segment ? 6 : 1); s += 0.25)
      for (const side of [-1, 1])
        if (![4.1, 4.4, 4.7].some((off) => streetClear(...at(segment, s, side * off), 0.4)))
          shut.push([segment, s, side].join(' '))
  assert.deepEqual(shut, [])
})

test('Every lime, the pillar box and the boards beside 13 stop a walker', () => {
  for (const [x, z] of plan.trees) assert.ok(!streetClear(x, z, 0.1), 'lime at ' + [x, z])
  for (const spot of [pillarBox, pollard]) assert.ok(!streetClear(...spot, 0.1), 'open at ' + spot)
  const [a, b] = fence.slice(1)
  for (let t = 0; t <= 1; t += 0.1)
    assert.ok(!streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.1), 'boards at ' + t)
})
