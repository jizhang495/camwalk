import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import hub from '../../client/src/three/blocks/w1064052676'
import fitz from '../../client/src/three/blocks/w5649709'
import mosque from '../../client/src/three/blocks/w674380818'
import { Kit } from '../../client/src/three/kit'
import { length, occupies, streetClear } from '../../client/src/three/streetPlan'

// The front of the model and its solid backing serve different purposes.
// A flush backing would cover the lobby behind the entrance glazing. Walks
// still stop at the original footprint, even under the recessed porticoes.
function inspect(model: BuildingDetail, interior: Vec2[]) {
  const site = region.buildings.find((b) => b.id === model.id)!
  const points = structuredClone(site.points)
  const backing = model.shell!(site)
  const k = new Kit()
  const columns: Vec2[] = [],
    feet: Vec2[] = [],
    panes: Vec2[] = []
  k.tri = k.sign = k.ball = k.rod = () => {}
  model.extra!(k, site, model.eaves!)
  // Inspect the placed spans, including bespoke instanced stonework.
  // A turn of the whole portico must not change a column's diameter.
  k.visitGeometry({
    instance(shape, matrix, finish) {
      if (!shape.boundingBox) shape.computeBoundingBox()
      const bounds = shape.boundingBox!
      const size = bounds.getSize(new Vector3()).multiply(new Vector3().setFromMatrixScale(matrix))
      const { x, y, z } = bounds.getCenter(new Vector3()).applyMatrix4(matrix)
      const narrow = Math.min(size.x, size.z),
        wide = Math.max(size.x, size.z)
      if (size.y > 8 && narrow > 0.9 && wide < 1.5) columns.push([x, z])
      if (y < 0.1 && narrow > 0.7 && wide < 1) feet.push([x, z])
      if (finish === 'plateGlass' && size.y > 2 && y - size.y / 2 < 2.1) panes.push([x, z])
    },
    triangle() {},
  })
  assert.deepEqual(site.points, points, model.name + ' modified the survey')
  for (const [x, z] of interior) {
    assert.ok(occupies(x, z, site), 'Lost collision at ' + [x, z])
    assert.ok(!streetClear(x, z), 'Walk entered the lobby at ' + [x, z])
    assert.ok(!occupies(x, z, backing, 0.1), 'Wall masks the interior at ' + [x, z])
  }
  return { columns, feet, panes }
}

function row(centres: Vec2[], count: number, spacing: number) {
  assert.equal(centres.length, count)
  const sorted = centres.slice().sort((a, b) => a[0] - b[0])
  for (let i = 1; i < sorted.length; i++)
    assert.ok(Math.abs(length(sorted[i - 1], sorted[i]) - spacing) < 0.05, 'Unexpected bay pitch')
}

test('The Fitzwilliam keeps an eight-column front and an open vista to the revolving door', () => {
  const { columns, panes } = inspect(fitz, [
    [150.446, 413.33],
    [145.187, 417.949],
    // The two side stairs look clear across the lateral colonnade.
    [164.34, 433.668],
    [161.701, 430.663],
    [134.71, 399.933],
    [132.071, 396.927],
  ])
  const centre: Vec2 = [152, 411.965]
  // Distance to the main line through the two outside columns.
  const front = columns.filter(([x, z]) => Math.abs((x - centre[0]) * 0.751 - (z - centre[1]) * 0.66) < 0.2)
  row(front, 8, 3.072)
  assert.equal(columns.length - front.length, 6)
  assert.equal(panes.filter((p) => length(p, [145.223, 417.918]) < 0.65).length, 4)
})

test('Both mosque arcades have a clear view through the screen and retain their eight-metre bays', () => {
  const { feet, panes } = inspect(mosque, [
    [2373.969, 766.91],
    [2396.489, 715.879],
  ])
  row(
    feet.filter(([, z]) => z > 750),
    4,
    8.1
  )
  row(
    feet.filter(([, z]) => z < 750),
    2,
    8.1
  )
  for (const p of [
    [2373.5, 768.75],
    [2397.32, 714.53],
  ] as Vec2[])
    assert.ok(panes.some((q) => length(p, q) < 0.12))
})

test('West Hub keeps separate garden sliding doors and a campus revolving entrance', () => {
  const { panes } = inspect(hub, [
    [-1883.865, -694.222],
    [-1878.424, -715.054],
  ])
  assert.equal(panes.filter((p) => length(p, [-1883.36, -692.719]) < 0.78).length, 4)
  assert.ok(panes.some((p) => length(p, [-1878.977, -716.447]) < 0.12))
})
