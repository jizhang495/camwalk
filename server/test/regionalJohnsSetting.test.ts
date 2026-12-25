import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import * as T from 'three'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { disposeGroup, Kit, terrain } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import type { Place } from '../../client/src/three/regional/placePainters'
import { places } from '../../client/src/three/regional/places'
import kitchenBridge from '../../client/src/three/regional/places/kitchenBridge'
import {
  bridgeLength,
  gateway,
  onBridge,
  parapetLine,
} from '../../client/src/three/regional/places/plans/kitchenBridge'
import riverCourt from '../../client/src/three/regional/places/riverCourt'
import { regionalDeckHeight } from '../../client/src/three/regional/bridgeDecks'
import { garden, tables } from '../../client/src/three/regional/riverCourtPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The grounds of St John's College by the river: the Kitchen Bridge with its
// gateway, the garden of River Court and the trees of the Backs.
let world: R.World, body: R.RigidBody, capsule: R.Collider, motor: ReturnType<typeof pedestrian>
before(async () => {
  await R.init()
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
function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [u, v] of line.slice(1)) {
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 1.5) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      assert.ok(Math.abs(p.y - walkHeight(p.x, p.z)) < 0.2, `${about} leaves the ground at ${p.x},${p.z}`)
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.15, `${about} stops at ${p.x},${p.z}`)
  }
}
const way = (id: string) => region.roads.find((f) => f.id === id)!

test('People walk from the lane through the gateway, over the Kitchen Bridge and on to the Backs', () => {
  const line = [...way('w1564060140').points, ...way('w23502260').points.slice(0, 1), onBridge(26, 0)]
  stroll(line, 'the way out')
  stroll(line.slice().reverse(), 'the way back')
  for (const side of [-1, 1]) assert.ok(!streetClear(...onBridge(gateway.s, side * parapetLine)))
})

test('The bridge has stone parapets above its deck and open arches over the river', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const k = new Kit(),
    f = way('w26201064')
  terrain(k, () => kitchenBridge.ribbon(k, f, 0))
  const group = k.finish()
  t.after(() => disposeGroup(group))
  group.updateMatrixWorld()
  const cast = (x: number, y: number, z: number, u: number, v: number, w: number) =>
    new T.Raycaster(new T.Vector3(x, y, z), new T.Vector3(u, v, w).normalize()).intersectObject(group)[0]
  for (const s of [2, 9.2, 14, bridgeLength - 0.2]) {
    const [x, z] = onBridge(s, 0),
      deck = regionalDeckHeight(x, z)!
    assert.ok(Math.abs(cast(x, 6, z, 0, -1, 0).point.y - deck) < 0.02, `deck at ${s}`)
    for (const side of [-1, 1]) {
      const [u, v] = onBridge(s, side * parapetLine)
      const top = cast(u, 6, v, 0, -1, 0).point.y - deck
      assert.ok(top > 0.9 && top < 1.03, `parapet at ${s} is ${top} m`)
    }
  }
  for (const [s, open] of [
    [3.1, true],
    [5.8, false],
    [9.2, true],
    [12.7, false],
    [15.8, true],
  ] as const) {
    const [x, z] = onBridge(s, -8),
      [u, w] = onBridge(s, 8)
    assert.equal(!cast(x, 0.9, z, u - x, 0, w - z), open, `river at ${s}`)
  }
})

test('The paths of River Court stay open between its tables, hedges and rill', () => {
  const steps = way('w1564060134').points
  stroll(steps, 'the way down to the pool')
  stroll(steps.slice().reverse(), 'the way up')
  const line = (...points: Vec2[]) => points.map(garden)
  stroll(line([10.1, 36.5], [40, 36.5]), 'the walk')
  // Over the rill, along the north path and back by the long lawn.
  const round = line([21, 36], [20.9, 28], [20.9, 22], [27.5, 22], [27.5, 9], [21.5, 7.6])
  stroll(round, 'the garden')
  stroll(round.slice().reverse(), 'the garden back')
  for (const [u, v] of tables) assert.ok(!streetClear(...garden([u, v])), `table at ${u},${v}`)
})

test('Planted trees stand on the ground beside the buildings and paths', () => {
  for (const name of ['johnsBacks', 'riverCourt'])
    for (const [x, z] of places.get(name)!.trees!) {
      const near = region.roads.filter((f) => f.points.some((p) => distance(p, [x, z]) < 220))
      assert.ok(!region.buildings.some((b) => occupies(x, z, b, 0.4)), `${name} ${x},${z} is in a building`)
      for (const f of near)
        for (const [i, b] of f.points.slice(1).entries()) {
          const a = f.points[i],
            long = distance(a, b)
          if (!long) continue
          const t = Math.max(
            0,
            Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / long ** 2)
          )
          const gap = distance([x, z], [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
          assert.ok(gap > 1.3, `${name} ${x},${z} stands on ${f.id}`)
        }
    }
})

test('The garden stays light', () => {
  class Meter extends Kit {
    count = 0
    override tri(...a: Parameters<Kit['tri']>) {
      this.count++
      return super.tri(...a)
    }
  }
  const k = new Meter(),
    { paint } = riverCourt as Place
  for (const _ of paint!(k) ?? []);
  assert.ok(k.count > 5000 && k.count < 70000, `${k.count} faces`)
})
