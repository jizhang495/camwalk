import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Feature, Vec2 } from '../../client/src/geo'
import { regionalTreePoint } from '../../client/src/geo/centreTrees'
import { region } from '../../client/src/geo/region'
import { streetTree } from '../../client/src/geo/streetTrees'
import { beside } from '../../client/src/three/regional/madingleyRoad'
import { placeTrees } from '../../client/src/three/regional/places'
import { farEnd, lamps, pits } from '../../client/src/three/regional/places/plans/brookgate'
import { carriageway, cycleTracks, trackEdge } from '../../client/src/three/regional/places/westbrookStops'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { occupies, regionalFurniture, streetClear } from '../../client/src/three/streetPlan'
import { clearHeight } from '../../client/src/three/vegetation/headroom'

const way = (id: string) => region.roads.find((f) => f.id === id)!
const stem = (id: number) => regionalTreePoint(region.trees[id - 1])

// Follow the same mitres and intermediate bends as the road painter.
function lanes(f: Feature) {
  return f.points.slice(1).flatMap((_, index) => {
    const { bends, point, half } = roadSection(f, index)
    const pair = (t: number, side: number): Vec2 => {
      const [x, , z] = point(t, side * half, 0)
      return [x, z]
    }
    const cuts = [0, ...(bends ?? []), 1]
    return cuts.slice(1).map((b, i) => {
      const a = cuts[i]
      return { id: f.id, tags: f.tags, points: [pair(a, -1), pair(b, -1), pair(b, 1), pair(a, 1)] }
    })
  })
}

test('Constant kerbs leave tree clearance over the Avalon and Hereward lanes and both pavements', () => {
  for (const id of ['w375514456', 'w389554559']) {
    const f = way(id)
    for (let i = 0; i < f.points.length - 1; i++) {
      const { point } = roadSection(f, i)
      for (const r of [-3.6, 0, 3.6]) {
        const [x, , z] = point(0.5, r, 0)
        assert.ok(clearHeight(x, z) >= (r === 0 ? 4.2 : 3), id + ' at ' + x + ', ' + z)
      }
    }
  }
})

function checkStems(markers: readonly number[], roads: Feature[]) {
  for (const marker of markers) {
    const p = stem(marker)
    assert.equal(streetTree(...region.trees[marker - 1]), p, 'r' + marker)
    // A square trunk guard has a 0.22 m half-width and a 0.312 m half-diagonal.
    for (const road of roads) assert.ok(!occupies(...p, road, 0.32), 'r' + marker + ' on ' + road.id)
    assert.ok(
      regionalFurniture.some((g) => g.id.startsWith('tree-') && occupies(...p, g)),
      'r' + marker
    )
  }
}

test('Westbrook trees and their guards clear the rebuilt road and both cycle bypasses', () => {
  // The tapered carriageway replaces w1030384246 and w1327071838.
  // w126946665 follows the old track axis through the new planting strip.
  const roads: Feature[] = [{ id: 'Milton Road', tags: {}, points: carriageway }]
  for (const [side, line] of Object.entries(cycleTracks)) {
    const at = beside(line)
    for (let i = 1; i < line.length; i++)
      roads.push({
        id: side + ' track',
        tags: {},
        points: [at(i - 1, -trackEdge), at(i - 1, trackEdge), at(i, trackEdge), at(i, -trackEdge)],
      })
  }
  checkStems([1121, 1122, 1524, 1626], roads)
})

test('Mapped stems and their walking guards stay off the fitted carriageways and cycle tracks', () => {
  for (const [ids, markers] of [
    [['w143954797'], [2100, 2106, 2108, 2109, 2110]],
    [['w329465080'], [2024, 2025, 2026]],
    [['w54621757'], [1255, 1645, 1646]],
    [
      ['w45460795', 'w1327071846', 'w45196396'],
      [1118, 1509, 1516, 1538],
    ],
    [
      ['w45460795', 'w126946606'],
      [1511, 1517],
    ],
    [
      ['w43341810', 'w1327297866', 'w1113776310'],
      [1514, 1521, 1522, 1523, 1525, 1532, 1537, 1623],
    ],
    [
      ['w501347156', 'w501347158'],
      [638, 641, 663, 665, 666, 668],
    ],
    [
      ['w501347173', 'w501347210'],
      [733, 734, 735, 736, 738],
    ],
    [
      ['w3997858', 'w433457228'],
      [604, 621],
    ],
    [['w3875326'], [1074, 1078]],
    [['w179616799'], [1120]],
    [['w1030384245'], [1515, 1539, 1542]],
    [['w128216352'], [1617]],
    [['w501347136'], [1286]],
    [['w1014648364'], [1229]],
    [['w143755556'], [1248]],
    [['w143755562'], [1370, 1371]],
    [['w51285822'], [1566]],
    [['w513363349'], [1642]],
    [['w28657610'], [1766]],
    [['w1507192131'], [1147]],
    [['w3994638'], [1898]],
    [['w138996690', 'w3997769'], [268]],
    [['w4072472'], [413]],
  ] as const) {
    checkStems(
      markers,
      ids.flatMap((id) => lanes(way(id)))
    )
  }
})

test('The Wellington Court tree stands beside the drive, clear of the service lane', () => {
  const court = placeTrees.filter(({ point: [x, z] }) => x > 1210 && x < 1235 && z > -425 && z < -410)
  assert.equal(court.length, 1)
  const [{ point }] = court
  for (const panel of lanes(way('w90297314'))) assert.ok(!occupies(...point, panel, 0.3))
  assert.equal(streetClear(...point, 0.01), false)
})

test('The Brookgate limes stand in their hedges with a clear path on each side of the road', () => {
  const beds = pits.filter(([at]) => at === farEnd)
  assert.equal(beds.length, 3)
  for (const [i, [at, from, to, left, right]] of beds.entries()) {
    const bed = { id: 'bed', tags: {}, points: [at(from, left), at(to, left), at(to, right), at(from, right)] }
    assert.ok(occupies(...stem(2026 - i), bed))
    assert.ok(right < -4.43)
    for (const [loc, s, r] of lamps) assert.ok(!occupies(...loc(s, r), bed, 0.2))
  }
  for (let s = 7; s <= 25; s += 0.25)
    for (const side of [-1, 1]) assert.ok(streetClear(...farEnd(s, side * 3.7), 0.33))
})
