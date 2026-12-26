import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { Kit } from '../../../client/src/three/kit'
import margaret from '../../../client/src/three/regional/places/margaretRoad'
import { footWidth, roadSection } from '../../../client/src/three/regional/roadSection'
import { nearest, streetClear } from '../../../client/src/three/streetPlan'
import { surfaceBuilder, surfaceHeight } from '../../../client/src/three/surfaceIndex'
import { walkHeight } from '../../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!

test('The Wellbrook Way bends leave a full pavement at the house corners', () => {
  for (const [id, houses] of [
    ['w4076052', ['w486142384', 'w486142395']],
    ['w4076053', ['w925188066']],
    ['w1369947972', ['w925188066']],
    ['w679235532', ['w925188069']],
  ] as const) {
    const f = way(id),
      width = footWidth(f)
    const corners = houses.flatMap((house) => region.buildings.find((b) => b.id === house)!.points)
    for (let i = 0; i < f.points.length - 1; i++) {
      const { d, half, point } = roadSection(f, i)
      for (const side of [-1, 1]) {
        const edge = (t: number): Vec2 => {
          const [x, , z] = point(t, side * half, 0)
          return [x, z]
        }
        const a = edge(0),
          b = edge(1)
        for (const [x, z] of corners) assert.ok(nearest(x, z, a, b) > width ** 2, id + ' at ' + [x, z])
        for (let s = 0; s < d; s += 0.25) {
          const [x, , z] = point(s / d, side * (half + width / 2), 0)
          assert.ok(streetClear(x, z, 0.32, false, walkHeight(x, z)), id + ' at ' + [x, z])
        }
      }
    }
  }
})

test('Both Wellbrook kerbs and the backs of the flags meet on the way to the parking apron', () => {
  const link = way('w1369947972'),
    bend = way('w679235532')
  const a = roadSection(link, link.points.length - 2),
    b = roadSection(bend, 0)
  for (const side of [-1, 1])
    for (const back of [false, true]) {
      const [x, , z] = a.point(1, side * (a.half + (back ? footWidth(link) : 0)), 0)
      const [u, , v] = b.point(0, side * (b.half + (back ? footWidth(bend) : 0)), 0)
      assert.ok(Math.hypot(x - u, z - v) < 0.001)
    }
})

test('Both Bandon Road corners carry the drawn surface up the approach ramps', () => {
  const main = way('w4076061'),
    bandon = way('w4076063')
  const ground = surfaceBuilder(),
    k = new Kit()
  k.tri = ground.add
  k.groundWall = () => {}
  for (const [f, i] of [
    [main, 5],
    [bandon, 0],
  ] as const)
    margaret.ribbon!(k, f, i, roadSection(f, i))
  const faces = ground.finish()
  // Metres along each street inside its open kerbs. On St Margaret's Road
  // the two corners are on the same side, on Bandon Road they face each other.
  for (const [f, i, side, from, end] of [
    [main, 5, 1, 29.15, 31.2],
    [main, 5, 1, 41.05, 43],
    [bandon, 0, -1, 4.8, 7.3],
    [bandon, 0, 1, 4.8, 7.3],
  ] as const) {
    const { d, half, point } = roadSection(f, i)
    for (let s = from; s < end; s += 0.15)
      for (const t of [0.45, 0.65, 0.85]) {
        const [x, , z] = point(s / d, side * (half + t * footWidth(f)), 0)
        const top = surfaceHeight(faces, x, z, -Infinity)
        const gap = walkHeight(x, z) - terrainHeight(x, z) - top
        assert.ok(Math.abs(gap) < 0.04, f.id + ' at ' + [x, z] + ' differs by ' + gap)
      }
  }
})
