import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import * as T from 'three'
import { bridgeSection, camDeckHeight, terrainHeight } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import { nearest, roadWidth, streetAxes, streetClear } from '../../client/src/three/streetPlan'
import { regionalDeckHeight } from '../../client/src/three/regional/bridgeDecks'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { roadDeckHeight, walkHeight } from '../../client/src/three/walkHeight'
import { cycleRoutes, cycleTraffic } from '../../client/src/three/life/cycleRoutes'
import { cycleWays } from '../../client/src/three/life/cycleWays'
import { bicycles } from '../../client/src/three/life/Cyclists'
import { streetCast } from '../../client/src/three/life/districtRoster'
import { listenToStreet } from '../../client/src/three/life/sources'
import { onStreet } from '../../client/src/three/life/streetObserver'

// A signed shared path and the crossing that continues a cycle route.
const sharedPaths = new Set(['w501347257', 'w1127507076'])
const beyond = new Set(cycleWays.map(({ name }) => name))

test('Cycle tracks stay on public ways, return on the left and follow both faces of the raised deck', () => {
  const p = new T.Vector3(),
    before = new T.Vector3()
  const { height } = bridgeSection({ id: 'w143623493' })
  const shoulder = (height(0.5) + Math.max(height(0), height(1))) / 2
  let crests = 0,
    directions = 0,
    highRoad = false
  for (const path of cycleRoutes()) {
    for (const id of path.ways) {
      const { tags } = streetAxes.find((f) => f.id === id) ?? region.roads.find((f) => f.id === id)!
      assert.ok(tags.highway === 'cycleway' || tags.highway === 'living_street' || sharedPaths.has(id))
      assert.notEqual(tags.access, 'private')
      assert.ok(!tags.oneway || tags.oneway === 'no')
    }
    if (beyond.has(path.name)) continue // see the next test
    path.sample(-0.2, before)
    for (let m = 0; m < path.length; m += 0.2) {
      path.sample(m, p)
      // Test tyre clearance, including the narrow channel west of the bridge.
      assert.ok(streetClear(p.x, p.z, 0.15), path.name + ' ' + m)
      assert.ok(p.distanceTo(before) <= 0.201)
      const deck = camDeckHeight(p.x, p.z)
      if (deck !== undefined) {
        assert.ok(Math.abs(p.y - deck) < 0.001)
        assert.ok(path.speed(m, p, 0.1) <= 2.8)
        if (p.y > shoulder && before.y <= shoulder) crests++
      } else {
        // Paths have different surfacings. The short approaches to Garret
        // Hostel ease over the small lip between the road and deck surveys.
        const offset = path.name === "King's Parade" ? -0.008 : path.name === "Burrell's Walk" ? 0.017 : -0.017
        const lift = p.y - terrainHeight(p.x, p.z)
        if (path.name === 'Garret Hostel Lane') assert.ok(Math.abs(lift) < 0.05)
        else if (path.name === 'Eddington Avenue')
          assert.ok(Math.abs(p.y + 0.012 - walkHeight(p.x, p.z)) < 0.001)
        else assert.ok(Math.abs(lift - offset) < 0.001)
        if (p.y > 4 && path.speed(m, p, 0.1) > 4) highRoad = true
      }
      if (path.name === "King's Parade") {
        assert.ok(p.z < 166) // turn north of the bus junction
        if (p.z > -10 && before.z <= -10) {
          assert.ok(p.x > 6.25)
          directions++
        }
        if (p.z < -10 && before.z >= -10) {
          assert.ok(p.x < 4)
          directions++
        }
      }
      before.copy(p)
    }
  }
  assert.equal(directions, 2)
  assert.equal(crests, 2)
  assert.ok(highRoad, 'Only bridges should impose the climbing speed limit')
})

// Two paths may cross only beneath a supported deck with clear headroom.
// A high ramp on solid earth still counts as a conflict.
function above(p: T.Vector3, q: T.Vector3, route: ReadonlySet<string>) {
  const head = q.y + 2.4
  return (
    p.y > head &&
    regionalDeckHeight(p.x, p.z, undefined, route) !== undefined &&
    regionalDeckHeight(p.x, p.z, head, route) === undefined
  )
}

