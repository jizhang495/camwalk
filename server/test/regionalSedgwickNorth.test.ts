import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { build } from '../../client/src/three/kit'
import { frontBays, homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import place from '../../client/src/three/regional/places/sedgwickNorth'
import plan, {
  bays,
  bins,
  cars,
  east,
  hump,
  kerbAt,
  kerbGap,
  lamps,
  on,
  poles,
  sign,
  west,
} from '../../client/src/three/regional/places/plans/sedgwickNorth'
import study from '../../client/src/three/regional/streets/w132619141'

const zero = on(0, 0),
  ahead = on(1, 0)
/** Distance along Sedgwick Street and to the right of its mapped line. */
function along([x, z]: Vec2): Vec2 {
  const [u, v] = [x - zero[0], z - zero[1]],
    [dx, dz] = [ahead[0] - zero[0], ahead[1] - zero[1]]
  return [u * dx + v * dz, v * dx - u * dz]
}
const edge = (r: number) => (r > 0 ? west : east)
const homes = study.homes
  .filter((row) => row.type !== 'garage')
  .flatMap((row) => row.homes.map(([id]) => homePlans.get(id)![0]))
/** Those beside the painted way. 92 and 94 stand south of its end. */
const beside = homes.filter((p) => along(toWorld(p.frame, [p.wide / 2, 0]))[0] < 111)

test('Fronts, bays and garden walls leave a pavement on both sides', () => {
  assert.equal(homes.length, 46)
  for (const p of beside) {
    const reach: [string, Vec2][] = [
      ['front', [0.1, 0]],
      ['front', [p.wide - 0.1, 0]],
      ...frontBays(p).map((b): [string, Vec2] => ['bay', [b.centre, -b.out]]),
      ...(p.garden?.items ?? []).flatMap((i): [string, Vec2][] => [
        [i.kind, i.a],
        [i.kind, i.b],
      ]),
    ]
    for (const [name, at] of reach) {
      const [s, r] = along(toWorld(p.frame, at))
      if (s < 0 || s > 107) continue
      const width = Math.abs(r) - kerbAt(edge(r), s)
      assert.ok(width > 1.2, `${p.id} ${name} leaves ${width.toFixed(2)} m of pavement at ${s.toFixed(1)} m`)
    }
  }
})

test('Parked cars keep to the marks, off the pavement and the hump, and leave a lane', () => {
  for (const { s, side, scale } of cars) {
    const half = 2.2 * scale,
      inner = kerbAt(side > 0 ? west : east, s) - kerbGap - 1.81,
      name = `a car at ${s} m`
    assert.ok(
      bays.some(([t, from, to]) => t === side && s - half > from && s + half < to),
      name + ' stands outside the bays'
    )
    assert.ok(s + half < hump.s[0] || s - half > hump.s[1], name + ' stands on the hump')
    for (const d of [-half, half])
      assert.ok(kerbAt(side > 0 ? west : east, s + d) - inner - 1.81 > 0.02, name + ' touches the kerb')
    for (const other of cars) {
      const apart = Math.abs(other.s - s) - half - 2.2 * other.scale
      if (other.s === s) continue
      if (other.side === side) assert.ok(apart > 0.4, name + ' touches the next one')
      else if (apart < 0) {
        const facing = kerbAt(other.side > 0 ? west : east, other.s) - kerbGap - 1.81
        assert.ok(inner + facing > 2.3, `${name} leaves a lane of ${(inner + facing).toFixed(2)} m`)
      }
    }
  }
})

test('Posts and bins stand at the back of the pavement and off every door', () => {
  const doors = beside.map((p) => along(toWorld(p.frame, [p.door, 0])))
  for (const [s, r] of [...lamps, ...poles, sign, ...bins.map(([s, r]): Vec2 => [s, r])]) {
    const width = Math.abs(r) - kerbAt(edge(r), s)
    assert.ok(width > 1, `${width.toFixed(2)} m are left beside a post at ${s} m`)
    for (const [t, q] of doors) if (q * r > 0) assert.ok(Math.abs(t - s) > 0.75, `a post at ${s} m bars a door`)
  }
})

test('The bounds fit what is drawn in the street', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  let faces = 0
  const { min, max } = new T.Box3().setFromObject(
    build((k) => {
      const { tri } = k
      k.tri = (...args) => (faces++, tri.apply(k, args))
      for (const _ of place.paint!(k) ?? []) continue
    })
  )
  const b = plan.bounds
  const gaps = [min.x - b[0], min.z - b[1], b[2] - max.x, b[3] - max.z]
  assert.ok(
    gaps.every((gap) => gap >= 0 && gap < 6),
    [min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join()
  )
  assert.ok(faces > 500 && faces < 40000, faces + ' faces')
})
