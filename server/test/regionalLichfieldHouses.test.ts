import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import oneA from '../../client/src/three/blocks/w172660660'
import one from '../../client/src/three/blocks/w172660700'
import thirtyA from '../../client/src/three/blocks/w172664117'
import thirty from '../../client/src/three/blocks/w172664119'
import twoA from '../../client/src/three/blocks/w172664121'
import thirtySix from '../../client/src/three/blocks/w172664150'
import fourA from '../../client/src/three/blocks/w172664199'
import { Kit } from '../../client/src/three/kit'
import { all, houses, ramp, toMap } from '../../client/src/three/regional/lichfieldHousesPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const heights: [BuildingDetail, low: number, high: number][] = [
  [thirtySix, 7.1, 7.7],
  [one, 6.9, 7.4],
  [thirtyA, 5.8, 6.4],
  [oneA, 7, 7.4],
  [thirty, 7.2, 7.7],
  [twoA, 4.3, 4.8],
  [fourA, 4.3, 4.8],
]

test('the single houses of Lichfield Road are sound, light and as high as the survey says', () => {
  for (const [model, low, high] of heights)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0,
        top = 0
      const { tri, box } = k
      k.tri = (...args) => {
        const [a, b, c, tint] = args
        for (const p of [a, b, c]) assert.ok(p.every(Number.isFinite), model.id)
        assert.doesNotMatch(tint, /NaN|undefined/)
        if (tint.startsWith('slate')) top = Math.max(top, a[1], b[1], c[1])
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(args.slice(0, 6).every((n) => Number.isFinite(n) && n !== undefined), model.id)
        assert.ok((args[3] as number) > 0 && (args[4] as number) > 0 && (args[5] as number) > 0, model.id)
        size += 12
        box.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(size < 25000, `${model.id} takes ${size} triangles`)
      assert.ok(top > low && top < high, `${model.id} is ${top.toFixed(2)} m high`)
    }
})

test('garden walls, bays and porches stop a walker, and the ways to the doors stay open', () => {
  const clear = (id: string, u: number, v: number) => {
    const house = all.find((h) => h.id === id)!
    return streetClear(...toMap(house, [u, v]), 0.33)
  }
  for (const house of all)
    for (const { kind, line } of house.edgings)
      for (let i = 1; i < line.length; i++) {
        const [[u, v], [s, t]] = [line[i - 1], line[i]]
        assert.ok(!clear(house.id, (u + s) / 2, (v + t) / 2), `${house.id} ${kind} ${i}`)
      }
  const [[u, v], [s, t]] = ramp
  assert.ok(!clear(houses.thirtySix.id, (u + s) / 2, (v + t) / 2))
  const ways: [string, number, number][] = [
    // Drive and porch of No 36, door of No 1, and of No 1a beside its wing.
    [houses.thirtySix.id, 1.8, -3.9],
    [houses.thirtySix.id, 1.8, -1.6],
    [houses.one.id, -1.4, 1.2],
    [houses.one.id, -1.4, 3.4],
    [houses.oneA.id, -1.4, -2],
    [houses.oneA.id, -1.4, 0.1],
    [houses.twoA.id, 6.6, -0.9],
    [houses.fourA.id, 3.7, -6],
    [houses.thirty.id, 4.9, -3.4],
    [houses.thirty.id, 4.9, -0.5],
    [houses.thirtyA.id, 1, -3],
    [houses.thirtyA.id, 8.2, -0.6],
    [houses.thirtyA.id, 8.2, 0.6],
  ]
  for (const [id, u, v] of ways) assert.ok(clear(id, u, v), `${id} is closed at ${u}, ${v}`)
})
