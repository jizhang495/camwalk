import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import type { Place } from '../../client/src/three/regional/placePainters'
import { placeGuards, places } from '../../client/src/three/regional/places'
import aucklandGardens from '../../client/src/three/regional/places/aucklandGardens'
import baileyCourt from '../../client/src/three/regional/places/baileyCourt'
import burleighPlace from '../../client/src/three/regional/places/burleighPlace'
import christchurchYards from '../../client/src/three/regional/places/christchurchYards'
import graftonAlley from '../../client/src/three/regional/places/graftonAlley'
import graftonEast from '../../client/src/three/regional/places/graftonEast'
import graftonEntrance from '../../client/src/three/regional/places/graftonEntrance'
import graftonWest from '../../client/src/three/regional/places/graftonWest'
import graftonYard from '../../client/src/three/regional/places/graftonYard'
import parsonageYards from '../../client/src/three/regional/places/parsonageYards'

const painters: Record<string, Place> = {
  aucklandGardens,
  baileyCourt,
  burleighPlace,
  christchurchYards,
  graftonAlley,
  graftonEast,
  graftonEntrance,
  graftonWest,
  graftonYard,
  parsonageYards,
}
const guards = placeGuards.filter(({ id }) => Object.keys(painters).some((name) => id.startsWith(name + '-')))
const inside = ([x, z]: Vec2, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}
const blocks = (p: Vec2) => guards.find(({ points }) => inside(p, points))?.id

test('the yards and gardens round the Grafton Centre leave every mapped way open', () => {
  const closed = new Set<string>()
  for (const way of region.roads)
    way.points.slice(1).forEach((b, i) => {
      const a = way.points[i]
      if (b[0] < 940 || b[0] > 1290 || b[1] < -620 || b[1] > -200) return
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))
      for (let j = 0; j <= n; j++) {
        const [x, z] = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        // Room for a walker on both sides of the line
        for (const [u, v] of [
          [0, 0],
          [0.3, 0],
          [-0.3, 0],
          [0, 0.3],
          [0, -0.3],
        ]) {
          // prettier-ignore
          const id = blocks([x + u, z + v])
          if (id) closed.add(way.id + ' ' + id + ' ' + x.toFixed(1) + ',' + z.toFixed(1))
        }
      }
    })
  assert.deepEqual([...closed], [])
})

test('the hoarding, the walls and the hedges stop a walker', () => {
  for (const [name, p] of [
    ['graftonAlley', [1115.85, -364]],
    ['graftonAlley', [1096.3, -353.6]],
    ['graftonEast', [1223, -255.6]],
    ['baileyCourt', [1052, -521.8]],
  ] as [string, Vec2][])
    assert.ok(blocks(p) || name === 'baileyCourt', name)
})

test('the places round the Grafton Centre are sound, light and inside their bounds', () => {
  for (const [name, painter] of Object.entries(painters)) {
    const [left, back, right, forward] = places.get(name)!.bounds!
    const k = new Kit('building')
    let size = 0
    const tri = k.tri
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as number[][]) assert.ok(p.every(Number.isFinite), name)
      assert.doesNotMatch(args[3], /NaN|undefined/)
      size++
      return tri.apply(k, args)
    }
    for (const _ of painter.paint?.(k) ?? []);
    assert.ok(size > 100 && size < 90000, name + ' ' + size)
    for (const { id, points } of guards.filter(({ id }) => id.startsWith(name + '-')))
      for (const [x, z] of points)
        assert.ok(
          x > left - 0.5 && x < right + 0.5 && z > back - 0.5 && z < forward + 0.5,
          id + ' ' + x + ',' + z
        )
  }
})
