import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { shrubWidth } from '../../client/src/three/regional/catharineFences'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import * as middle from '../../client/src/three/regional/places/plans/catharineGardensMiddle'
import * as north from '../../client/src/three/regional/places/plans/catharineGardensNorth'
import * as south from '../../client/src/three/regional/places/plans/catharineGardensSouth'
import { footWidth, streets } from '../../client/src/three/regional/roadSection'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const shrubs = [north, middle, south].flatMap((garden) => garden.shrubs)

test('Shrubs and fences of the gardens at Catharine Street stop a walker', () => {
  for (const [x, z] of shrubs) assert.ok(!streetClear(x, z, 0.33), 'shrub at ' + [x, z])
  for (const [home, line] of [...north.plots, ...middle.plots])
    for (let i = 2; i < line.length; i += 2) {
      const at = [(line[i - 2] + line[i]) / 2, (line[i - 1] + line[i + 1]) / 2] as const
      assert.ok(!streetClear(...at, 0.33), 'fence of ' + home)
    }
})

test('No shrub stands on a road or its pavement', () => {
  const roads = region.roads.filter((f) => streets.has(f.tags.highway))
  for (const [x, z, high] of shrubs)
    for (const f of roads)
      for (let i = 1; i < f.points.length; i++) {
        const free = roadWidth(f) / 2 + footWidth(f) + shrubWidth(high) / 3
        assert.ok(nearest(x, z, f.points[i - 1], f.points[i]) > free ** 2, [x, z] + ' stands in ' + f.id)
      }
})

test('The shop bay in the end wall of 66 Catharine Street is solid where it is drawn', () => {
  const { frame, wide } = homePlans.get('w133636159')![14]
  for (let v = 4.4; v <= 6.2; v += 0.3) {
    assert.ok(!streetClear(...toWorld(frame, [wide + 0.42, v]), 0.33), 'bay at ' + v)
    assert.ok(streetClear(...toWorld(frame, [wide + 1, v]), 0.33), 'pavement at ' + v)
  }
})
