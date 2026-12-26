import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import houseModel from '../../client/src/three/blocks/w100421529'
import schoolModel from '../../client/src/three/blocks/w172410439'
import { Kit } from '../../client/src/three/kit'
import {
  bay,
  frontAt,
  garden,
  house,
  houseRing,
  wallFrame,
} from '../../client/src/three/regional/parkParadeOnePlan'
import { schoolRoof } from '../../client/src/three/regional/parkSchool'
import {
  barrierLine,
  eastWalls,
  playGate,
  playWalls,
  schoolSolids,
  yardGate,
  yardWalls,
} from '../../client/src/three/regional/parkSchoolPlan'
import { collisionRing, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const mid = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

test('The school and 1 Park Parade are sound and stay within their budgets', () => {
  for (const [model, limit, low, high] of [
    [schoolModel, 45_000, 5.9, 6.2],
    [houseModel, 25_000, 9.4, 9.8],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let size = 0,
        top = 0
      const words: string[] = []
      const { tri, box, cyl } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][]) {
          if (!p.every(Number.isFinite)) assert.fail(model.id + ' ' + args[3])
          top = Math.max(top, p[1])
        }
        if (!(args[4] ?? []).flat().every(Number.isFinite)) assert.fail(model.id + ' uv ' + args[3])
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        if (!(Math.min(args[3], args[4], args[5]) > 0)) assert.fail(model.id + ' ' + args.join(' '))
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      k.sign = (_x, _y, _z, _w, _h, text) => void words.push(text)
      assert.equal(model.mass!(k, site(model.id)), true)
      if (process.env.SIZES) console.log(model.id, scope, size, top)
      assert.ok(size > 4000 && size < limit, model.id + ' has ' + size)
      assert.ok(top > low && top < high, model.id + ' is ' + top)
      // The only words are those on the photographs of 25 August 2018.
      assert.deepEqual(
        words.sort(),
        model === schoolModel
          ? ['LOWER PARK', 'NEW PARK STREET', 'PARK STREET', 'PRIMARY SCHOOL', 'STREET']
          : []
      )
    }
})

test('The ridges of the school meet over the inner corner, and no slope falls below its wall', () => {
  const r = schoolRoof(site(schoolModel.id).points)
  for (const s of [r.north, r.south, r.left, r.rear, r.steep, r.street, r.yard, r.front, r.back])
    assert.ok(s.pitch > 0.4 && s.pitch < 0.9, String(s.pitch))
  assert.ok(Math.abs(r.north.pitch - r.south.pitch) < 1e-9)
})

test('Yard walls, gates and the barrier stop a walker, and the pavements beside them stay open', () => {
  for (const line of [
    ...yardWalls,
    ...playWalls,
    ...eastWalls.map((l) => l.slice(0, 2)),
    yardGate,
    playGate,
    barrierLine,
  ])
    assert.ok(!streetClear(...mid(line), 0.33), String(mid(line)))
  assert.equal(new Set(schoolSolids.map((s) => s.id)).size, schoolSolids.length)
  // Between the barrier and the gate, along the wall, and past both corners.
  const way = wallFrame(yardWalls[0][0], yardWalls[1][1])
  for (let u = 0; u < 13.4; u += 0.25) assert.ok(streetClear(...way(u, 0.56), 0.33), 'pavement at ' + u)
})

test('1 Park Parade is solid where it is drawn, and its path leads to the door', () => {
  assert.equal(collisionRing(site(houseModel.id)), houseRing)
  for (let v = 0.4; v < 2; v += 0.1)
    assert.ok(streetClear(...frontAt(garden.door, v), 0.33), 'path at ' + v.toFixed(1))
  const wall = wallFrame(house.street, house.side),
    front = wallFrame(house.end, house.street)
  for (const p of [frontAt(bay.x, bay.out + 0.1), frontAt(2, 1.2), wall(3, 0.1), wall(8, 0.1), front(2, 0.1)])
    assert.ok(!streetClear(...p, 0.33), String(p))
  for (let u = 0.5; u < 9; u += 0.5) assert.ok(streetClear(...wall(u, 0.6), 0.33), 'pavement at ' + u)
})
