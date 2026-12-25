import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { city, type Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import lane from '../../client/src/three/life/streets/w53580498'
import park from '../../client/src/three/life/streets/w3992990'
import { districtRoster, streetCast } from '../../client/src/three/life/districtRoster'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { eastWall } from '../../client/src/three/regional/parkStreetPlan'
import garden from '../../client/src/three/regional/places/sidneyGarden'
import plan, { lampPost, signalPost } from '../../client/src/three/regional/places/plans/sidneyGarden'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!
const lanes = [way('w53580498'), way('w3992990')]
const gapTo = ([x, z]: Vec2, points: Vec2[]) =>
  Math.sqrt(Math.min(...points.slice(1).map((b, i) => nearest(x, z, points[i], b))))
const quiet = (t: TestContext) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
}

test('The pavement of Jesus Lane reaches the garden wall and its paint stays inside the bounds', (t) => {
  quiet(t)
  const k = new Kit('district')
  for (const _ of garden.paint(k)) continue
  const root = k.finish()
  t.after(() => disposeGroup(root))
  root.updateMatrixWorld(true)
  let triangles = 0
  root.traverse((o) => {
    if (!(o instanceof Mesh)) return
    const g = o.geometry
    for (const v of g.attributes.position.array) assert.ok(Number.isFinite(v))
    triangles += ((g.index?.count ?? g.attributes.position.count) / 3) * ((o as { count?: number }).count ?? 1)
  })
  assert.ok(triangles < 20_000, 'triangles ' + triangles)
  const { min, max } = new Box3().setFromObject(root)
  const gaps = [min.x - plan.bounds[0], min.z - plan.bounds[1], plan.bounds[2] - max.x, plan.bounds[3] - max.z]
  for (const gap of gaps) assert.ok(gap >= 0 && gap < 4, 'bounds ' + gaps.map((v) => v.toFixed(1)))
  // From the back of the raised flags to the foot of the wall there is no grass.
  const ray = new Raycaster(),
    down = new Vector3(0, -1, 0)
  const wall = city.walls.find((f) => f.id === 'w4273267')!.points
  let seen = 0
  for (let i = 0; i < 6; i++) {
    const section = roadSection(lanes[0], i)
    for (let s = 1; s < section.d; s += 2) {
      const [x, , z] = section.point(s / section.d, section.half + footWidth(lanes[0]) + 0.3, 0)
      if (x > 285 || gapTo([x, z], wall) < 0.35) continue
      ray.set(new Vector3(x, 12, z), down)
      const hits = ray.intersectObject(root, true)
      const flags = hits.find((h) => Math.abs(h.point.y - k.ground(x, z)) < 0.09)
      assert.ok(flags, 'open ground at ' + [x, z].map((v) => v.toFixed(1)))
      seen++
    }
  }
  assert.ok(seen > 15, 'points ' + seen)
})

test('Trees, hedges and posts leave the carriageways, the pavements and the garden path open', () => {
  for (const [x, z] of plan.trees as unknown as Vec2[]) {
    assert.ok(!region.buildings.some((b) => occupies(x, z, b)), 'tree in a building at ' + [x, z])
    for (const f of lanes) assert.ok(gapTo([x, z], f.points) > roadWidth(f) / 2 + 1.5)
  }
  const path = city.roads.find((f) => f.id === 'w147456606')!.points
  for (const line of plan.walls.map((w) => w[1])) for (const p of line) assert.ok(gapTo(p, path) > 1.8, 'hedge ' + p)
  for (const [name, ring] of plan.solids as unknown as [string, Vec2[]][])
    for (const p of ring) {
      assert.ok(gapTo(p, path) > 1.1, name)
      for (const f of lanes) assert.ok(gapTo(p, f.points) > roadWidth(f) / 2 + 0.7, name + ' in the way')
    }
  // One can pass between the kerb and each post.
  for (const { at } of [signalPost, lampPost]) {
    const f = lanes[0],
      off = gapTo(at, f.points) - roadWidth(f) / 2
    const [a] = [f.points.reduce((m, q) => (Math.hypot(q[0] - at[0], q[1] - at[1]) < Math.hypot(m[0] - at[0], m[1] - at[1]) ? q : m))]
    assert.ok(off > 0.8 && off < 2, String(off) + a)
  }
  // The wall on Park Street closes the notch beside Little Trinity without entering the house.
  const house = region.buildings.find((b) => b.id === 'w112080980')!
  assert.ok(gapTo(eastWall.house, [...house.points, house.points[0]]) < 0.6)
})

test('People on both streets walk on the pavement and clear of everything on it', () => {
  const roster = districtRoster({ 'w53580498.ts': lane, 'w3992990.ts': park })
  assert.deepEqual(roster.missing, [])
  for (const [f, scene] of [
    [lanes[0], lane],
    [lanes[1], park],
  ] as const)
    for (const p of streetCast(f, scene)) {
      const n = Math.max(1, Math.ceil(p.length / 0.25))
      let level = walkHeight(p.x, p.z)
      for (let j = 0; j <= n; j++) {
        const x = p.x + (p.dx * j) / n,
          z = p.z + (p.dz * j) / n,
          here = f.id + ' ' + p.action + ' at ' + x.toFixed(1) + ', ' + z.toFixed(1)
        assert.ok(streetClear(x, z, 0.44), here)
        const y = walkHeight(x, z)
        assert.ok(Math.abs(y - level) < 0.08, here)
        level = y
        const off = gapTo([x, z], f.points) - roadWidth(f) / 2
        assert.ok(off > 0.31 && off < footWidth(f) - 0.28, here + ' ' + off.toFixed(2))
      }
    }
})
