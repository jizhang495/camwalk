import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import pub from '../../client/src/three/blocks/w127764625'
import shops from '../../client/src/three/blocks/w127764634'
import garbettB from '../../client/src/three/blocks/w127764645'
import no4 from '../../client/src/three/blocks/w127766204'
import no53 from '../../client/src/three/blocks/w127766205'
import flats from '../../client/src/three/blocks/w127766208'
import terrace from '../../client/src/three/blocks/w127812947'
import garage from '../../client/src/three/blocks/w146202984'
import no14 from '../../client/src/three/blocks/w192234621'
import no13 from '../../client/src/three/blocks/w192234622'
import garbettA from '../../client/src/three/blocks/w192234623'
import no9 from '../../client/src/three/blocks/w192234624'
import no15 from '../../client/src/three/blocks/w192234625'
import no8 from '../../client/src/three/blocks/w192234626'
import no18 from '../../client/src/three/blocks/w192248829'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { castleRowEdges, deck, deckPosts, flatsAt, flatsFloors, portCars, portLevel, pubAt, rear, row, tables } from '../../client/src/three/regional/castleRowPlan' // prettier-ignore
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const models = [pub, shops, no53, flats, no4, terrace, no18, no13, no9, no8, no14, no15, garbettA, garbettB, garage]
const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('Castle Row stays finite and within its budget', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0,
        bad = 0
      const ok = (...n: number[]) => n.every(Number.isFinite) || bad++
      k.tri = (a, b, c) => (triangles++, void ok(...a, ...b, ...c))
      k.box = (x, y, z, w, h, d) => {
        triangles += 12
        ok(x, y, z, w, h, d)
        if (!(w > 0 && h > 0 && d > 0)) bad++
      }
      k.cyl = (x, y, z, a, b, h, _t, sides = 12) => ((triangles += sides * 4), void ok(x, y, z, a, b, h))
      k.rod = (a, b, c, d, e, f, r, _t, sides = 8) => ((triangles += sides * 4), void ok(a, b, c, d, e, f, r))
      k.ball = () => void (triangles += 80)
      k.sign = () => undefined
      assert.equal(model.mass!(k, site(model.id)), true, model.id)
      assert.equal(bad, 0, model.id + ' ' + scope)
      if (process.env.COUNT) console.log(model.id, scope, triangles)
      assert.ok(triangles < 25_000, `${model.id} has ${triangles}`)
    }
})

test('every part can be laid on the ground of the street', () => {
  for (const model of models) assert.doesNotThrow(() => model.mass!(new Kit('district'), site(model.id)), model.id)
})

test('a walker passes through the open bay of the car ports, and the rest is closed', () => {
  const x = (row.arches[row.way][0] + row.arches[row.way][1]) / 2,
    way: Vec2[] = [1.6, 0.4, -0.6, -3, -6, -7.6, -8.6, -10.8].map((z) => flatsAt(x, z))
  way.forEach((p, i) => {
    assert.ok(streetClear(...p), 'bay ' + i)
    if (i) assert.ok(!crossesWall(way[i - 1], p), 'step ' + i)
  })
  for (const [l, r] of row.arches.filter((_, i) => i !== row.way))
    assert.ok(crossesWall(flatsAt((l + r) / 2, rear(l) - 0.8), flatsAt((l + r) / 2, rear(l) + 1)), 'sill at ' + l)
  for (const { x, z } of portCars) assert.ok(!streetClear(...flatsAt(x, z)), 'car at ' + x)
  assert.ok(!streetClear(...flatsAt(3.7, -0.2)), 'pier')
  assert.ok(!streetClear(...flatsAt(15, -4)), 'rooms')
})

test('the flight reaches the deck without a step', () => {
  const top = Math.max(...flatsFloors.flatMap((f) => f.corners.map((c) => c[1])))
  assert.ok(Math.abs(top - portLevel() - deck.level) < 1e-6)
  const flight = flatsFloors[flatsFloors.length - 1]
  assert.ok(Math.abs(flight.corners[2][1] - top) < 1e-6 && Math.abs(flight.corners[3][1] - top) < 1e-6)
  assert.ok(flight.corners[0][1] < top - 2)
})

test('routes from the street reach the doors at both ends of the deck and pass below it', () => {
  const ground = portLevel(),
    up = ground + deck.level,
    street: Vec2 = [-299, -915]
  for (const x of [3.6, 11]) assert.ok(walkingRoute(street, flatsAt(x, -8.9), ground, up).length, 'door at ' + x)
  assert.ok(walkingRoute(street, flatsAt(5.9, -11.1), ground, ground).length, 'court')
})

test('the posts of the deck are solid from the ground to the roof', () => {
  const floor = portLevel() + deck.level
  for (const [i, x] of deckPosts.entries()) {
    const place = flatsAt(x, deck.out + 0.06),
      low = castleRowEdges.find((s) => s.id === 'castle-row-post-low-' + i)!,
      high = castleRowEdges.find((s) => s.id === 'castle-row-post-' + i)!
    assert.equal(low.level, 'ground')
    assert.equal(high.level, undefined)
    // The upper part starts 25 cm below the deck, see CitySurface.ts.
    const top = terrainHeight(...place) + low.height
    assert.ok(top > floor - 0.25 && top < floor, `post ${i} ends ${(floor - top).toFixed(2)} m below the deck`)
    assert.ok(!streetClear(...place), 'post ' + i)
  }
})

test('the tables of The Architect are solid and its door is free', () => {
  for (const { x, z } of tables) assert.ok(!streetClear(...pubAt(x, z)), 'table at ' + x)
  assert.ok(streetClear(...pubAt(6.3, 0.9)))
})
