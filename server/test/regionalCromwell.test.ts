import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'
import { cromwellEdges, cromwellTrees, girth } from '../../client/src/three/regional/cromwellEdges'
import { homePaths } from '../../client/src/three/regional/homePlan'

test('The trees of Cromwell Road stand behind the kerb and clear of every front path', () => {
  assert.equal(cromwellEdges.length, cromwellTrees.length)
  for (const { at, way } of cromwellTrees) {
    const [x, z] = at
    const road = region.roads.find((f) => f.id === way)!
    const off = Math.sqrt(Math.min(...road.points.slice(1).map((p, i) => nearest(x, z, road.points[i], p))))
    const kerb = roadWidth(road) / 2
    assert.ok(off > kerb + girth, 'in the carriageway at ' + at)
    assert.ok(off < kerb + 0.75, 'blocks the pavement at ' + at)
    for (const path of homePaths({ west: x - 9, east: x + 9, north: z - 9, south: z + 9 }))
      for (let i = 1; i < path.length; i++)
        assert.ok(nearest(x, z, path[i - 1], path[i]) > 0.8 ** 2, 'on a front path at ' + at)
  }
})
