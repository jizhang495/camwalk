import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { Kit } from '../../../client/src/three/kit'
import { axisHeight, clearance, radius } from '../../../client/src/three/motor'
import { blockPlans, within } from '../../../client/src/three/regional/homeBlockPlan'
import ravensworth from '../../../client/src/three/regional/places/ravensworthGardens'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const ground = (p: Vec2) => walkHeight(...p, terrainHeight(...p))

function checkGround(points: Vec2[], paving?: Vec2[][]) {
  let y = ground(points[0])
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]]
    const steps = Math.max(1, Math.ceil(distance(a, b) / 0.05))
    for (let j = 0; j <= steps; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / steps
      const z = a[1] + ((b[1] - a[1]) * j) / steps
      y = walkHeight(x, z, y)
      assert.ok(Math.abs(y - terrainHeight(x, z)) < 0.3, 'Unexpected level at ' + [x, z])
      assert.ok(streetClear(x, z, radius + clearance, false, y), 'Obstruction at ' + [x, z])
      if (paving)
        assert.ok(
          paving.some((face) => within([x, z], face)),
          'Gap in paving at ' + [x, z]
        )
    }
  }
}

test('The station service aisle stays on the ground below Carter Bridge in both directions', () => {
  // At the w614575985 junction the same map point also lies on w3709356.
  const [a, b] = way('w1217506774')
  assert.ok(walkHeight(...a) - ground(a) > 2 * axisHeight)
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    const route = walkingRoute(from, to, ground(from), ground(to))
    assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.2)
    const length = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    assert.ok(length < distance(from, to) + 4, 'Detour of ' + length + ' m')
    checkGround([from, to])
    checkGround([...route, to])
  }
})

test('Ravensworth Gardens keeps both jambs and a clear passage between the two turns', () => {
  // The line of w893732805 grazes a jamb. Check the actual walk from just
  // outside each end and continue onto w893732804 and w893732803.
  const { datum, volumes } = blockPlans.get('w134668654')!
  for (const [edge, letter] of [
    [4, 'T'],
    [2, 'O'],
  ] as const) {
    const wall = volumes[0].walls.find((w) => w.source.includes(edge))!
    const opening = wall.openings.find((o) => o.letter === letter && !o.floor)
    assert.ok(opening, 'Missing passage opening on edge ' + edge)
    assert.ok(opening.x > opening.w / 2 && opening.x + opening.w / 2 < distance(wall.p, wall.q))
    assert.ok(datum + opening.top - ground(way('w893732805')[edge === 4 ? 0 : 1]) > 2 * axisHeight)
  }
  // At the south bend w893732803 and w893732802 meet on the corner
  // of w134668655. Follow the paving round its short return.
  const turn: Vec2 = [1269.87, 886.37]
  const points: Vec2[] = [
    way('w893732804')[0],
    [1268.4, 871.4],
    [1266.5, 879.94],
    [1267.1, 885.15],
    turn,
    way('w893732802')[0],
  ]
  checkGround(points)
  checkGround(points.reverse())

  // The separate south passage w893732806 opens onto the street.
  const link: Vec2[] = [way('w893732807')[0], [1255.92, 882.99], [1256.663, 882.853], [1269.817, 887.496], turn]
  checkGround(link)
  checkGround(link.reverse())
})

test('The paving reaches the west entrance and turns round the east corner of the south passage', () => {
  const k = new Kit()
  const paving: Vec2[][] = []
  k.tri = (a, b, c) => {
    if (a[1] < 0 && a[1] === b[1] && a[1] === c[1]) paving.push([a, b, c].map(([x, , z]): Vec2 => [x, z]))
  }
  for (const _ of ravensworth.paint(k));
  // The straight survey lines leave grass between the walks and the usable openings.
  checkGround(
    [
      [1255.85, 883.08],
      [1255.92, 882.99],
      [1256.663, 882.853],
      [1257.14, 883.02],
    ],
    paving
  )
  checkGround(
    [
      [1267.1, 885.15],
      [1269.87, 886.37],
    ],
    paving
  )
})
