import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { openGround } from '../../client/src/three/regional/estatePlan'
import { heights, planStairFlats, stairFlats } from '../../client/src/three/regional/goldingPlan'
import { heightAt, roofHeight, toWorld } from '../../client/src/three/regional/homePlan'
import * as hall from '../../client/src/three/regional/quranicCentrePlan'
import { walkHeight } from '../../client/src/three/walkHeight'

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
const long = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)
/** Walks along straight lines and has to keep to them. */
function stroll(line: Vec2[], about: string) {
  const [x, z] = line[0]
  const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z) + 0.02 }
  motor.place(body, p)
  world.step()
  for (const [u, v] of line.slice(1)) {
    for (let n = Math.ceil((distance([p.x, p.z], [u, v]) / 1.5) * 60); n > 0; n--) {
      motor.move(body, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.12, `${about} stops at ${p.x},${p.z} before ${u},${v}`)
  }
}

const blocks = region.buildings.filter((b) => b.id in stairFlats)
test('The passage below the stair box of every block is open to walkers and routes', () => {
  assert.equal(blocks.length, Object.keys(stairFlats).length)
  for (const site of blocks) {
    const [line] = openGround.get(site)!.walks
    stroll(line, site.id)
    const route = walkingRoute(line[0], line.at(-1)!)
    assert.ok(route.length > 1 && long(route) < long(line) + 2.5, `${site.id} ${long(route)} ${long(line)}`)
  }
})

test('Both bars of every block close under level roofs', () => {
  for (const site of blocks)
    for (const { ring, planes, ridge } of planStairFlats(site).bars) {
      const top = Math.max(
        ...ring.map((p, i) => {
          const q = ring[(i + 1) % 4]
          return roofHeight(planes, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
        })
      )
      assert.ok(Math.abs(top - heights.ridge) < 0.2, site.id + ' ridge ' + top)
      // The eaves stay level where an outline is not quite square.
      ring.forEach((p, i) => {
        if (i % 2 !== (ridge === 'u' ? 0 : 1)) return
        const plane = planes[ridge === 'u' ? i / 2 : (i - 1) / 2]
        for (const end of [p, ring[(i + 1) % 4]])
          assert.ok(Math.abs(heightAt(plane, end) - heights.eaves) < 1e-6)
      })
    }
})

// The survey has one ridge over the five blocks on the south-east side. The others step down
// from their neighbours by up to half a metre.
test('The five joined blocks share one roof level', () => {
  const east = stairFlats.w172659374.datum
  const levels = blocks.filter((b) => stairFlats[b.id].datum === east).map((b) => planStairFlats(b).level)
  assert.equal(levels.length, 5)
  assert.equal(new Set(levels).size, 1)
})

test('A visitor reaches the door of the Quranic Centre and the yard behind its gates', () => {
  const street = toWorld(hall.frame, [-1.6, -16])
  const door = toWorld(hall.frame, [hall.middle, -hall.porch.out - 0.8])
  const route = walkingRoute(street, door)
  assert.ok(route.length && distance(route.at(-1)!, door) < 0.8 && long(route) < 19, 'door ' + long(route))
  const drive = region.roads.find((f) => f.id === 'w780430340')!.points
  stroll([[2070.9, 1223.6], drive[2]], 'drive')
})
