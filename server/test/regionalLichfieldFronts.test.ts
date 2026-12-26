import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import cowper from '../../client/src/three/regional/places/cowperFronts'
import gate from '../../client/src/three/regional/places/lichfieldGate'
import bend from '../../client/src/three/regional/places/lichfieldBend'
import west from '../../client/src/three/regional/places/lichfieldWest'
import cowperPlan, * as cowperData from '../../client/src/three/regional/places/plans/cowperFronts'
import bendPlan, * as bendData from '../../client/src/three/regional/places/plans/lichfieldBend'
import gatePlan, * as gateData from '../../client/src/three/regional/places/plans/lichfieldGate'
import westPlan, * as westData from '../../client/src/three/regional/places/plans/lichfieldWest'
import { studies } from '../../client/src/three/regional/streetStudies'
import { streetClear } from '../../client/src/three/streetPlan'

const fronts = [
  { name: 'lichfieldWest', place: west, plan: westPlan, yard: westData.yard },
  { name: 'lichfieldBend', place: bend, plan: bendPlan, yard: bendData.yard },
  { name: 'lichfieldGate', place: gate, plan: gatePlan, yard: gateData.yard },
  { name: 'cowperFronts', place: cowper, plan: cowperPlan, yard: cowperData.yard },
]

test('The front gardens of Lichfield Road and Cowper Road are sound, light and inside their bounds', () => {
  for (const { name, place, plan } of fronts) {
    const k = new Kit('district')
    const { tri, box } = k
    let faces = 0
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as number[][]) assert.ok(p.every(Number.isFinite), name)
      assert.doesNotMatch(args[3], /NaN|undefined/)
      faces++
      tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(
        (args.slice(0, 6) as number[]).every(Number.isFinite) && Math.min(args[3], args[4], args[5]) > 0,
        name
      )
      faces += 12
      box.apply(k, args)
    }
    for (const _ of place.paint(k)) continue
    assert.ok(faces > 1000 && faces < 90000, name + ' has ' + faces)
    const [left, back, right, forward] = plan.bounds
    for (const [, line] of plan.walls)
      for (const [x, z] of line) assert.ok(x > left && x < right && z > back && z < forward, name)
    for (const [part, outline] of plan.solids)
      for (const [x, z] of outline)
        assert.ok(x > left && x < right && z > back && z < forward, name + ' ' + part)
  }
})

test('Cars, bins and shrubs are solid', () => {
  for (const { name, yard } of fronts) {
    for (const { at } of yard.cars ?? []) assert.ok(!streetClear(...at, 0.2), name + ' car ' + at)
    for (const [x, z] of [...(yard.bins ?? []), ...(yard.shrubs ?? [])])
      assert.ok(!streetClear(x, z, 0.2), name + ' ' + x)
  }
})

test('The paths to 117, 119 and 121 Lichfield Road are open', () => {
  const pavement: Vec2 = [2270.9, 1603.6]
  for (const id of ['w172660669', 'w430531386', 'w430531402']) {
    const { frame, door } = homePlans.get(id)![0]
    assert.ok(reach(pavement, toWorld(frame, [door, -0.75]), 22), id)
  }
})

/** Whether somebody can walk from the pavement to a point, on a grid of 0.2 m. */
function reach(start: Vec2, end: Vec2, far: number) {
  const step = 0.2,
    seen = new Set(['0 0']),
    queue: Vec2[] = [[0, 0]]
  for (const [i, j] of queue) {
    const [x, z] = [start[0] + i * step, start[1] + j * step]
    if (Math.hypot(x - end[0], z - end[1]) < 0.3) return true
    for (const [p, q] of [
      [i + 1, j],
      [i - 1, j],
      [i, j + 1],
      [i, j - 1],
    ]) {
      const [u, v] = [start[0] + p * step, start[1] + q * step]
      if (seen.has(p + ' ' + q) || Math.hypot(u - end[0], v - end[1]) > far || !streetClear(u, v, 0.33))
        continue
      seen.add(p + ' ' + q)
      queue.push([p, q])
    }
  }
  return false
}

test('Every front door behind the cars and hedges can be reached from the pavement', () => {
  const shut: string[] = []
  for (const way of ['w3374384', 'w3995583', 'w23911351', 'w4235904'])
    for (const row of studies.get(way)!.homes ?? [])
      for (const [id] of row.homes)
        for (const [i, { frame, door, garden }] of (homePlans.get(id) ?? []).entries()) {
          if (door === undefined || !garden?.path || garden.path[0][1] > -3) continue
          const start = toWorld(frame, [garden.path[0][0], garden.path[0][1] - 1]),
            // In front of the porch where that is glazed.
            end = [-0.75, -1.2, -1.7, -2.2]
              .map((v) => toWorld(frame, [garden.path!.at(-1)![0], v]))
              .find((p) => streetClear(...p, 0.33))
          if (!end || !reach(start, end, Math.hypot(start[0] - end[0], start[1] - end[1]) + 4))
            shut.push(id + ' ' + i)
        }
  assert.deepEqual(shut, [])
})