test('Riders beyond the centre keep left on their own path, on the ground and clear of everything beside it', () => {
  const [p, before, ahead, other] = Array.from({ length: 4 }, () => new T.Vector3())
  const step = 0.25
  const lanes: { name: string; bounds: T.Box3; ids: ReadonlySet<string>; points: T.Vector3[] }[] = []
  for (const path of cycleRoutes()) {
    // Two routes never meet at the same level.
    const bounds = path.bounds.clone().expandByScalar(1)
    const points = Array.from({ length: Math.ceil(path.length) }, (_, m) => {
      path.sample(m, p)
      return p.clone()
    })
    if (beyond.has(path.name))
      for (const lane of lanes)
        if (lane.bounds.intersectsBox(bounds))
          for (const a of points)
            assert.ok(
              lane.points.every(
                (b) =>
                  (a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 1.4 || above(a, b, path.ids) || above(b, a, lane.ids)
              ),
              path.name + ' meets ' + lane.name
            )
    lanes.push({ name: path.name, bounds, ids: path.ids, points })
    if (!beyond.has(path.name)) continue
    const ways = path.ways.map((id) => region.roads.find((f) => f.id === id)!)
    const floors: number[] = []
    for (let m = -0.75; m < path.length + 0.75; m += step) {
      path.sample(m, p)
      floors.push(
        roadDeckHeight(p.x, p.z, path.ids) ?? terrainHeight(p.x, p.z) + (pavementLift(p.x, p.z) || -0.017)
      )
    }
    assert.ok(path.length / path.count > 50 && path.length / path.count < 100, path.name + ' riders')
    // Cars beside the path or across it. A bridge has its own kerbs.
    const { min, max } = path.bounds
    const roads = region.roads.filter(
      ({ tags, points }) =>
        /^(primary|secondary|tertiary|unclassified|residential|living_street)$/.test(tags.highway) &&
        !tags.bridge &&
        points.some(([x, z]) => x > min.x - 200 && x < max.x + 200 && z > min.z - 200 && z < max.z + 200)
    )
    let crossing = 0
    path.sample(-step, before)
    for (let i = 0; i * step < path.length; i++) {
      const m = i * step,
        at = path.name + ' ' + m
      path.sample(m, p)
      // Both tyres have at least 25 cm of paving beside them.
      const inside = Math.max(
        ...ways.map((f) => {
          const gaps = f.points.slice(1).map((b, j) => nearest(p.x, p.z, f.points[j], b))
          return roadWidth(f) / 2 - Math.sqrt(Math.min(...gaps))
        })
      )
      assert.ok(inside > 0.25, at + ' is off the path')
      assert.ok(streetClear(p.x, p.z, 0.4, false, p.y), at + ' is blocked')
      // Over a kerb the wheels rise or fall within 75 cm of it.
      const near = floors.slice(i, i + 7)
      assert.ok(p.y > Math.min(...near) - 0.01 && p.y < Math.max(...near) + 0.01, at + ' is off the ground')
      assert.ok(Math.abs(p.y - before.y) < 0.035 && p.distanceTo(before) < step + 0.005, at + ' jumps')
      const inRoad =
        roadDeckHeight(p.x, p.z) === undefined &&
        roads.some((f) =>
          f.points.some((b, j) => j && nearest(p.x, p.z, f.points[j - 1], b) < (roadWidth(f) / 2) ** 2)
        )
      crossing = inRoad ? crossing + step : 0
      assert.ok(crossing < 8, at + ' is in the road')
      path.sample(m + 0.5, ahead)
      path.sample(m - 0.5, other)
      const heading = ahead.clone().sub(p).setY(0).normalize()
      const turn = p.clone().sub(other).setY(0).angleTo(heading)
      const v = path.speed(m, p, 0)
      assert.ok(v >= 1.3 && (v ** 2 * turn) / 0.5 < 2.4, at + ' leans too far')
      // Handlebars clear of the rails on a bridge.
      const onDeck = (x: number, z: number) => roadDeckHeight(x, z, path.ids) !== undefined
      if ([other, p, ahead].every(({ x, z }) => onDeck(x, z)))
        for (const r of [-0.35, 0.35])
          assert.ok(onDeck(p.x - heading.z * r, p.z + heading.x * r), at + ' touches a rail')
      // The lane back is on the right.
      if (i % 40 === 20 && m < path.length / 2 - 8 && m > 8) {
        let gap = Infinity
        for (let n = path.length / 2 + 4; n < path.length - 4; n += 0.5) {
          path.sample(n, ahead)
          if (ahead.distanceTo(p) < gap) gap = other.copy(ahead).distanceTo(p)
        }
        other.sub(p)
        assert.ok(gap < 2.5 && other.z * heading.x - other.x * heading.z > 0.9, at + ' is on the right')
      }
      before.copy(p)
    }
  }
})

test('Abbey–Chesterton separates cyclists from the footway and the Cam Towpath below', async () => {
  const way = region.roads.find((f) => f.id === 'w508703888')!
  const paths = cycleRoutes()
  const bridge = paths.find(({ ids }) => ids.has(way.id))!
  const towpath = paths.find(({ ids }) => ids.has('w586715859'))!
  const [[x, z], [u, v]] = way.points
  const d = Math.hypot(u - x, v - z)
  const along = (p: T.Vector3) => ((p.x - x) * (u - x) + (p.z - z) * (v - z)) / d
  const west = (a: number, b: number) => ((b - z) * (u - x) - (a - x) * (v - z)) / d
  const p = new T.Vector3(),
    next = new T.Vector3()
  let north = Infinity,
    south = -Infinity
  for (let m = 0; m < bridge.length; m += 0.25) {
    bridge.sample(m, p)
    const s = along(p)
    if (s < 0 || s > d) continue
    const r = west(p.x, p.z)
    // A 35 cm half-handlebar stays west of the white stripe and inside the rail.
    assert.ok(r > 0.2 && r < 1.9)
    bridge.sample(m + 0.25, next)
    if (along(next) < s) north = Math.min(north, r)
    else south = Math.max(south, r)
  }
  assert.ok(Number.isFinite(north - south) && north - south > 0.9)
  const scene = await import('../../client/src/three/life/streets/w508703888')
  const people = streetCast(way, scene.default)
  assert.ok(
    people.length && people.every(({ x, z, dx, dz }) => west(x, z) < -0.5 && west(x + dx, z + dz) < -0.5)
  )

  const below = new T.Vector3(2689.1, terrainHeight(2689.1, -1819.95), -1819.95)
  const deck = below.clone().setY(walkHeight(below.x, below.z))
  assert.ok(above(deck, below, bridge.ids))
  assert.ok(!above(deck, below.clone().setY(deck.y - 2.4), bridge.ids))
  assert.ok(onStreet(below, towpath.ids) && !onStreet(below, bridge.ids))
  assert.ok(onStreet(deck, bridge.ids) && !onStreet(deck, towpath.ids))
  const ramp = new T.Vector3(2675, walkHeight(2675, -1778.5), -1778.5)
  assert.ok(!above(ramp, ramp.clone().setY(terrainHeight(ramp.x, ramp.z)), bridge.ids))
})

test('A path beyond the centre places its riders when someone first comes near', () => {
  for (const { bounds, riders, advance } of cycleTraffic().slice(-cycleWays.length)) {
    assert.ok(riders.every(({ pos }) => pos.lengthSq() === 0))
    advance(1 / 60, bounds.getCenter(new T.Vector3()).setY(99), false)
    for (const { pos, speed } of riders) assert.ok(bounds.containsPoint(pos) && speed > 1)
  }
})

test('Riders use both red tracks of Eddington Avenue one way, with the road on their right', () => {
  const path = cycleRoutes().find(({ name }) => name === 'Eddington Avenue')!
  const [p, ahead, behind] = [new T.Vector3(), new T.Vector3(), new T.Vector3()]
  const ridden = new Map([
    ['w448966838', 0],
    ['w1388501060', 0],
  ])
  for (let m = 0; m < path.length; m += 0.5) {
    path.sample(m, p)
    path.sample(m + 0.5, ahead)
    path.sample(m - 0.5, behind)
    const heading = ahead.clone().sub(p).setY(0).normalize()
    const turn = p.clone().sub(behind).setY(0).angleTo(heading)
    assert.ok(turn < 0.5 / 1.8, 'Tight turn at ' + m)
    // Fast enough to balance, slow enough for the bend.
    const v = path.speed(m, p, 0)
    assert.ok(v >= 1.3 && (v ** 2 * turn) / 0.5 < 2.2, 'Speed at ' + m)
    for (const id of ridden.keys()) {
      const { points } = region.roads.find((f) => f.id === id)!
      for (let i = 0; i < points.length - 1; i++) {
        const { d, point } = roadSection({ id, points, tags: {} }, i)
        const [ax, , az] = point(0, 0, 0),
          [bx, , bz] = point(1, 0, 0)
        const u = (bx - ax) / d,
          w = (bz - az) / d
        const along = (p.x - ax) * u + (p.z - az) * w,
          across = (p.z - az) * u - (p.x - ax) * w
        if (along < 0 || along > d || Math.abs(across) > 3) continue
        // The block footway lies on the left half.
        assert.ok(across > 0.3 && across < 1.8, id + ' ' + across)
        assert.ok(heading.x * u + heading.z * w > 0.9, id + ' wrong way')
        ridden.set(id, ridden.get(id)! + 0.5)
        break
      }
    }
  }
  assert.ok(ridden.get('w448966838')! > 98 && ridden.get('w1388501060')! > 108)
})

test('No cycle route brushes a district walker', async () => {
  const folder = new URL('../../client/src/three/life/streets/', import.meta.url)
  const lanes = cycleRoutes().map((path) => {
    const points = Array.from({ length: Math.ceil(path.length) }, () => new T.Vector3())
    points.forEach((p, m) => path.sample(m, p))
    return { ...path, points }
  })
  for (const file of readdirSync(folder)) {
    const way = region.roads.find((f) => f.id === file.slice(0, -3))!
    for (const { x, z, dx, dz } of streetCast(way, (await import(new URL(file, folder).href)).default))
      for (const { name, bounds, points } of lanes) {
        if (x < bounds.min.x - 99 || x > bounds.max.x + 99 || z < bounds.min.z - 99 || z > bounds.max.z + 99)
          continue
        const gap = Math.sqrt(Math.min(...points.map((p) => nearest(p.x, p.z, [x, z], [x + dx, z + dz]))))
        // Half a handlebar and half a pair of shoulders, with room to pass.
        assert.ok(gap > 0.9, name + ' passes ' + way.id + ' at ' + gap.toFixed(2))
      }
  }
})

test('A rider brakes for a stationary walker, then starts again without sliding the wheels', () => {
  const parade = cycleTraffic()[0],
    rider = parade.riders[0]
  const walker = new T.Vector3()
  const start = rider.at
  cycleRoutes()[0].sample(start + 10, walker)
  for (let frame = 0; frame < 300; frame++) parade.advance(1 / 30, walker, false)
  assert.ok(rider.speed < 0.01)
  assert.ok(Math.abs(rider.pos.distanceTo(walker) - 1.8) < 0.05)
  walker.x += 3
  for (let frame = 0; frame < 120; frame++) parade.advance(1 / 30, walker, false)
  assert.ok(rider.speed > 3.4)
  assert.ok(Math.abs(rider.at - start - rider.rolled) < 1e-8)
  assert.ok(rider.crank > 10)
  for (let frame = 0; frame < 120; frame++) parade.advance(1 / 30, walker, true)
  assert.ok(rider.speed < 3.4)
})

test('On Garret Hostel a rider yields to someone on the deck and rolls past the same point below it', () => {
  const path = cycleRoutes()[1]
  const traffic = cycleTraffic()[1]
  const walker = new T.Vector3()
  const rider = traffic.riders.find((r) => {
    path.sample(r.at + 10, walker)
    return camDeckHeight(walker.x, walker.z) !== undefined
  })
  assert.ok(rider)
  for (let frame = 0; frame < 300; frame++) traffic.advance(1 / 30, walker, false)
  assert.ok(rider.speed < 0.01 && rider.rolled < 10)
  walker.y = 0
  for (let frame = 0; frame < 150; frame++) traffic.advance(1 / 30, walker, false)
  assert.ok(rider.rolled > 12)
})

test('Neither a punt driver nor a passenger blocks street traffic when only horizontal position is available', () => {
  const [x, z] = bridgeSection({ id: 'w143623493' }).point(0.5, 0)
  const punt = { id: 1, x, z, yaw: 0, phase: 0, stroke: 0, drive: 0, steer: 0, low: 0, control: true, speed: 0 }
  assert.ok(onStreet({ x, z }))
  assert.ok(!onStreet({ x, z, punt }))
  assert.ok(!onStreet({ x, z, punt: { ...punt, seat: 1, control: false } }))
})

test('night riders can approach a walker without queuing behind hidden riders', () => {
  const parade = cycleTraffic()[0]
  const walker = new T.Vector3()
  cycleRoutes()[0].sample(parade.riders[1].at + 10, walker)
  for (let frame = 0; frame < 1500; frame++) parade.advance(1 / 30, walker, false, true)
  assert.equal(parade.riders[1].visible, false)
  const first = parade.riders[0]
  assert.equal(first.visible, true)
  assert.ok(first.speed < 0.01)
  assert.ok(Math.abs(first.pos.distanceTo(walker) - 1.8) < 0.05)
})

test('Pedalling reuses the paint buffers until the visible riders, lights or rain change', () => {
  const bikes = bicycles()
  const camera = new T.PerspectiveCamera(60, 1, 0.08, 300)
  // Outside the mapped routes, control the visible prefix and suffix directly.
  camera.position.set(5000, 1.65, 5000)
  camera.updateMatrixWorld()
  const riders = [0, 1, 2].map((id) => ({
    id,
    kind: 'cycle',
    speed: 0,
    crank: 0,
    rolled: 0,
    rear: new T.Vector3(4999.47, 0, 4995 - id),
    front: new T.Vector3(5000.53, 0, 4995 - id),
    pos: new T.Vector3(5000, 0, 4995 - id),
  }))
  const paint = bikes.group.children.slice(1) as T.InstancedMesh[]
  const versions = () => paint.map((m) => m.instanceColor!.version)
  const colours = () => paint.map((m) => m.instanceColor!.array.slice(0, m.count * 3))
  const update = (night = false, rain = false) =>
    bikes.update(1 / 60, camera, { night, rain }, camera.position, riders)
  try {
    update()
    const original = colours()
    const first = versions()
    for (const mesh of paint) assert.equal(mesh.instanceColor!.usage, T.DynamicDrawUsage)
    const matrices = paint[0].instanceMatrix.version
    riders[1].crank += 0.3
    update()
    assert.ok(paint[0].instanceMatrix.version > matrices)
    assert.deepEqual(versions(), first)
    assert.deepEqual(colours(), original)

    riders[1].kind = 'car'
    update()
    assert.ok(versions().every((version, i) => version > first[i]))
    assert.ok(colours().every((values, i) => values.length < original[i].length))
    riders[1].kind = 'cycle'
    update()
    assert.deepEqual(colours(), original)
    update(true)
    const lit = colours()
    assert.notDeepEqual(lit, original)
    update(true, true)
    assert.notDeepEqual(colours(), lit)
    update()
    assert.deepEqual(colours(), original)
  } finally {
    bikes.dispose()
  }
})

test('Three instance batches cover the riders. Off-camera passes still reach audio and distant routes stay idle', () => {
  const bikes = bicycles(),
    camera = new T.PerspectiveCamera(60, 1, 0.08, 300)
  const day = { night: false, rain: false }
  let passes = 0
  const stop = listenToStreet((kind, x, z, speed) => {
    assert.equal(kind, 'cycle')
    assert.ok(Math.hypot(x - camera.position.x, z - camera.position.z) < 20 && speed > 0)
    passes++
  })
  try {
    camera.position.set(5.45, terrainHeight(5.45, -10) + 1.65, -10)
    camera.rotation.y = Math.PI
    camera.updateMatrixWorld()
    bikes.update(0, camera, day)
    const batches = bikes.group.children as T.InstancedMesh[]
    assert.equal(batches.length, 3)
    for (const m of batches) {
      assert.ok(m.count > 0 && m.count < m.instanceMatrix.count)
      assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    }
    assert.ok(passes > 0)
    const count = batches[0].count
    bikes.update(0, camera, { night: true, rain: true })
    assert.ok(batches[0].count < count)
    camera.position.set(-1200, 1.65, 800)
    camera.updateMatrixWorld()
    const version = batches[0].instanceMatrix.version
    bikes.update(1 / 60, camera, day)
    assert.ok(!bikes.group.visible)
    assert.equal(batches[0].instanceMatrix.version, version)
  } finally {
    stop()
    bikes.dispose()
  }
})
