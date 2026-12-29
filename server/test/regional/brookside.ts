import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { footWidth, roadSection } from '../../../client/src/three/regional/roadSection'
import { streetClear } from '../../../client/src/three/streetPlan'

// West-facing walls, sampled independently of the walking outline. The
// front of each canted bay projects about 0.8 m beyond the brickwork.
test('Brookside forecourts end at the wall or the projecting bay', () => {
  const faces: Vec2[] = [
    // Nos 5 and 6 stand about 3.1 m behind the mapped line in the 2019 EA survey.
    [372.561, 926.804],
    [370.967, 909.427],
    // Terrace from 17 down to 8 and the corner at 18–19.
    [361.056, 811.187],
    [362.625, 826.456],
    [363.51, 835.061],
    [364.338, 843.119],
    [364.977, 849.336],
    [365.626, 855.653],
    [366.327, 862.467],
    [367.027, 869.281],
    [367.728, 876.095],
    [368.428, 882.909],
    [360.619, 808.224],
    [358.877, 795.755],
    // Projecting centres at 6, 12, 14, 16 and the corner house.
    [370.356, 913.5],
    [365.006, 857.928],
    [363.742, 845.14],
    [361.548, 823.803],
    [358.359, 798.19],
  ]
  for (const [x, z] of faces) {
    assert.ok(streetClear(x - 0.36, z, 0.31), 'Stopped short of the facade at ' + [x, z])
    assert.ok(!streetClear(x + 0.05, z, 0.02), 'Inside the facade at ' + [x, z])
  }
  // The short south-facing return of No. 8, before the steps of No. 7.
  assert.ok(!streetClear(371.32, 887.005, 0.02))
  assert.ok(streetClear(371.32, 887.21, 0.06))
})

test('Brookside keeps the pavement past the steps and both bridge decks clear', () => {
  for (const id of ['w148699120', 'w4040785', 'w23799054', 'w23799056']) {
    const way = region.roads.find((r) => r.id === id)!
    for (let i = 0; i < way.points.length - 1; i++) {
      const { point, d, half } = roadSection(way, i)
      const side = id === 'w148699120' ? 1 : id === 'w4040785' ? -1 : 0
      for (let s = 0; s <= d; s += 0.25) {
        const [x, , z] = point(s / d, side * (half + footWidth(way) / 2), 0)
        if (z < 703 || z > 977) continue
        assert.ok(streetClear(x, z, 0.36), id + ' at ' + [x, z])
      }
    }
  }
  for (const [x, z] of [
    [342.45, 793.5],
    [342.5, 788.2],
    [341.5, 899],
    [341.4, 905.5],
  ]) {
    assert.ok(!streetClear(x, z, 0.1), 'Open water at ' + [x, z])
  }
})

// A clear deck centre can still leave the automatic route going round
// the brook. Check each span alone and with both approaches.
test('Routes over Hobson’s Brook stay on the local crossing in both directions', () => {
  const line = (id: string) => region.roads.find((r) => r.id === id)!.points
  for (const [before, bridge, after] of [
    ['w4040787', 'w23799054', 'w23799055'],
    ['w5236358', 'w23799056', 'w23799057'],
  ]) {
    for (const span of [line(bridge), [line(before)[0], line(after).at(-1)!]]) {
      const a = span[0],
        b = span.at(-1)!
      for (const [from, to] of [
        [a, b],
        [b, a],
      ]) {
        const route = walkingRoute(from, to)
        const length = route.slice(1).reduce((d, p, i) => d + distance(route[i], p), 0)
        assert.ok(
          route.length > 1 && length <= distance(from, to) + 3,
          bridge + ' from ' + from + ' routed ' + length + ' m'
        )
      }
    }
  }
})
