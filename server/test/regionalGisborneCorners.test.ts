import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import hawkesHouse from '../../client/src/three/blocks/w172791751'
import lowBuilding from '../../client/src/three/blocks/w172791759'
import bungalow from '../../client/src/three/blocks/w172791761'
import corner from '../../client/src/three/blocks/w172791845'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { edgeMap } from '../../client/src/three/regional/gisborneParts'
import { hawkes } from '../../client/src/three/regional/hawkesPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [hawkesHouse, corner, bungalow, lowBuilding]
const outline = (id: string) => region.buildings.find((b) => b.id === id)!.points

test('The four single buildings of Gisborne Road have sound geometry and stay small', () => {
  for (const model of models) {
    const k = new Kit('district')
    let count = 0
    const { box, tri } = k
    k.box = (...p) => {
      assert.ok(p.slice(0, 6).every((n) => Number.isFinite(n)) && Math.min(p[3], p[4], p[5]) > 0, String(p))
      count += 12
      box.apply(k, p)
    }
    k.tri = (...p) => {
      assert.ok([...p[0], ...p[1], ...p[2]].every(Number.isFinite), String(p))
      count++
      tri.apply(k, p)
    }
    assert.equal(model.mass!(k, region.buildings.find((b) => b.id === model.id)!), true)
    if (process.env.SHOW) console.log(model.name, count)
    assert.ok(count < 12000, `${model.name}: ${count} triangles`)
  }
})

// Place in front of each door in the plan of one edge, and where the walk starts. The door
// of Hawkes House lies at the end of a passage too narrow for the planner, so the walk ends
// at its mouth.
const passage = (hawkes.G + hawkes.entry) / 2
const doors: [name: string, id: string, edge: number, u: number, v: number, start: Vec2][] = [
  ['Hawkes House', hawkesHouse.id, 4, passage, -0.6, [2146, 1504.5]],
  ['66 Perne Avenue', corner.id, 3, 3.72, -0.5, [2196, 1475.4]],
  ['35 Gisborne Road', bungalow.id, 2, 6.25, -1.2, [2217.2, 1418.6]],
  ['Low building', lowBuilding.id, 1, 6.4, -0.8, [2145.4, 1503]],
]
test('Every front door can be reached from the road', () => {
  for (const [name, id, edge, u, v, start] of doors) {
    const door = edgeMap(outline(id), edge)(u, v)
    assert.ok(streetClear(...door, 0.3), name + ' has something in front of its door')
    const walk = walkingRoute(start, door)
    assert.ok(walk.length > 1 && distance(walk.at(-1)!, door) < 1.1, name + ' has no route')
    walk.slice(1).forEach((b, i) => assert.ok(!crossesWall(walk[i], b), name + ' lies behind a wall'))
  }
  const at = edgeMap(outline(hawkesHouse.id), 4)
  // As far as the grey cabinet beside the door.
  for (let v = -0.3; v < hawkes.back - hawkes.cabinet.deep - 0.4; v += 0.2)
    assert.ok(streetClear(...at(passage, v), 0.4), 'the passage is closed at ' + v.toFixed(1))
})
