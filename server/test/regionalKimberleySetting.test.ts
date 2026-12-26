import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { boatRings } from '../../client/src/three/regional/kimberleyBoatsPlan'
import { rings } from '../../client/src/three/regional/kimberleyDoors'
import aylestone from '../../client/src/three/regional/places/plans/aylestoneRoad'
import east from '../../client/src/three/regional/places/plans/kimberleyBacksEast'
import south from '../../client/src/three/regional/places/plans/kimberleyBacksSouth'
import west from '../../client/src/three/regional/places/plans/kimberleyBacksWest'
import { placeGuards } from '../../client/src/three/regional/places'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const free = (x: number, z: number, r = 0.3) => streetClear(x, z, r, false, walkHeight(x, z))
const gardens = [east, west, south, aylestone]
const fences = placeGuards.filter(
  (g) => /^(kimberleyBacks|kimberleyEnd|aylestoneRoad)/.test(g.id) && !g.id.includes('trunk')
)
const near = <T extends { points: Vec2[] }>(list: T[]) =>
  list.filter((f) => f.points.some(([x, z]) => x > 740 && x < 1080 && z > -1200 && z < -820))

test('Fences and trees of the gardens at Kimberley Road stay out of every mapped way', () => {
  const ways = near(region.roads)
  assert.ok(fences.length > 100)
  assert.ok(ways.some((w) => w.id === 'w1165394672'))
  const clear = (x: number, z: number, gap: number, name: string) => {
    for (const way of ways)
      for (let i = 1; i < way.points.length; i++) {
        const d = Math.sqrt(nearest(x, z, way.points[i - 1], way.points[i]))
        assert.ok(d > roadWidth(way) / 2 + gap, `${name} at ${x},${z} is ${d.toFixed(2)} m from ${way.id}`)
      }
  }
  for (const { id, points } of fences)
    for (const [i, [a, b]] of points.entries()) {
      const [c, d] = points[(i + 1) % points.length]
      for (let t = 0; t < 1; t += 0.2) clear(a + (c - a) * t, b + (d - b) * t, 0.1, id)
    }
  const homes = near(region.buildings)
  for (const [x, z] of gardens.flatMap((g) => g.trees)) {
    clear(x, z, 0.4, 'Tree')
    for (const b of homes) assert.ok(!occupies(x, z, b), `Tree at ${x},${z} stands in ${b.id}`)
  }
})

test('The path behind 56 to 90, the lanes between the boathouses and the river path are open', () => {
  assert.equal(boatRings.length, 6)
  for (const id of ['w1165394672', 'w289757389', 'w297162044', 'w1549904761', 'w668339455']) {
    const way = region.roads.find((r) => r.id === id)!
    for (let i = 1; i < way.points.length; i++) {
      const [[a, b], [c, d]] = [way.points[i - 1], way.points[i]]
      const long = Math.hypot(c - a, d - b),
        n = Math.ceil(long)
      for (let j = 0; j <= n; j++) {
        const [x, z] = [a + ((c - a) * j) / n, b + ((d - b) * j) / n]
        assert.ok(
          [0, 0.4, -0.4, 0.8, -0.8].some((s) => free(x + ((d - b) * s) / long, z - ((c - a) * s) / long)),
          `${id} is closed at ${x.toFixed(1)},${z.toFixed(1)}`
        )
      }
    }
  }
})

test('Every ring over a front door belongs to a house with a round doorway', () => {
  assert.equal(rings.size, 24)
  for (const id of rings.keys()) {
    const [plan] = homePlans.get(id) ?? []
    assert.equal(plan?.options.porch, 'round', id)
    assert.ok(!plan.far, id)
  }
})
