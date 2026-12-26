import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { trunks } from '../../client/src/three/regional/newnhamHousePlan'
import caiusGarden from '../../client/src/three/regional/places/caiusGarden'
import maltingLane from '../../client/src/three/regional/places/maltingLane'
import newnhamRoad from '../../client/src/three/regional/places/newnhamRoad'
import garden, { fence as gardenFence } from '../../client/src/three/regional/places/plans/caiusGarden'
import lane, {
  cornerFence,
  street as laneStreet,
} from '../../client/src/three/regional/places/plans/maltingLane'
import { fence as pitFence, hoops, rail, street as road } from '../../client/src/three/regional/places/plans/newnhamRoad' // prettier-ignore
import { length, streetClear } from '../../client/src/three/streetPlan'

const steps = (from: number, to: number, step = 0.5) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)
const along = (line: Vec2[]) =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i],
      d = length(a, b)
    return steps(0.2, d - 0.2).map(
      (s): Vec2 => [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
    )
  })
const closed = (points: Vec2[]) =>
  points.filter((p) => streetClear(...p)).map((p) => p.map((n) => n.toFixed(1)).join(','))
const blocked = (points: Vec2[]) => points.filter((p) => !streetClear(...p)).map((p) => p.map((n) => n.toFixed(1)).join(',')) // prettier-ignore

test('Malting Lane, Church Rate Walk and both pavements of Newnham Road stay open', () => {
  assert.deepEqual(blocked(steps(1, laneStreet.long - 1).map((s) => laneStreet.at(s, 0))), [], 'lane')
  const walk = region.roads.find((r) => r.id === 'w989055314')!
  assert.deepEqual(blocked(along(walk.points)), [], 'walk')
  // The houses south of the garden wall leave a pavement of only 0.7 m on the west side.
  for (const [right, to] of [[-4.95, 200], [4.4, 168]]) // prettier-ignore
    assert.deepEqual(blocked(steps(20, to).map((s) => road.at(s, right))), [], 'pavement ' + right)
})
test('The fences, the rail and the cycle hoops stop a walker', () => {
  for (const line of [cornerFence, gardenFence, rail, pitFence]) assert.deepEqual(closed(along(line)), [])
  assert.deepEqual(closed(hoops.map((h) => h.at)), [])
})
test('New trees stand clear of the roads, the houses and each other', () => {
  const trees = [...garden.trees, ...lane.trees].map((t) => [t[0], t[1]] as Vec2)
  const old = Object.values(trunks).map((t) => t.at)
  for (const [i, p] of trees.entries()) {
    for (const q of [...trees.slice(i + 1), ...old]) assert.ok(length(p, q) > 2.4, `${p} and ${q}`)
    for (const r of region.roads)
      for (const [j, b] of r.points.slice(1).entries()) {
        const a = r.points[j],
          d = length(a, b)
        if (length(a, p) > d + 9) continue
        const t = Math.max(
          0,
          Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / d ** 2)
        )
        const off = Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1]))
        assert.ok(off > (r.tags.highway === 'footway' ? 1.6 : 2.4), `${p} on ${r.id}: ${off.toFixed(1)}`)
      }
  }
})
test('The three places have finite geometry inside a budget', () => {
  for (const [name, place, most] of [
    ['caiusGarden', caiusGarden, 60_000],
    ['maltingLane', maltingLane, 60_000],
    ['newnhamRoad', newnhamRoad, 60_000],
  ] as const) {
    const k = new Kit()
    let triangles = 0
    const finite = (n: unknown[]) => assert.ok(n.every(Number.isFinite), name + n.join(' '))
    const { tri, box, cyl } = k
    k.tri = (...a) => {
      triangles++
      finite([...a[0], ...a[1], ...a[2]])
      tri.apply(k, a)
    }
    k.box = (...a) => {
      triangles += 12
      finite(a.slice(0, 6))
      box.apply(k, a)
    }
    k.cyl = (...a) => {
      triangles += 4 * (a[7] ?? 12)
      finite(a.slice(0, 6))
      cyl.apply(k, a)
    }
    for (const _ of place.paint(k)) continue
    assert.ok(triangles > 500 && triangles < most, `${name}: ${triangles}`)
  }
})
