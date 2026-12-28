import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { raisedFootway, roadSection } from '../../client/src/three/regional/footways'
import {
  beside,
  blockPlans,
  blockSolids,
  within,
  type BlockPlan,
} from '../../client/src/three/regional/homeBlockPlan'
import { roofHeight } from '../../client/src/three/regional/homePlan'
import elsworth from '../../client/src/three/regional/places/elsworthPlace'
import { Meter } from './placeMeter'

const north = blockPlans.get('w172139888')!
const south = blockPlans.get('w172139890')!
const edge = (plan: BlockPlan, i: number) => plan.volumes[0].walls.find((wall) => wall.source.includes(i))!

test('Each pair on Elsworth Place has a gable over each upper window and a valley between', () => {
  for (const [i, peak] of [
    [4, 8.4],
    [8, 8.66],
  ]) {
    const { stretches, openings, patches } = edge(north, i)
    const windows = openings.filter((o) => o.floor === 1)
    assert.equal(windows.length, 2)
    const rising = stretches.filter((s) => s.y1 > s.y0 + 1)
    assert.equal(rising.length, 2)
    for (const [j, slope] of rising.entries()) {
      assert.ok(Math.abs(slope.x1 - windows[j].x) < 0.08)
      assert.ok(Math.abs(slope.y1 - peak) < 0.02)
    }
    assert.ok(Math.abs(rising[1].y0 - 5.7) < 0.03)
    assert.equal(patches.length, 0)
  }
  for (const i of [2, 6, 10]) {
    const { patches, openings } = edge(north, i)
    assert.ok(patches.some((p) => p.y0 > 2.5 && p.finish.startsWith('render:')))
    assert.equal(openings.filter((o) => o.letter === 'd').length, 2)
  }
})

test('Elsworth window hoods clear the glass and shed water away from both walls', () => {
  for (const plan of [north, south]) {
    for (const i of plan === north ? [4, 8, 12] : [11]) {
      const wall = edge(plan, i)
      const windows = wall.openings.filter((o) => o.floor === 0)
      assert.equal(windows.length, i === 4 || i === 8 ? 2 : 1)
      for (const window of windows) {
        const at = (out: number) => beside(wall, window.x, out)
        const hood = plan.volumes.find((v) => v.hung && within(at(0.3), v.ring))
        assert.ok(hood && hood.foot !== undefined && hood.foot > window.top)
        assert.ok(hood.options.cover?.startsWith('concrete:'))
        const planes = hood.parts[0].planes
        assert.ok(roofHeight(planes, at(0.1)) > roofHeight(planes, at(0.5)))
      }
    }
    assert.equal(blockSolids(plan).length, 0)
  }
})

test('Both sides of the Elsworth bend have asphalt behind stone kerbs', () => {
  const way = region.roads.find((f) => f.id === 'w4196839')!
  for (const side of [-1, 1]) {
    const surfaces = new Set<string>()
    raisedFootway(way, 3, side, roadSection(way, 3), {
      tri(_a, _b, _c, tint) {
        surfaces.add(tint.split(':')[0])
      },
    })
    assert.ok(surfaces.has('stone') && surfaces.has('asphalt'))
    assert.ok(!surfaces.has('pavement'))
  }
})

test('The garage roof rises to the house and the timber screens leave the entrance open', () => {
  const wall = edge(south, 9)
  const slope = wall.stretches[0]
  assert.ok(slope.x1 > 1.6 && slope.y1 > slope.y0 + 1.3)
  assert.ok(!wall.patches.length, 'A rectangular patch leaves brick showing below the sloping verge')
  assert.ok(edge(south, 10).openings.some((o) => o.letter === 'd'))
  assert.equal(edge(south, 8).openings.filter((o) => o.letter === 'G').length, 2)
  const k = new Meter('Elsworth Place')
  for (const _ of elsworth.paint(k)) continue
  assert.ok(k.triangles > 100 && k.triangles < 800, 'Elsworth setting triangles ' + k.triangles)
})
