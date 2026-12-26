import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import {
  balconies,
  fenceAt,
  flatsAt,
  garage,
  hallAt,
  hut,
  link,
  vicarageAt,
  yardGate,
} from '../../client/src/three/regional/newStreetWorksPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import mackay from '../../client/src/three/blocks/w134638374'
import warehouse from '../../client/src/three/blocks/w134636570'
import lacon from '../../client/src/three/blocks/w134636568'
import flats from '../../client/src/three/blocks/w103374902'
import falcon from '../../client/src/three/blocks/w103374899'
import hutModel from '../../client/src/three/blocks/w134641511'
import hall from '../../client/src/three/blocks/w134638372'
import vicarage from '../../client/src/three/blocks/w52116758'

const open = ([x, z]: Vec2) => streetClear(x, z, 0.33)

test('The parts of the works, the hall and the vicarage outside the map outlines stop a walker', () => {
  const solid: [string, Vec2][] = [
    ['fence', fenceAt(4)],
    ['mesh', fenceAt(24)],
    ['hut', fenceAt(hut.u, hut.v)],
    ['balcony post', flatsAt(balconies.posts[2], -balconies.out)],
    ['patio wall', flatsAt(4, -balconies.wall)],
    ['joint with the church', hallAt((link.to + link.end) / 2, 12.9)],
    ['garage', vicarageAt(garage.u[0] + 1, 5)],
  ]
  for (const [name, at] of solid) assert.ok(!open(at), name)
})

test('The mapped drive, the hall door and the ground before the vicarage stay open', () => {
  for (const v of [-1, 0, 2, 5]) assert.ok(open(fenceAt((yardGate.from + yardGate.to) / 2, v)), 'gate ' + v)
  assert.ok(open(hallAt(9.2, 0.6)), 'hall door')
  for (const u of [2, 5.2, 10]) assert.ok(open(vicarageAt(u, 0.4)), 'vicarage front ' + u)
  assert.ok(open(vicarageAt(-2, 1.8)), 'garage door')
})

test('The models have finite geometry within their limits', () => {
  for (const model of [mackay, warehouse, lacon, flats, falcon, hutModel, hall, vicarage]) {
    const site = region.buildings.find((b) => b.id === model.id)!
    const k = new Kit()
    let count = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3)) assert.ok((p as number[]).every(Number.isFinite), model.id)
      count++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(args.slice(0, 6).every((v) => Number.isFinite(v as number)), model.id)
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id + ' ' + args.slice(0, 6).join(' '))
      count += 12
      box.apply(k, args)
    }
    assert.equal(model.mass!(k, site), true)
    assert.ok(count < (model === mackay ? 60_000 : 25_000), model.id + ' ' + count)
    console.log(model.id, count)
  }
})
