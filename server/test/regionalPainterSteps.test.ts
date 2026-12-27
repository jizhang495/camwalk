import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import rayDolby from '../../client/src/three/blocks/r17935287'
import stLukes from '../../client/src/three/blocks/w136651688'
import chapel from '../../client/src/three/blocks/w147318813'
import conservation from '../../client/src/three/blocks/w151609777'
import edenHouse from '../../client/src/three/blocks/w172026869'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import { paintBlockPlan } from '../../client/src/three/regional/homeBlockPaint'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { collegeGrounds } from '../../client/src/three/regional/stEdmundsGrounds'

type Painter = (k: Kit) => Generator<void>

// Count the work between pauses in the live builder. A box is a single
// instance, whereas a stone moulding or a spray of leaves emits many triangles.
function submissions(paint: Painter, stream: boolean) {
  const k = new Kit()
  const totals = { tri: 0, box: 0, cyl: 0, rod: 0, ball: 0, stamp: 0, convexGround: 0 }
  let count = 0
  for (const op of Object.keys(totals) as (keyof typeof totals)[])
    k[op] = () => {
      totals[op]++
      count++
    }
  const steps: number[] = []
  const work = paint(k)
  for (const _ of stream ? k.steps(work) : work) {
    if (count) steps.push(count)
    count = 0
  }
  if (count) steps.push(count)
  return { totals, steps }
}

function check(name: string, minimum: number, paint: Painter) {
  const { totals, steps } = submissions(paint, true)
  assert.deepEqual(totals, submissions(paint, false).totals, name)
  assert.ok(steps.length >= minimum, name + ' painted in ' + steps.length + ' parts')
  // Empty yields or moving only small details into later steps still leave
  // a long pause. Keep any one part below half the work of these models.
  assert.ok(Math.max(...steps) * 2 < steps.reduce((a, b) => a + b, 0), name + ' submissions per step ' + steps)
}

test('Large regional buildings can pause between elevations and wings', () => {
  for (const model of [chapel, rayDolby, conservation, stLukes, edenHouse]) {
    const site = region.buildings.find((b) => b.id === model.id)!
    check(model.name, 4, function* (k) {
      rigid(k, foundationLevel(site), () => assert.equal(model.mass!(k, site), true))
      yield
    })
  }
})

test('The St Edmund’s planting beds stream separately', () => {
  check('St Edmund’s grounds', 15, collegeGrounds)
})

test('Staggered roofs on Bateman Street and Victoria Road stream in sections', () => {
  for (const id of ['w172026877', 'w144223698', 'w110256314']) {
    const plan = blockPlans.get(id)!
    const volume = plan.volumes[0]
    assert.ok(volume.parts.length > 1)
    check(id, volume.walls.length + volume.parts.length, function* (k) {
      paintBlockPlan(k, plan)
      yield
    })
  }
})
