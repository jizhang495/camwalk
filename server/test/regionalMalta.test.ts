import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'
import { maltaTrees, maltaWay } from '../../client/src/three/regional/maltaEdges'
import { homePaths } from '../../client/src/three/regional/homePlan'

test('The trees of Malta Road stand behind the pavement and clear of every front door', () => {
  const road = region.roads.find((f) => f.id === maltaWay)!
  for (const { at } of maltaTrees) {
    const [x, z] = at
    const off = Math.sqrt(nearest(x, z, road.points[0], road.points[1]))
    assert.ok(off > roadWidth(road) / 2 + 1.48 + 0.3 && off < 8.5, 'on the pavement or at the wall: ' + at)
    for (const path of homePaths({ west: x - 9, east: x + 9, north: z - 9, south: z + 9 }))
      for (let i = 1; i < path.length; i++)
        assert.ok(nearest(x, z, path[i - 1], path[i]) > 0.8 ** 2, 'on a front path at ' + at)
  }
})
