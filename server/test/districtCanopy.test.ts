import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import {
  allTrees,
  centreTrees,
  districtTrees,
  regionalTreePoint,
  surveyedTrees,
  westernTrees,
} from '../../client/src/geo/trees'
import { nearest, roadWidth } from '../../client/src/three/roadPlan'

test('Additional crowns enter both inventories once, clear of mapped and previously surveyed trees', () => {
  const previous = [...centreTrees, ...westernTrees]
  const stems = [...previous.map((t) => t.point), ...region.trees.map(regionalTreePoint)]
  const fixed = new Set(allTrees)
  const streamed = new Set(surveyedTrees)
  const ids = new Set(previous.map((t) => t.id))
  for (const tree of districtTrees) {
    const { id, point, tags } = tree
    const [x, z] = point
    assert.ok(fixed.has(tree) && streamed.has(tree) && !ids.has(id), id)
    assert.ok(stems.every(([a, b]) => (x - a) ** 2 + (z - b) ** 2 >= 6.5 ** 2), id)
    const diameter = Number(tags.diameter_crown)
    assert.ok(diameter > 0 && diameter < Number(tags.height), id)
    ids.add(id)
    stems.push(point)
  }
  assert.equal(allTrees.length, previous.length + districtTrees.length)
  assert.equal(surveyedTrees.length, westernTrees.length + districtTrees.length)
})

test('Grantchester trees frame the field gates and tea garden with the main approaches clear', () => {
  for (const [x, z] of [[-1208, 2042], [-1420, 2585], [-1410, 2855]]) {
    assert.ok(districtTrees.some(({ point: [a, b] }) => Math.hypot(x - a, z - b) < 20))
  }
  // Meadow walk, bank path, FP 11 bridge, parish church, tea garden and High Street.
  const ways = ['w4159699', 'w497478664', 'w25159819', 'w103994052', 'w56315561', 'w27430424', 'w48654407']
  for (const way of ways) {
    const road = region.roads.find(({ id }) => id === way)!
    const clearance = roadWidth(road) / 2 + 0.8
    for (const { id, point: [x, z] } of districtTrees) {
      for (let i = 1; i < road.points.length; i++) {
        assert.ok(nearest(x, z, road.points[i - 1], road.points[i]) > clearance ** 2, id + ' by ' + way)
      }
    }
  }
})
