import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { pedestrian } from '../../client/src/three/motor'
import {
  arms,
  crippsSolids,
  crippsWalks,
  ends,
  paved,
  seatOut,
  spot,
  type Arm,
} from '../../client/src/three/regional/crippsPlan'
import { lodgeAt } from '../../client/src/three/regional/crippsLodgePlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The Cripps Building at St John's stands on piers. People walk below it from
// the forecourt and the Scholars' Garden to the Cam, and in from both lawns.
const sites = ['w158932407', 'w158932420', 'w158913936']
let world: R.World, body: R.RigidBody, capsule: R.Collider, motor: ReturnType<typeof pedestrian>
before(async () => {
  await R.init()
  const { halfHeight, radius } = await import('../../client/src/three/motor')
  world = new R.World({ x: 0, y: -20, z: 0 })
  cityCollision().attach(world, R)
  body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  motor = pedestrian(world)
  world.step()
})
after(() => {
  motor?.dispose()
  world?.free()
})

const outline = (id: string) => region.buildings.find((b) => b.id === id)!.points
const toWall = ([x, z]: Vec2, id: string) => {
  const ring = outline(id)
  return Math.sqrt(Math.min(...ring.map((q, i) => nearest(x, z, q, ring[(i + 1) % ring.length]))))
}

test('The bays fit the mapped outline and do not overlap', () => {
  for (const [name, arm] of Object.entries(arms) as [string, Arm][])
    for (const side of ['fronts', 'backs'] as const) {
      const bays = arm[side]
      for (const [i, bay] of bays.entries()) {
        assert.ok(bay.to > bay.from, `${name} ${side} ${i}`)
        // The projecting windows stand in front of the piers beside them.
        const slack = i && [bay.kind, bays[i - 1].kind].includes('box') ? 0.7 : 0.06
        if (i) assert.ok(bay.from > bays[i - 1].to - slack, `${name} ${side} ${i} overlaps`)
        if (bay.kind !== 'box') continue
        const out = side === 'fronts' ? arm.front + seatOut : arm.back - seatOut
        const place = spot(arm, (bay.from + bay.to) / 2, out)
        const off = Math.min(...sites.map((id) => toWall(place, id)))
        assert.ok(off < 0.75, `${name} ${side} box at ${bay.from} is ${off.toFixed(2)} m off`)
      }
    }
  for (const { site, bays } of ends) {
    assert.ok(sites.includes(site))
    assert.ok(bays.length)
  }
})

// The corner piers do stand before the ends of some windows, as on the plan.
test('No storey of a neighbouring arm stands in front of a window', () => {
  const hidden: string[] = []
  const boxes = Object.entries(arms) as [string, Arm][]
  // Local position in an arm of a point on the map.
  const local = ({ origin: [x, z], dir: [c, s] }: Arm, [p, q]: Vec2): Vec2 => [
    (p - x) * c + (q - z) * s,
    (q - z) * c - (p - x) * s,
  ]
  for (const [name, arm] of boxes)
    for (const side of ['fronts', 'backs'] as const)
      for (const { kind, from, to, back = 0 } of arm[side]) {
        if (kind === 'pier' || kind === 'wall') continue
        // Just before the glass or the lead, which lie behind the face of the piers.
        const deep =
          kind === 'box' ? -0.8 : kind === 'slot' ? back - 0.05 : kind === 'light' ? back + 0.54 : back + 0.1
        for (const t of [0.2, 0.5, 0.8]) {
          const v = side === 'fronts' ? arm.front - deep : arm.back + deep
          const p = spot(arm, from + t * (to - from), v)
          for (const [other, o] of boxes)
            for (const [a, b, c, d] of o.body) {
              const [u, w] = local(o, p)
              if (u > a && u < b && w > c && w < d)
                hidden.push(
                  `${name} ${side} ${kind} ${from} at ${t} by ${other} ${[a, b, c, d]} ${u.toFixed(2)},${w.toFixed(2)}`
                )
            }
        }
      }
  assert.deepEqual(hidden, [])
})

test('The paving lies above the ground and near it', () => {
  for (const { floor } of paved)
    for (const [x, y, z] of floor.corners) {
      const up = y - terrainHeight(x, z)
      assert.ok(up > 0.015 && up < 1.35, `${floor.way} ${x.toFixed(1)},${z.toFixed(1)} ${up.toFixed(2)}`)
    }
})

test('No way through the cloister crosses a gap in the paving', () => {
  const gaps: string[] = []
  for (const way of Object.values(crippsWalks).flat())
    for (const [i, b] of way.slice(1).entries()) {
      const a = way[i],
        n = Math.ceil(distance(a, b) / 0.06)
      const height = (k: number) => walkHeight(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n)
      for (let k = 5; k <= n - 5; k++)
        if (Math.min(height(k - 5), height(k + 5)) - height(k) > 0.1)
          gaps.push([a, b].map((p) => p.map((v) => v.toFixed(1))).join(' to '))
    }
  assert.deepEqual([...new Set(gaps)], [])
})

test('People can walk every way through the cloister and the lodge', () => {
  const fails: string[] = []
  // The long ways are walked in both directions.
  for (const [id, lines] of Object.entries(crippsWalks))
    for (const [n, way] of lines.entries())
      for (const line of n ? [way] : [way, way.slice().reverse()]) {
        const [x, z] = line[0]
        const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
        motor.place(body, p)
        world.step()
        for (const [i, to] of line.entries()) {
          if (!i) continue
          const steps = Math.ceil((distance([p.x, p.z], to) / 3) * 60)
          for (let s = steps; s > 0; s--) {
            motor.move(body, capsule, p, ((to[0] - p.x) / s) * 60, ((to[1] - p.z) / s) * 60, false)
            world.step()
          }
          if (distance([p.x, p.z], to) > 0.15) {
            fails.push(`${id} way ${n} leg ${i} stops at ${p.x.toFixed(1)},${p.z.toFixed(1)}`)
            break
          }
        }
      }
  assert.deepEqual(fails, [])
})

test('Routes lead through the cloister, and the walls beside it stay solid', () => {
  const walks = Object.values(crippsWalks).flat()
  for (const line of walks) for (const p of line) assert.ok(streetClear(...p, 0.33), `closed at ${p}`)
  const forecourt = lodgeAt(5.1, 11),
    lawn = spot(arms.long, 27, 3.5)
  const length = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)
  // The cloister of the Fisher Building leads on into this one.
  const fisher = spot(arms.long, -1.9, 12)
  for (const [from, to] of [
    [forecourt, lawn],
    [lawn, forecourt],
    [fisher, spot(arms.long, 20, -2)],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length > 1 && length(route) < 1.6 * distance(from, to), `${length(route)}`)
  }
  for (const [name, u, v] of [
    ['long', 20, -5],
    ['garden', 20, -7],
    ['middle', 10, -3],
  ] as const)
    assert.ok(!streetClear(...spot(arms[name], u, v), 0.33), name)
  for (const { centre } of crippsSolids) assert.ok(!streetClear(centre[0], centre[1], 0.33), 'an open wall')
})
