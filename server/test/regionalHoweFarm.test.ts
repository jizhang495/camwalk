import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildingFootprints } from '../../client/src/geo/buildingFootprints'
import { region, surveyedBuildings } from '../../client/src/geo/region'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('Howe Farm survives only in the source survey, with no rendered blocks or solid walls', () => {
  // Check the old plots by ID and centre. A future edit or reuse of these
  // ways needs a new comparison with the farm plan before filtering them.
  const plots: [string, number, number][] = [
    ['w155194936', -2518, -2735.73],
    ['w155194942', -2562.45, -2700.3],
    ['w155194943', -2550.35, -2715.18],
    ['w171764960', -2457.25, -2655.95],
    ['w171764965', -2458.25, -2681.18],
    ['w171764981', -2440.35, -2654],
  ]
  const missing = surveyedBuildings.filter((b) => !buildingFootprints.has(b.id))
  assert.deepEqual(new Set(missing.map((b) => b.id)), new Set(plots.map(([id]) => id)))
  for (const [id, x, z] of plots) {
    const plot = missing.find((b) => b.id === id)
    assert.ok(plot, id)
    assert.equal(plot.points.length, 4, id)
    const u = plot.points.reduce((sum, p) => sum + p[0], 0) / 4
    const v = plot.points.reduce((sum, p) => sum + p[1], 0) / 4
    assert.ok(Math.hypot(u - x, v - z) < 0.1, id)
    assert.ok(!blockPlans.has(id), id)
    assert.ok(streetClear(x, z), id)
    for (const [a, b] of plot.points) assert.ok(streetClear((x + a) / 2, (z + b) / 2), id)
  }
  assert.equal(region.roads.find((way) => way.id === 'w501347185')?.tags.access, 'no')
})

test('The neighbouring buildings and all six Cavendish II shells retain their mapped solids', () => {
  // The university reported internal work at Cavendish II in November
  // 2026. Removal of the individual shells has yet to be confirmed.
  const neighbours = ['w171764978', 'w171764966', 'w171764971']
  const physics = ['w14473333', 'w14473479', 'w14473604', 'w14473637', 'w14473159', 'w14473193']
  for (const id of [...neighbours, ...physics, 'w14473027', 'w14473066']) {
    const site = buildingFootprints.get(id)
    assert.ok(site, id)
    assert.equal(
      site,
      surveyedBuildings.find((b) => b.id === id)
    )
    const x = site.points.reduce((sum, p) => sum + p[0], 0) / site.points.length
    const z = site.points.reduce((sum, p) => sum + p[1], 0) / site.points.length
    assert.ok(!streetClear(x, z), id)
  }
})
