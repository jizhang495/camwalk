import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { heightAt, homePlans, toLocal, toWorld } from '../../client/src/three/regional/homePlan'
import davy, { roadside as davyTrees } from '../../client/src/three/regional/places/plans/davyGround'
import plan, {
  lamps,
  roadside,
  shrubs,
  whitebeams,
} from '../../client/src/three/regional/places/plans/brackynGreen'
import corrie from '../../client/src/three/regional/streets/w1113730546'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const long = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)
const home = (id: string) => homePlans.get(id)![0]

test('Four houses back to back share one ridge', () => {
  for (const [front, back] of [
    ['w1000934623', 'w1000934624'],
    ['w1000934621', 'w1000934622'],
    ['w1000934633', 'w1000934634'],
    ['w1000934636', 'w1000934635'],
    ['w1000934638', 'w1000934637'],
    ['w1000934639', 'w1000934640'],
  ].map((pair) => pair.map(home))) {
    // Both slopes meet over the wall between the two backs.
    const point = toWorld(front.frame, [front.wide / 2, front.depth])
    const [a, b] = [front, back].map(
      (p) => p.datum + Math.min(...p.main.planes.map((s) => heightAt(s, toLocal(p.frame, point))))
    )
    assert.ok(Math.abs(a - b) < 0.12, front.id + ' and ' + back.id + ' part by ' + (a - b).toFixed(2))
  }
})

test('The council yard has its 32 garages', () => {
  const doors = corrie.blocks
    .filter(([, , o]) => o.garageDoor === '#8c9298')
    .flatMap(([, , o]) => Object.values(o.walls ?? {}).flat())
  assert.equal(doors.join('').replaceAll('.', '').length, 32)
})

test('The paths over the greens and the way below the garage roof stay open', () => {
  for (const id of ['w3987152', 'w13870759', 'w227171856', 'w346495649', 'w227171857']) {
    const { points } = region.roads.find((f) => f.id === id)!
    const route = walkingRoute(points[0], points.at(-1)!)
    assert.ok(route.length && long(route) < long(points) * 1.15 + 1, id + ' goes round')
  }
})

test('Trees, lamps and shrubs stand clear of the carriageways', () => {
  const posts = [
    ...lamps.map(([at]) => at),
    ...[...whitebeams, ...roadside, ...davyTrees].map(({ at }) => at),
    ...[...plan.trees, ...shrubs].map(([x, z]): Vec2 => [Number(x), Number(z)]),
  ]
  for (const [x, z] of posts)
    for (const f of region.roads)
      f.points
        .slice(1)
        .forEach((b, i) =>
          assert.ok(Math.sqrt(nearest(x, z, f.points[i], b)) > roadWidth(f) / 2 + 0.3, f.id + ' at ' + [x, z])
        )
})

test('Trees of the avenues are solid and their leaves clear a walker', () => {
  const trees = [...whitebeams, ...roadside, ...davyTrees]
  assert.equal(trees.length, plan.solids.concat(davy.solids).filter(([id]) => id.startsWith('tree-')).length)
  for (const { at, h, crown, clear } of trees) {
    assert.ok(!streetClear(...at, 0.05), 'Nothing stops a walker at ' + at)
    // Leaves start at four fifths of the clear stem.
    assert.ok(clear * 0.8 >= 1.6 && clear < h / 2 && crown < h * 1.05, 'Odd tree at ' + at)
  }
})

test('Gardens behind the terrace on Davy Road leave the front of the house 30A open', () => {
  // The review camera of 30A and the ground before its garden front.
  for (const spot of [
    [1786.9, 1151.6],
    [1786, 1143],
  ] satisfies Vec2[])
    assert.ok(streetClear(...spot, 0.3), 'Blocked at ' + spot)
})
