import assert from 'node:assert/strict'
import test from 'node:test'
import {
  bench,
  bushes,
  drive,
  green,
  half,
  axis,
  lamp,
} from '../../client/src/three/regional/places/plans/montrealSquare'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import type { Vec2 } from '../../client/src/geo'

const away = ([x, z]: Vec2) => Math.sqrt(Math.min(...axis.slice(1).map((b, i) => nearest(x, z, axis[i], b))))

test('The narrow roadway of Montreal Square is free and its green lies inside it', () => {
  for (const at of green) assert.ok(away(at) > half + 0.1, `the green reaches the roadway at ${at}`)
  for (const [i, b] of axis.slice(1).entries()) {
    const a = axis[i],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)
    for (let j = 0; j <= n; j++) {
      // One lane stays open on the side of the houses, also beside the parked cars.
      const d = Math.hypot(b[0] - a[0], b[1] - a[1])
      const at: Vec2 = [
        a[0] + ((b[0] - a[0]) * j) / n - ((b[1] - a[1]) / d) * 0.9,
        a[1] + ((b[1] - a[1]) * j) / n + ((b[0] - a[0]) / d) * 0.9,
      ]
      assert.ok(streetClear(...at, 0.33), `the roadway is closed at ${at.map((v) => v.toFixed(1))}`)
    }
  }
})

test('Bench, bushes and lamp of the square stop a walker and stand off the roadway', () => {
  for (const at of [bench[0], lamp, ...bushes.map(([at]) => at)]) {
    assert.ok(!streetClear(...at, 0.33), `people walk through what stands at ${at}`)
    assert.ok(away(at) > half - 0.05, `${at} stands in the roadway`)
  }
})

test('A route leads from Montreal Road to the paving before 8 to 11', () => {
  const to: Vec2 = [2457.5, 889]
  const route = walkingRoute([2513, 903], to)
  const end = route.at(-1)
  assert.ok(end && Math.hypot(end[0] - to[0], end[1] - to[1]) < 0.6)
  assert.ok(drive.length > 3)
})
