import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import adamEve from '../../client/src/three/regional/places/adamEveStreet'
import eastRoad from '../../client/src/three/regional/places/eastRoad'
import gardens from '../../client/src/three/regional/places/johnGardens'
import { adam, dover, kerbs, on, park } from '../../client/src/three/regional/places/plans/adamEveStreet'
import { hoops, phones } from '../../client/src/three/regional/places/plans/eastRoad'
import { backAt, kerbAt } from '../../client/src/three/regional/sturtonEdges'
import { bay, court, courtSet } from '../../client/src/three/regional/tramYardPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('Both roads keep a pavement beside the narrow fronts', () => {
  // The metres where a front stands less than 5 m from the mapped line, on the side of that front.
  for (const [way, side, from, to] of [
    [adam, -1, 1, 98],
    [adam, 1, 35, 97],
    [park, 1, 1, 83],
    [dover, -1, 6, 40],
    [dover, 1, 1, 43],
  ] as const)
    for (let s = from; s <= to; s++) {
      const edge = kerbs[way][side],
        [kerb, back] = [kerbAt(edge, s), backAt(edge, s)]
      assert.ok(back - kerb > 1.13, `${way} ${side} ${s} is ${(back - kerb).toFixed(2)} m wide`)
      // A bollard may stand in the pavement, with room to pass on one side.
      const free = [0, 0.35, 0.6].some((r) => streetClear(...on(way)(s, side * (kerb + r)).at, 0.33))
      assert.ok(free, `${way} ${side} ${s} is closed`)
    }
})

test('The bay under Garden Court is open, and telephones and hoops stop a walker', () => {
  for (let d = -1; d < courtSet + 3; d += 0.5)
    assert.ok(streetClear(...(court.map([(bay.l + bay.r) / 2, d]) as Vec2), 0.33))
  assert.ok(!streetClear(...(court.map([(bay.l + bay.r) / 2, courtSet + 5]) as Vec2), 0.33))
  for (const { at } of [...phones, ...hoops]) assert.ok(!streetClear(...at, 0.2))
})

test('The three places are finite and within their budget', (t) => {
  for (const [name, place] of Object.entries({ adamEve, eastRoad, gardens })) {
    const k = new Kit('district')
    let size = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as [number, number, number][]) assert.ok(p.every(Number.isFinite), name)
      size++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(
        args.slice(0, 6).every((v) => Number.isFinite(v)) && Math.min(args[3], args[4], args[5]) > 0,
        name
      )
      size += 12
      box.apply(k, args)
    }
    // Glazing bars and other shapes which all streets share.
    k.stamp = (shape) => {
      size += (shape.index ?? shape.attributes.position).count / 3
    }
    for (const _ of place.paint(k)) void _
    t.diagnostic(`${name}: ${size} triangles`)
    assert.ok(size > 2000 && size < 90000, name + ' has ' + size)
  }
})
