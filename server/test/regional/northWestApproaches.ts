import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../../client/src/geo/region'
import { Kit } from '../../../client/src/three/kit'
import { nearest } from '../../../client/src/three/roadPlan'
import { surfaceBuilder, surfaceHeight } from '../../../client/src/three/surfaceIndex'
import { roadSection } from '../../../client/src/three/regional/roadSection'
import { roadEnd } from '../../../client/src/three/regional/huntingdonRoad'
import { on } from '../../../client/src/three/regional/places/plans/huntingdon'
import { rails, hedges } from '../../../client/src/three/regional/places/plans/eddingtonAvenue'
import { pavementLift } from '../../../client/src/three/pavementHeight'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'
import { far, near, noses } from '../../../client/src/three/regional/places/plans/huntingdonCrossing'
import { road } from '../../../client/src/three/regional/places/plans/mountPleasantHalls'
import { front } from '../../../client/src/three/regional/places/plans/murrayRoadside'
import crossing from '../../../client/src/three/regional/places/huntingdonCrossing'
import { at, keepLeft, posts } from '../../../client/src/three/regional/places/plans/victoriaRefuge'
import avenue from '../../../client/src/three/regional/places/eddingtonAvenue'
import huntingdon from '../../../client/src/three/regional/places/huntingdonJunction'
import madingley from '../../../client/src/three/regional/places/madingleyVerge'
import victoria from '../../../client/src/three/regional/places/victoriaRefuge'

const way = (id: string) => region.roads.find((f) => f.id === id)!
class Ground extends Kit {
  readonly groundIndex = surfaceBuilder()
  constructor(readonly match: RegExp) {
    super()
  }
  override tri(...[a, b, c, finish]: Parameters<Kit['tri']>) {
    if (this.match.test(finish)) this.groundIndex.add(a, b, c)
  }
}

test('Huntingdon Road keeps its south-west lanes to the playing field path and eases back after it', () => {
  const k = new Ground(/^asphalt:/)
  for (const _ of huntingdon.paint!(k) ?? []);
  const asphalt = k.groundIndex.finish()
  for (const [s, edge] of [
    [290, 9.25],
    [300, 9],
    [315, 8.2],
    [325, 7.6],
    [335, 7.2],
  ]) {
    for (let r = 3.5; r < edge - 0.05; r += 0.25)
      assert.ok(surfaceHeight(asphalt, ...on(s, r), -1) > -0.02, 'missing carriageway at ' + s + ', ' + r)
  }
  const next = roadSection(way('w1032682138'), 0)
  const [x, , z] = next.point(0, next.half, 0)
  const [u, v] = on(roadEnd, 7.2)
  assert.ok(Math.hypot(x - u, z - v) < 0.08)
  const [a, , b] = next.point(21 / next.d, -next.half, 0)
  const [c, , d] = next.point(21 / next.d, next.half, 0)
  assert.ok(Math.abs(Math.hypot(a - c, b - d) - 8) < 0.01)
  for (const line of [rails[1], hedges[1]])
    for (let i = 1; i < line.length; i++)
      for (const [p, q] of way('w430429949').points.slice(0, 3))
        assert.ok(nearest(p, q, line[i - 1], line[i]) > 2.5 ** 2)
})

test('The block paving from Eddington Avenue reaches the Huntingdon Road footway without a grass seam', () => {
  const verge = new Ground(/^grass:/)
  for (const _ of huntingdon.paint!(verge) ?? []);
  const grass = verge.groundIndex.finish()
  const f = way('w430429949')
  const path = new Ground(/^setts:/)
  for (const i of [0, 1]) avenue.ribbon!(path, f, i, roadSection(f, i))
  const blocks = path.groundIndex.finish()
  // The oblique join spans both segments and crosses the back of the asphalt.
  for (const i of [0, 1]) {
    const { point, d } = roadSection(f, i)
    for (let s = 0.05; s < d; s += 0.05)
      for (const r of [-1.75, -1, 0, 1, 1.75]) {
        const [x, , z] = point(s / d, r, 0)
        const top = surfaceHeight(blocks, x, z, -1)
        assert.ok(top > -0.02 && surfaceHeight(grass, x, z, -1) < top, 'path at ' + [x, z])
      }
  }
})

test('Madingley Road has grass between the kerbs and paths, with hard crossings for the south drives', () => {
  const k = new Ground(/^grass:/)
  const east = way('w169131674'),
    west = way('w33721886')
  for (const f of [east, west]) for (const i of [0, 1]) madingley.ribbon(k, f, i, roadSection(f, i))
  const grass = k.groundIndex.finish()
  for (const [f, i, s] of [
    [east, 0, 35],
    [east, 1, 34],
    [west, 0, 13],
    [west, 1, 12],
  ] as const) {
    const section = roadSection(f, i)
    for (const side of [-1, 1]) {
      const [x, , z] = section.point(s / section.d, side * 5, 0)
      assert.ok(surfaceHeight(grass, x, z, -1) > 0)
    }
  }
  for (const [i, s] of [
    [0, 84],
    [0, 114],
    [1, 7],
    [1, 50],
  ]) {
    const section = roadSection(east, i)
    const [x, , z] = section.point(s / section.d, -5, 0)
    assert.equal(surfaceHeight(grass, x, z, -1), -1)
  }
})

test('The Victoria Road refuge connects the two staggered crossings and keeps the posts outside them', () => {
  const k = new Ground(/^(asphalt|tactile|portland):/)
  for (const _ of victoria.paint(k));
  const deck = k.groundIndex.finish()
  for (let s = 0; s <= 6.1; s += 0.1) assert.ok(surfaceHeight(deck, ...at(s, 0), -1) > 0)
  for (const id of ['w141699652', 'w1587285895', 'w1587285896']) {
    const [a, b] = way(id).points
    for (const [x, z] of [...keepLeft, ...posts]) assert.ok(nearest(x, z, a, b) > 1.25 ** 2)
  }
})

test('The Huntingdon Road signals leave both drops and the stagger across the island open', () => {
  const k = new Ground(/^(asphalt|tactile|pavement):/)
  for (const _ of crossing.paint(k));
  const deck = k.groundIndex.finish()
  for (const id of ['w1032682167', 'w1032682168', 'w141699649']) {
    const [a, b] = way(id).points
    for (const [x, z] of [...near, ...far, ...noses]) assert.ok(nearest(x, z, a, b) > 1.25 ** 2)
    for (let i = 0; i <= 50; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 50
      const z = a[1] + ((b[1] - a[1]) * i) / 50
      assert.ok(streetClear(x, z, 0.33, false, walkHeight(x, z)), 'obstacle on ' + id)
      if (id === 'w1032682168') assert.ok(surfaceHeight(deck, x, z, -1) > 0, 'missing island')
    }
  }
  for (const p of [road(61.24, 21.19), road(50.14, 37.75)]) assert.ok(pavementLift(...p) < 0.02, 'raised kerb')
})

test('Both approaches at No. 1 Huntingdon Road stay clear of the porch, hedges and cycle parking', () => {
  for (const u of [0, 10.06])
    for (let i = 0; i <= 48; i++) {
      const [x, z] = front(u, 6.7 - i * 0.079)
      assert.ok(streetClear(x, z, 0.33, false, walkHeight(x, z)), 'obstructed surgery approach at ' + [x, z])
    }
})
