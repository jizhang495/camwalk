import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { endVilla } from '../../client/src/three/regional/matthewsVillaEnds'
import { gabledVilla } from '../../client/src/three/regional/matthewsVillaGables'
import { lawnVilla } from '../../client/src/three/regional/matthewsVillaLawn'
import {
  bays,
  gabled,
  onMap,
  onPlan,
  splay,
  street,
  villas,
  wide,
} from '../../client/src/three/regional/matthewsVillaPlan'
import { streetVilla } from '../../client/src/three/regional/matthewsVillaStreet'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

type P = [number, number, number]
const view: BuildingDetail['view'] = [0, 0, 1, 1, 1]
/** Model, lowest and highest ridge that the height survey allows. */
const models: [BuildingDetail, number, number][] = [
  [lawnVilla('w884149355', '', view), 13.2, 13.7],
  [lawnVilla('w884149338', '', view), 13, 13.7],
  [streetVilla('w884149375', '', view, 4), 13.2, 13.7],
  [streetVilla('w884149417', '', view, 2), 8, 8.5],
  [gabledVilla('w884149395', '', view), 10.4, 10.9],
  [endVilla('w884149431', '', view), 9.2, 9.7],
  [endVilla('w884149396', '', view), 9.2, 9.7],
  [endVilla('w884149381', '', view), 9.2, 9.7],
]
const by = new Map(region.buildings.map((b) => [b.id, b]))

/** Loose triangles of a model on the map, and a count of everything it draws. */
function faces(model: BuildingDetail) {
  const k = new Kit('building')
  const list: { points: P[]; finish: string }[] = []
  let count = 0,
    base = { x: 0, y: 0, z: 0, yaw: 0 }
  const { at } = Kit.prototype
  k.at = function (x, y, z, yaw, paint) {
    const before = base
    const [c, s] = [Math.cos(before.yaw), Math.sin(before.yaw)]
    base = { x: before.x + x * c + z * s, y: before.y + y, z: before.z - x * s + z * c, yaw: before.yaw + yaw }
    at.call(this, x, y, z, yaw, paint)
    base = before
  }
  k.tri = (a, b, c, finish) => {
    count++
    const [cos, sin] = [Math.cos(base.yaw), Math.sin(base.yaw)]
    list.push({
      finish,
      points: [a, b, c].map(([x, y, z]): P => {
        assert.ok(Number.isFinite(x + y + z))
        return [base.x + x * cos + z * sin, base.y + y, base.z - x * sin + z * cos]
      }),
    })
  }
  k.box = (_x, _y, _z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, `${model.id} has an empty box ${w} ${h} ${d}`)
    count += 12
  }
  k.cyl = (_x, _y, _z, _a, _b, _h, _t, sides = 12) => void (count += sides * 4)
  k.rod = (_x, _y, _z, _a, _b, _c, _r, _t, sides = 8) => void (count += sides * 4)
  k.ball = () => void (count += 80)
  k.sign = () => void (count += 2)
  assert.ok(model.mass!(k, by.get(model.id)!))
  return { list, count }
}

test('The middle blocks and end houses are closed on top at the surveyed height', () => {
  for (const [model, low, high] of models) {
    const villa = villas[model.id],
      { list, count } = faces(model)
    assert.ok(count < 25_000, `${model.id} draws ${count} triangles`)
    // Slates which face the sky, in plan points.
    const roof = list
      .filter(({ finish }) => finish.startsWith('slate:'))
      .flatMap(({ points }) => {
        const [a, b, c] = points.map(([x, y, z]) => {
          const [u, v] = onPlan(villa, [x, z])
          return { u, v, y }
        })
        const turn = (b.u - a.u) * (c.v - a.v) - (b.v - a.v) * (c.u - a.u)
        return Math.abs(turn) > 1e-4 ? [{ a, b, c, turn }] : []
      })
    for (const { turn } of roof) assert.ok(turn > 0, `${model.id} has a slope which faces down`)
    const heightAt = (u: number, v: number) =>
      Math.max(
        ...roof.map(({ a, b, c, turn }) => {
          const r = ((b.u - u) * (c.v - v) - (b.v - v) * (c.u - u)) / turn,
            s = ((c.u - u) * (a.v - v) - (c.v - v) * (a.u - u)) / turn,
            t = 1 - r - s
          return Math.min(r, s, t) < -1e-6 ? -1 : r * a.y + s * b.y + t * c.y
        })
      )
    let top = 0
    const eaves = model.eaves!
    const covered = (u: number, v: number) => {
      const h = heightAt(u, v)
      assert.ok(
        h > eaves - 0.01 && h < high,
        `${model.id} is open at ${u.toFixed(1)}, ${v.toFixed(1)}: ${h.toFixed(2)}`
      )
      top = Math.max(top, h)
    }
    // The gables of 113 to 127 end in a coping, and the wall between them stands back.
    const start =
      model.id === 'w884149395' ? 0.5 : model.id === 'w884149355' || model.id === 'w884149338' ? 0.4 : 0.05
    for (let u = 0.05; u < wide(villa); u += 0.45)
      for (let v = start; v < villa.d - 0.05; v += 0.45) covered(u, v)
    // Bays run up to the eaves except on the lawn, where they have small roofs of their own.
    if (start === 0.05) for (const bay of bays(villa)) for (const [u, v] of splay(bay, -0.05)) covered(u, v)
    assert.ok(top > low, `${model.id} is only ${top.toFixed(2)} m high`)
  }
})

test('A walker reaches the entrance of each block between its railings', () => {
  for (const [{ id }] of models) {
    const villa = villas[id],
      w = wide(villa)
    // Middle of the block, or the porch at the free end of a house.
    const u = w > 7 ? w / 2 : villa.turned ? 1.05 : w - 1.05
    const at = (x: number, v: number) => onMap(villa, [x, v])
    for (let v = 0.45; v < 2.6; v += 0.2) assert.ok(streetClear(...at(u, -v)), `${id} door at ${v.toFixed(2)}`)
    assert.ok(!crossesWall(at(u, -2.6), at(u, -0.4)), id)
    // Bays stand outside the outlines on the map.
    for (const bay of bays(villa)) assert.ok(!streetClear(...at(bay.at, 0.2 - bay.out)), id)
    // So do the projections in the middle of the court side, up to both corners.
    const rear = street.rear.out[id]
      ? { half: street.rear.half, out: street.rear.out[id] }
      : id === 'w884149395'
        ? gabled.rear
        : undefined
    if (rear)
      for (const x of [w / 2 - rear.half + 0.1, w / 2, w / 2 + rear.half - 0.1])
        assert.ok(!streetClear(...at(x, villa.d + rear.out - 0.1), 0.05), `${id} behind at ${x.toFixed(1)}`)
    // Railings close the yards of the wide blocks.
    if (w > 15) assert.ok(crossesWall(at(w / 2 + 2.6, -2.6), at(w / 2 + 2.6, -0.4)), id)
  }
})
