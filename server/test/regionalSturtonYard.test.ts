import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import arched from '../../client/src/three/blocks/w37802807'
import southWing from '../../client/src/three/blocks/w37802808'
import eleven from '../../client/src/three/blocks/w37802804'
import cartOpening from '../../client/src/three/blocks/w37802805'
import glassDoor from '../../client/src/three/blocks/w37802806'
import courtyard from '../../client/src/three/blocks/w37802809'
import corner from '../../client/src/three/blocks/w37802810'
import stair from '../../client/src/three/blocks/w37802812'
import loftDoor from '../../client/src/three/blocks/w37802814'
import streetEnd from '../../client/src/three/blocks/w37802815'
import front from '../../client/src/three/blocks/w37802817'
import north from '../../client/src/three/blocks/w37802818'
import south from '../../client/src/three/blocks/w48204296'
import { Kit } from '../../client/src/three/kit'
import { sturtonYardSolids, yard } from '../../client/src/three/regional/sturtonYardPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [
  courtyard,
  arched,
  southWing,
  corner,
  stair,
  loftDoor,
  streetEnd,
  north,
  south,
  front,
  eleven,
  cartOpening,
  glassDoor,
]

test('The ranges and houses of The Courtyard are sound and light', () => {
  for (const model of models) {
    const site = region.buildings.find((f) => f.id === model.id)!
    const k = new Kit('district')
    let size = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as [number, number, number][])
        assert.ok(p.every(Number.isFinite), model.id)
      assert.doesNotMatch(args[3], /NaN|undefined/)
      size++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id + ' ' + args.join())
      size += 12
      box.apply(k, args)
    }
    assert.equal(model.mass!(k, site), true)
    assert.ok(size > 500 && size < 20000, model.id + ' has ' + size)
  }
})

test('The mapped drive leads through the open gate into the yard', () => {
  const { points } = region.roads.find((f) => f.id === 'w37800820')!
  for (let i = 1; i < points.length; i++)
    for (let t = 0; t <= 1; t += 0.02) {
      const [a, b] = [points[i - 1], points[i]]
      const [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      assert.ok(streetClear(x, z, 0.9), x.toFixed(1) + ' ' + z.toFixed(1))
    }
})

test('Every door of the yard can be reached, and nobody walks through the parts missing from the map', () => {
  const doors = { 'the glass doors': [], 'the views': [] } as Record<string, [number, number][]>
  doors['the glass doors'] = [
    [12.2, 5.6],
    [23, 5.6],
    [30.6, 5.6],
    [9.6, 14],
    [9.6, 16.4],
    [6.1, 23.7],
    [30.7, 6.1],
    [30.7, 11.3],
    [36.8, 12.75],
    [37, 17.8],
    [13.85, 24],
    [21.93, 24],
    [26.46, 24],
    [29.67, 24],
    [38.1, 24.9],
    [45.7, 28.85],
  ].map(([u, v]) => yard(u, v))
  doors['the views'] = models.map(({ view }) => [view[0], view[1]])
  for (const [name, places] of Object.entries(doors))
    for (const [x, z] of places)
      assert.ok(streetClear(x, z, 0.36), name + ' ' + x.toFixed(1) + ' ' + z.toFixed(1))
  for (const [u, v] of [
    [34, 9],
    [37, 4],
    [10, 5.5],
    [39.4, 17.8],
    [11, 9.3],
    [31, 28],
    [35, 30.3],
    [34, 27],
  ])
    assert.ok(!streetClear(...yard(u, v), 0.2), u + ' ' + v)
  assert.equal(new Set(sturtonYardSolids.map((f) => f.id)).size, sturtonYardSolids.length)
})
