import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Feature } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { roadFinish } from '../../client/src/three/regional/roadFinish'
import { regionalDeck } from '../../client/src/three/regional/bridgeDecks'
import { on } from '../../client/src/three/regional/places/plans/stationRoad'
import { locateStreet, reduceSquare, reduceStreet } from '../../tools/horizon/streets'
import { TileEncoder } from '../../tools/horizon/encode'
import type { TriangleSink } from '../../tools/horizon/types'

const way = (id: string) => region.roads.find((f) => f.id === id)!
type Face = Parameters<TriangleSink>

test('the long eastern railway and Grange Road fit the tile grid without duplication', () => {
  for (const f of [region.railways.find((f) => f.id === 'w34563343')!, way('w3997905')]) {
    const rail = !!f.tags.railway
    const tiles = new Map<string, TileEncoder>()
    const output: Face[] = []
    let start = 0
    for (let index = 0; index + 1 < f.points.length; index++) {
      const a = f.points[index],
        b = f.points[index + 1]
      locateStreet({ f, index, start, rail }, 216, (x, z, emit) => {
        const key = Math.floor(x / 216) + ',' + Math.floor(z / 216)
        if (!tiles.has(key)) tiles.set(key, new TileEncoder())
        const sink = tiles.get(key)!.sink(f.id)
        emit((...face) => {
          sink(...face)
          output.push(face)
        })
      })
      start += Math.hypot(a[0] - b[0], a[1] - b[1])
    }
    assert(tiles.size >= 3)
    assert.deepEqual(output, street(f, rail))
    for (const tile of tiles.values()) assert(tile.finish().triangles > 0)
  }
})

function street(f: Feature, rail = false) {
  const faces: Face[] = []
  let start = 0
  for (let index = 0; index < f.points.length - 1; index++) {
    const [x, z] = f.points[index],
      [u, v] = f.points[index + 1]
    reduceStreet({ f, index, start, rail }, (...face) => faces.push(face))
    start += Math.hypot(x - u, z - v)
  }
  return faces
}

test('concrete, slabs, grassy and unbound paths retain their finish on distant ribbons', () => {
  const lane = way('w44221476')
  assert.equal(lane.tags.surface, 'concrete')
  assert.equal(roadFinish(lane), 'aggregate:#e1e1df')
  const samples = ['concrete', 'concrete:plates', 'asphalt', 'grass', 'ground', 'sett'].map((surface) => {
    const f = { ...lane, tags: { highway: 'footway', surface } }
    const faces = street(f)
    assert(faces.length > 0)
    return faces[0][3]
  })
  assert.equal(new Set(samples.map((rgb) => rgb.join(','))).size, samples.length)
  const [cast, , tar, grass] = samples
  assert(cast.every((c, i) => c > tar[i] && c < 0.35))
  assert(grass[1] > grass[2] && grass[1] < 0.15)
  assert.equal(roadFinish(lane, true), 'asphalt:#a79584')
  assert.equal(roadFinish(way('w1388870067')), 'flags:#e3dacc')
})

test('Distant Station Road follows the surveyed asymmetric kerbs and slopes, with three broad finishes', () => {
  const faces = street(way('w134578407'))
  assert.ok(faces.length > 0 && faces.length < 500)
  assert.equal(new Set(faces.map((face) => face[3].join())).size, 3)
  const points = faces.flatMap(([a, b, c]) => [a, b, c])
  for (const offset of [-7.42, -3.3, 5.7, 8.1]) {
    const [x, z] = on(60, offset)
    assert.ok(
      points.some(([u, , v]) => Math.hypot(x - u, z - v) < 0.001),
      'Missing kerb or footway edge'
    )
  }
  for (const [a, b, c] of faces) {
    const x = (a[0] + b[0] + c[0]) / 3,
      z = (a[2] + b[2] + c[2]) / 3
    const y = (a[1] + b[1] + c[1]) / 3
    assert.ok(Math.abs(y - terrainHeight(x, z)) < 0.08, 'Road cuts into the grass or floats')
    assert.ok((b[2] - a[2]) * (c[0] - a[0]) > (b[0] - a[0]) * (c[2] - a[2]), 'Surface faces down')
  }
})

test("Thompson's Lane bounds subdivision even on thin triangles across a change of slope", () => {
  const f = way('w51791866')
  const faces = street(f)
  assert.ok(faces.length >= 2 * (f.points.length - 1) && faces.length <= 256)
  for (const face of faces) assert.ok(face.flat().every(Number.isFinite))
})

test('A straight span on one terrain plane needs only one quad per band', () => {
  const f: Feature = {
    id: 'short',
    points: [
      [1003, 997],
      [1007, 997],
    ],
    tags: { highway: 'residential', sidewalk: 'right' },
  }
  assert.equal(street(f).length, 4)
  assert.equal(street(f, true).length, 2)
  assert.equal(street({ ...f, tags: { highway: 'footway' } }).length, 2)
  assert.equal(street({ ...f, tags: { highway: 'footway', tunnel: 'yes' } }).length, 0)
})

test('Station Square, Eddington and Quayside use the closed paving alone', () => {
  for (const id of ['w1442894849', 'w501347129', 'w128363757']) {
    const f = way(id)
    assert.equal(street(f).length, 0)
    const area =
      f.points.slice(1).reduce((sum, [u, v], i) => sum + f.points[i][0] * v - u * f.points[i][1], 0) / 2
    let surface = 0
    reduceSquare(f, (a, b, c) => {
      surface += ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) / 2
    })
    // The Clayton frontage adds an apron extending west of the square.
    if (id === 'w1442894849') assert.ok(surface > Math.abs(area) + 500)
    else assert.ok(Math.abs(surface - Math.abs(area)) < 0.001)
  }
})

test('Magdalene Bridge keeps its measured deck above the river', () => {
  const f = way('w3992971')
  const deck = regionalDeck(f, 0)!
  assert.ok(deck.length)
  const faces = street(f)
  assert.deepEqual(
    faces.map(([a, b, c]) => [a, b, c]),
    deck.flatMap(({ a, b, c, d }) => [
      [a, b, c],
      [a, c, d],
    ])
  )
})
