import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { studies } from '../../client/src/three/regional/streetStudies'
import { streetClear } from '../../client/src/three/streetPlan'

// Pretoria Road and the small buildings round it: roofs which run on, the way through to Ferry
// Path and the pavements between parked cars and garden walls.
const road = studies.get('w586622952')!
const plan = (id: string) => homePlans.get(id)![0]
const way = (id: string) => region.roads.find((f) => f.id === id)!

test('Each terrace of Pretoria Road stands under one roof', () => {
  const rows = [
    ['w879810950', 'w879810951', 'w879810952', 'w879810953', 'w879810954'],
    ['w879810934', 'w879810933', 'w879810932'],
    ['w879810958', 'w879810959', 'w879810960', 'w879810961', 'w879810962'],
    ['w879810955', 'w879810956', 'w879810957'],
  ]
  for (const ids of rows)
    for (const [i, id] of ids.slice(1).entries()) {
      const [left, right] = [plan(ids[i]), plan(id)]
      assert.equal(typeof left.joined[1] === 'object' && left.joined[1].site.id, id)
      assert.equal(left.roof, right.roof, ids[i] + ' and ' + id)
    }
  assert.equal(road.homes!.flatMap((r) => r.homes).length, 45)
})

test('The path beside 41 leads through to Ferry Path', () => {
  const [a, b] = way('w587485537').points
  for (let i = 0; i <= 200; i++) {
    const t = i / 200
    const at = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as const
    // The last metres lie among the crossing of Pretoria Road.
    assert.ok(streetClear(...at, 0.6), 'closed at ' + at)
  }
})

test('A walker reaches every front door from the pavement of Pretoria Road', () => {
  for (const [id] of road.homes!.flatMap((r) => r.homes)) {
    const p = plan(id)
    assert.ok(p.garden?.gates.length, id + ' has no gate')
    const out = Math.max(...p.garden.paving.flat().map(([, v]) => -v))
    for (let v = 0.7; v < out + 0.6; v += 0.25)
      assert.ok(streetClear(...toWorld(p.frame, [p.door, -v]), 0.4), id + ' at ' + v.toFixed(2))
  }
})
