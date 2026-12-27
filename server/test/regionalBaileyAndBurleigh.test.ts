import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Feature } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { radius } from '../../client/src/three/motor'
import { deep, north } from '../../client/src/three/regional/aucklandPlan'
import { on } from '../../client/src/three/regional/napierPlan'
import type { Place } from '../../client/src/three/regional/placePainters'
import { placeGuards, placeWays } from '../../client/src/three/regional/places'
import burleighPlace from '../../client/src/three/regional/places/burleighPlace'
import eastRoadSnug from '../../client/src/three/regional/places/eastRoadSnug'
import graftonEast from '../../client/src/three/regional/places/graftonEast'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('The two raised Bailey Mews doorsteps meet the wall at floor level and leave the path clear', () => {
  const floor = foundationLevel(region.buildings.find((b) => b.id === north.id)!)
  const back = (u: number, out: number) => on(north, u, deep + out)
  for (const u of [6.7, 19.5]) {
    for (const [out, drop] of [
      [0.38, 0],
      [0.785, 0.15],
    ]) {
      const p = back(u, out)
      const tread = placeGuards.find((s) => occupies(...p, s))
      assert.ok(tread, 'missing step at ' + p)
      const height = walkHeight(...tread.centre) + tread.height
      assert.ok(Math.abs(height - (floor - drop)) < 0.001, 'wrong step height at ' + p)
      for (const offset of [-0.75, 0, 0.75]) assert.ok(!streetClear(...back(u + offset, out), 0.03))
    }
    for (const side of [-1, 1]) assert.ok(streetClear(...back(u + side * 1.2, 0.5), radius))
    assert.ok(streetClear(...back(u, 1.29), radius))
  }
  // The bottom steps at the other two doors are below ground.
  for (const u of [34.3, 47]) assert.ok(streetClear(...back(u, 0.55), radius))
})

test('Burleigh Place has one finish at each join and paving across both service ways', () => {
  const painters: Record<string, Place> = { burleighPlace, eastRoadSnug, graftonEast }
  const k = new Kit()
  const faces: Feature[] = []
  k.tri = (a, b, c, finish) => {
    if (a[1] < 0 && a[1] === b[1] && b[1] === c[1])
      faces.push({ id: finish, tags: {}, points: [a, b, c].map(([x, , z]) => [x, z]) })
  }
  for (const painter of Object.values(painters)) for (const _ of painter.paint?.(k) ?? []);
  const road = (id: string) => region.roads.find((f) => f.id === id)!
  const ways = ['w147495402', 'w3986872'].map(road)
  for (const way of ways) {
    const part = painters[placeWays.get(way.id)!]
    assert.ok(part, 'unexpected standard ribbon for ' + way.id)
    way.points.slice(1).forEach((_, i) => part.ribbon?.(k, way, i, roadSection(way, i)))
  }

  // The ordinary asphalt of w54624707 crosses the yard at the turn.
  // There should be just one layer underneath it, then a single join
  // between the concrete lane and the flags of the Grafton forecourt.
  const layers = (x: number, z: number) => faces.filter((f) => occupies(x, z, f)).map((f) => f.id.split(':')[0])
  for (const [x, z] of [
    [1106.7, -213.49],
    [1106.9, -212.37],
    [1140.98, -218],
  ])
    assert.deepEqual(layers(x, z), ['asphalt'])
  for (const x of [1141.02, 1149]) assert.deepEqual(layers(x, -219), ['flags'])

  const cross = road('w54624707')
  const paved = (x: number, z: number) =>
    faces.some((f) => occupies(x, z, f, 1e-6)) ||
    cross.points.slice(1).some((b, i) => nearest(x, z, cross.points[i], b) <= (roadWidth(cross) / 2) ** 2)
  for (const way of ways) {
    way.points.slice(1).forEach((_, i) => {
      const { point, half, d } = roadSection(way, i)
      const n = Math.ceil(d / 0.15)
      for (let j = 0; j <= n; j++) {
        for (const r of [-half, 0, half]) {
          const [x, , z] = point(j / n, r, 0)
          assert.ok(paved(x, z), 'paving ends at ' + [x, z])
          if (!r) assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), 'blocked at ' + [x, z])
        }
      }
    })
  }
})
