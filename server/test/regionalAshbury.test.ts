import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { planStairFlats, stairFlats } from '../../client/src/three/regional/goldingPlan'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import plan, { lanterns } from '../../client/src/three/regional/places/plans/ashburyClose'
import study from '../../client/src/three/regional/streets/w3995582'
import { nearest, roadWidth } from '../../client/src/three/streetPlan'

const homes = study.homes.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id)!))
const long = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)

test('A walk from Coleridge Road reaches every front door of Ashbury Close', () => {
  const start: Vec2 = [1944, 1538.5]
  const fronts = homes.filter((p) => p.type !== 'garage')
  assert.equal(fronts.length, 20)
  const lost = fronts.filter((p) => {
    const door = toWorld(p.frame, [p.door, -0.9])
    const route = walkingRoute(start, door)
    return !route.length || distance(route.at(-1)!, door) > 1 || long(route) > distance(start, door) * 2 + 40
  })
  assert.deepEqual(
    lost.map((p) => p.id),
    []
  )
})

test('The blocks of flats between the houses stand under level ridges', () => {
  const level = (id: string) => planStairFlats(region.buildings.find((b) => b.id === id)!).level
  assert.equal(new Set(['w173033832', 'w173033831', 'w173033833', 'w173034791'].map(level)).size, 1)
  assert.equal(new Set(['w173034796', 'w173034795', 'w172659384'].map(level)).size, 1)
  // 48 runs on into 49 to 52.
  const [p] = homePlans.get('w173042214')!
  assert.ok(Math.abs(p.datum + p.eaves - (stairFlats.w172659397.datum! + 5.1)) < 0.01, `${p.datum} ${p.eaves}`)
})

test('Lanterns and trees leave the paths of Ashbury Close free', () => {
  for (const [x, z] of [...lanterns, ...plan.trees.map(([x, z]): Vec2 => [x as number, z as number])])
    for (const f of region.roads)
      f.points
        .slice(1)
        .forEach((b, i) =>
          assert.ok(Math.sqrt(nearest(x, z, f.points[i], b)) > roadWidth(f) / 2 + 0.3, f.id + ' at ' + [x, z])
        )
})
