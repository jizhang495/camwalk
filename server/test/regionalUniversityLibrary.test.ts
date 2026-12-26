import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import library from '../../client/src/three/blocks/r1950099'
import { forecourt } from '../../client/src/three/regional/libraryGrounds'
import { tiled } from '../../client/src/three/regional/universityLibraryParts'
import {
  bookStacks,
  libraryFloors,
  libraryPoint,
  librarySolids,
  podium,
} from '../../client/src/three/regional/libraryPlan'
import type { P3 } from '../../client/src/three/regional/placeParts'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = region.buildings.find((f) => f.id === library.id)!
const distance = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1])

test('The model is one closed set of valid parts for the walk and for the export', () => {
  for (const scope of ['district', 'building'] as const) {
    const k = new Kit(scope)
    let parts = 0,
      triangles = 0,
      top = 0,
      slits = 0
    k.box = (_x, _y, _z, w, h, d) => {
      parts++
      assert.ok(Math.min(w, h, d) > 0)
    }
    k.tri = (a, b, c, finish) => {
      triangles++
      assert.ok([...a, ...b, ...c].every(Number.isFinite))
      top = Math.max(top, a[1], b[1], c[1])
      if (finish.startsWith('glass:') && Math.abs(b[1] - 21.3) < 1e-6 && Math.abs(c[1] - 36.7) < 1e-6) slits++
    }
    assert.equal(library.mass!(k, site), true)
    // Five glazed slits on the east side of the tower and three on the west.
    assert.equal(slits, 8)
    assert.ok(top > 47 && top < 49, `${top}`)
    assert.ok(triangles < 45_000 && parts < 3_000, `${triangles} triangles, ${parts} boxes`)
  }
})

test('Pantiles meet the exact edges of a hipped slope and face outdoors', () => {
  const ring: P3[] = [
    [0, 4, 3],
    [12, 4, 3],
    [9, 7, 0],
    [3, 7, 0],
  ]
  const k = new Kit('building')
  let area = 0
  k.tri = (a, b, c) => {
    const [p, q] = [b, c].map((v) => v.map((n, i) => n - a[i]))
    const up = p[2] * q[0] - p[0] * q[2]
    assert.ok(up > 0)
    area += up / 2
    // Every corner lies on the plane, or on the crest of a roll above it.
    for (const [, y, z] of [a, b, c])
      assert.ok((y + z - 7) / Math.SQRT2 > -1e-6 && (y + z - 7) / Math.SQRT2 < 0.06)
  }
  tiled(k, ring, ['pantile:#a4705a'])
  assert.ok(Math.abs(area - 27) < 1.2, `${area}`)
})

test('The steps rise evenly from the drive to a podium that reaches the porch', () => {
  const level = libraryFloors[1].corners[0][1]
  const [flight, ...flats] = libraryFloors
  assert.ok(flats.every((floor) => floor.corners.every(([, y]) => y === level)))
  const heights = flight.corners.map(([, y]) => y)
  assert.ok(Math.abs(Math.max(...heights) - level) < 1e-9)
  assert.ok(Math.abs(level - Math.min(...heights) - podium.rise) < 1e-9)
  // The walk really climbs them, without a jump, up to the porch.
  let last = walkHeight(...libraryPoint(1.6, 14))
  for (let v = 13.9; v > 6.2; v -= 0.1) {
    const y = walkHeight(...libraryPoint(1.6, v))
    assert.ok(y - last > -0.02 && y - last < 0.2, `${v}: ${last} to ${y}`)
    last = y
  }
  assert.ok(Math.abs(last - level) < 1e-3)
  const k = new Kit()
  const treads: number[] = []
  k.box = (_x, y, _z, w, h, d) => {
    if (w === 2 * podium.half && d < 0.3 && h > 0.06) treads.push(y + h / 2)
  }
  forecourt(k)
  assert.equal(treads.length, podium.risers - 1)
  treads.forEach((y, i) =>
    assert.ok(Math.abs(y - (podium.rise * (podium.risers - 1 - i)) / podium.risers) < 1e-6)
  )
})

test('Fourteen book stacks cross the forecourt in one line, with four twisted ones before the door', () => {
  assert.equal(bookStacks.length, 14)
  const twisted = bookStacks.filter((s) => s.twisted)
  assert.equal(twisted.length, 4)
  const door = libraryPoint(0, 0)
  for (const { place } of twisted) assert.ok(Math.abs(place[1] - door[1]) < 6.6)
  for (let i = 1; i < 14; i++)
    assert.ok(Math.abs(distance(bookStacks[i].place, bookStacks[i - 1].place) - 2.82) < 0.02)
})

test('Lamps, walls and stacks leave the mapped paths and the main door open', () => {
  // The approach from the drive to the door, between two of the stacks.
  for (let v = 7; v < 34; v += 0.25) assert.ok(streetClear(...libraryPoint(1.6, v), 0.35), `door ${v}`)
  const paths = ['w133762386', 'w1064357121', 'w1064357123', 'w99120416', 'w133762365', 'w1215368865']
  for (const id of paths) {
    const way = region.roads.find((f) => f.id === id)!
    assert.ok(way, id)
    way.points.slice(1).forEach((b, i) => {
      const a = way.points[i],
        n = Math.ceil(distance(a, b) / 0.3)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        const hit = librarySolids.find((s) => occupies(...p, s, 0.33))
        assert.ok(!hit, `${id} meets ${hit?.id} at ${p.map((v) => v.toFixed(1))}`)
      }
    })
  }
})
