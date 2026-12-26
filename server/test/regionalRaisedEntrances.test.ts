import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { homePlans, homeSolids, toWorld } from '../../client/src/three/regional/homePlan'
import { stepsOf } from '../../client/src/three/regional/homeTerracePlan'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { schoolWing } from '../../client/src/three/regional/unionSchoolFront'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

function clearWalk(line: Vec2[], radius: number, id: string) {
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, v] = line[i]
    const n = Math.max(1, Math.ceil(distance(line[i - 1], line[i]) / 0.04))
    for (let j = 0; j <= n; j++)
      assert.ok(streetClear(x + ((u - x) * j) / n, z + ((v - z) * j) / n, radius), id)
  }
}

test('Both Tenison flights and the raised Panton doors have a way to the first tread and back', () => {
  for (const [id, index] of [
    ['w899457229', 0],
    ['w899457228', 0],
    ['w172029677', 0],
    ['w172029677', 1],
    ['w172026890', 4],
    ['w172026942', 1],
  ] as const) {
    const p = homePlans.get(id)![index]
    const steps = stepsOf(p.options)
    const guard = homeSolids(p).find((f) => f.id.endsWith('-steps'))
    assert.ok(steps.count && guard, p.id)
    const at = (out: number) => toWorld(p.frame, [p.door, -out])
    assert.ok(occupies(...at(steps.out - 0.1), guard), p.id)
    assert.ok(!streetClear(...at(steps.out - 0.1), 0), p.id)

    // A short path can reverse into the solid steps even if the grid
    // still finds a usable point on the neighbouring pavement.
    const guide = p.garden!.path!
    assert.ok(guide[0][1] < guide.at(-1)![1], p.id)
    clearWalk(
      guide.map((q) => toWorld(p.frame, q)),
      0.4,
      p.id
    )
    const foot = at(steps.out + 0.6)
    const [a, b] = p.way.points
    const [x, z] = a,
      dx = b[0] - x,
      dz = b[1] - z
    const t = Math.max(0, Math.min(1, ((foot[0] - x) * dx + (foot[1] - z) * dz) / (dx * dx + dz * dz)))
    const road: Vec2 = [x + t * dx, z + t * dz]
    for (const [start, end] of [
      [road, foot],
      [foot, road],
    ]) {
      const route = walkingRoute(start, end)
      assert.ok(route.length && distance(route.at(-1)!, end) < 0.85, p.id)
      clearWalk(route, 0.33, p.id)
    }
  }
})

test('Union Road keeps a clear approach in front of the taller school wing and a solid building behind it', () => {
  const site = region.buildings.find((b) => b.id === schoolWing)!
  // On the old corridor line, then inside the taller range behind it.
  assert.ok(streetClear(539.55, 746.55, 0.4))
  assert.ok(occupies(542.4, 754.7, site))
  assert.ok(!streetClear(542.4, 754.7, 0.4))
})

test('Both footways pass the projecting steps on Panton Street and the school on Union Road', () => {
  for (const [id, count] of [
    ['w4040782', 1],
    ['w4040778', 3],
  ] as const) {
    const way = region.roads.find((f) => f.id === id)!
    for (let i = 0; i < count; i++) {
      const { d, point, half } = roadSection(way, i)
      const samples = Math.ceil(d / 0.2)
      for (const side of [-1, 1])
        for (let j = 0; j <= samples; j++) {
          const [x, , z] = point(j / samples, side * (half + footWidth(way) / 2), 0)
          assert.ok(streetClear(x, z, 0.45), `${id} at ${x.toFixed(2)}, ${z.toFixed(2)}`)
        }
    }
  }
})
