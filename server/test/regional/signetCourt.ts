import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import offices from '../../../client/src/three/blocks/w171931900'
import { build, disposeGroup } from '../../../client/src/three/kit'
import { radius } from '../../../client/src/three/motor'
import { blockPlans } from '../../../client/src/three/regional/homeBlockPlan'
import landings from '../../../client/src/three/regional/places/signetLandings'
import { streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const turn = way('w1304923077')
const landing: Vec2 = [2292.22, -1079.42]
const path = [...way('w1304923076'), ...turn.slice(1), landing]

function clear(walk: Vec2[]) {
  for (let j = 1; j < walk.length; j++) {
    const [a, b] = [walk[j - 1], walk[j]]
    const n = Math.max(1, Math.ceil(distance(a, b) / 0.025))
    for (let i = 0; i <= n; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / n
      const z = a[1] + ((b[1] - a[1]) * i) / n
      assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), 'blocked at ' + [x, z])
    }
  }
}

test('Signet Court admits a walker on both legs of its mapped turn', () => {
  clear(path)
  // The offices continue west of the turn. A straight tunnel used to
  // open through this part of the wall instead of the mapped corner.
  assert.ok(!streetClear(2284.39, -1089.26, radius))
  for (const [from, to] of [
    [path[0], landing],
    [landing, path[0]],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length && distance(route.at(-1)!, to) < 1.5)
    clear(route)
    const walked = route.reduce((sum, p, i) => sum + distance(i ? route[i - 1] : from, p), 0)
    assert.ok(walked < 20, 'detour of ' + walked + ' m')
  }
})

test('The two openings at Signet Court share one lining with flags to the lawn', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const plan = blockPlans.get(offices.id)!
  const hall = build((k) => k.place(plan.datum, () => offices.mass(k, plan.site)))
  const flags = build((k) => {
    for (const _ of landings.paint(k)) continue
  })
  t.after(() => disposeGroup(hall))
  t.after(() => disposeGroup(flags))
  hall.updateMatrixWorld()
  flags.updateMatrixWorld()
  const eye = ([x, z]: Vec2) => new Vector3(x, walkHeight(x, z) + 1.6, z)
  // A stock bay lining can close a leg even when the collision floor is open.
  const drive = way('w273502118')
  for (const walk of [path, path.slice().reverse(), drive, drive.slice().reverse()]) {
    for (let i = 1; i < walk.length; i++) {
      const a = eye(walk[i - 1]),
        b = eye(walk[i])
      const ray = new Raycaster(a, b.clone().sub(a).normalize(), 0, a.distanceTo(b))
      assert.equal(ray.intersectObject(hall).length, 0, 'wall at ' + walk[i])
    }
  }
  const paved = (p: Vec2) => new Raycaster(eye(p), new Vector3(0, -1, 0), 0, 2).intersectObject(flags).length
  for (const p of path) assert.ok(paved(p), 'missing flags at ' + p)
  assert.equal(paved([2294.25, -1077.63]), 0, 'flags run on across the lawn')
})
