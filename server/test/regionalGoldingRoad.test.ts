import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import plan, { lanterns } from '../../client/src/three/regional/places/plans/goldingGreen'
import study from '../../client/src/three/regional/streets/w4196875'
import { nearest, roadWidth } from '../../client/src/three/streetPlan'

const homes = study.homes.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id)!))
const start: Vec2 = [2140, 1329]
const long = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)

test('A walk from Golding Road reaches every front door', () => {
  const fronts = homes.filter((p) => p.type !== 'garage')
  assert.equal(fronts.length, 34)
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

test('The narrow path past 29 to 47 stays a way through', () => {
  const way = region.roads.find((f) => f.id === 'w458722200')!
  const route = walkingRoute(way.points[0], way.points.at(-1)!)
  assert.ok(route.length && long(route) < long(way.points) * 1.2, 'the route goes round')
})

// The flats of goldingFlats.ts carry these roofs on.
test('Estate houses keep the eaves and the ridge of the flats beside them', () => {
  for (const id of ['w173042224', 'w173042226', 'w173038164'])
    for (const p of homePlans.get(id)!) assert.deepEqual([p.eaves, p.ridge], [5.1, 7.1], id)
  const [a, b] = ['w173042224', 'w173042226'].map((id) => homePlans.get(id)![0])
  assert.equal(a.roof, b.roof)
})

test('Lanterns and trees leave the estate paths free', () => {
  const posts = [...lanterns, ...plan.trees.map(([x, z]): Vec2 => [x as number, z as number])]
  for (const [x, z] of posts)
    for (const f of region.roads)
      f.points
        .slice(1)
        .forEach((b, i) =>
          assert.ok(Math.sqrt(nearest(x, z, f.points[i], b)) > roadWidth(f) / 2 + 0.3, f.id + ' at ' + [x, z])
        )
})
