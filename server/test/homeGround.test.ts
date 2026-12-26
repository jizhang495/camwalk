import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { homeGround } from '../../client/src/three/homeGround'
import { region } from '../../client/src/geo/region'
import { homePieces, homePlans, Homes } from '../../client/src/three/regional/homePlan'
import { studies } from '../../client/src/three/regional/streetStudies'
import { occupies } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The bodies of these homes have six corners, one of them turned inwards. Garden walls
// and most other pieces have four.
test('The body of a home with six corners is solid over its own outline only', async () => {
  await R.init()
  const homes = ['w170216423', 'w170216412', 'w133968095', 'w158220580'].filter((id) => homePlans.has(id))
  assert.ok(homes.length > 0)
  for (const id of homes) {
    const { x, z } = homePlans.get(id)![0].frame
    const world = new R.World({ x: 0, y: -20, z: 0 })
    const near = homeGround(world, R)
    for (let i = 0; i < 90; i++) near(x, z)
    const pieces = homePieces({ west: x - 40, east: x + 40, north: z - 40, south: z + 40 })
    const bodies = pieces.filter((piece) => piece.id.startsWith(id + '-') && piece.points.length > 4)
    assert.ok(bodies.length > 0, id)
    for (const { id: name, points, height } of bodies) {
      const [xs, zs] = [0, 1].map((axis) => points.map((p) => p[axis]))
      const [a, , c] = points
      const top = walkHeight((a[0] + c[0]) / 2, (a[1] + c[1]) / 2) + height
      let [inside, outside] = [0, 0]
      for (let u = Math.min(...xs) - 1; u < Math.max(...xs) + 1; u += 0.37)
        for (let v = Math.min(...zs) - 1; v < Math.max(...zs) + 1; v += 0.37) {
          const here = pieces.filter((piece) => occupies(u, v, piece, 0.02))
          const hit = world.castRay(new R.Ray({ x: u, y: top + 9, z: v }, { x: 0, y: -1, z: 0 }), 9.05, true)
          if (here.length === 1 && here[0].id === name && occupies(u, v, here[0])) {
            inside++
            assert.ok(hit && Math.abs(hit.timeOfImpact - 9) < 0.01, `${name} is open at ${u}, ${v}`)
          } else if (!here.length) {
            outside++
            assert.equal(hit, null, `${name} runs on to ${u}, ${v}`)
          }
        }
      assert.ok(inside > 20 && outside > 20, `${name} ${inside} ${outside}`)
    }
    world.free()
  }
})

const extent = (points: number[][]) => {
  const [xs, zs] = [0, 1].map((axis) => points.map((p) => p[axis]))
  return { west: Math.min(...xs), east: Math.max(...xs), north: Math.min(...zs), south: Math.max(...zs) }
}

test('Homes planned in small steps are the same as in one go', () => {
  // Terraces, pairs and garages, each with neighbours of the other streets left out.
  const rows = ['w4196808', 'w3959599', 'w586622952'].flatMap((id) =>
    studies.get(id)!.homes!.map((row) => ({ way: region.roads.find((way) => way.id === id)!, row }))
  )
  const steps = new Homes(rows),
    whole = new Homes(rows)
  // From the south to the north, so that no street is planned in the order of its rows.
  const { west, east, north, south } = extent(whole.all().map((p) => [p.frame.x, p.frame.z]))
  let count = 0
  for (let z = south; z > north - 32; z -= 32)
    for (let x = west; x < east + 32; x += 32)
      for (const _ of steps.prepare({ west: x, east: x + 32, north: z - 32, south: z })) count++
  assert.ok(count > whole.size * 2, count + ' steps')
  assert.deepEqual(steps.all(), whole.all())
})

test('All within reach of a landing is solid at once, and the rest as a walker goes on', async () => {
  await R.init()
  const triangles = (world: R.World) => {
    let count = 0
    world.forEachCollider((c) => (count += c.indices()!.length / 3))
    return count
  }
  const [x, z] = [1450, 100]
  const all = homePieces({ west: x - 200, east: x + 200, north: z - 200, south: z + 200 }).map((piece) => ({
    ...piece,
    ...extent(piece.points),
  }))
  for (let i = 0; i < 24; i++) {
    const world = new R.World({ x: 0, y: -20, z: 0 }),
      ground = homeGround(world, R)
    const [u, v] = [x - 77 + (i % 6) * 31, z - 47 + Math.floor(i / 6) * 31]
    ground(u, v)
    const corners = new Set<string>()
    world.forEachCollider((c) => {
      const at = c.vertices()
      for (let n = 0; n < at.length; n += 3) corners.add(at[n] + ',' + at[n + 2])
    })
    for (const { id, points, west, east, north, south } of all) {
      if (west > u + 12 || east < u - 12 || north > v + 12 || south < v - 12) continue
      for (const p of points)
        assert.ok(corners.has(p.map(Math.fround).join()), `${id} is missing beside ${u}, ${v}`)
    }
    world.free()
  }
  // Each piece is in the world once, however many squares it touches.
  const world = new R.World({ x: 0, y: -20, z: 0 }),
    ground = homeGround(world, R)
  ground(x, z)
  const first = triangles(world)
  for (let i = 0; i < 400; i++) ground(x, z, true)
  const [west, north] = [x, z].map((v) => (Math.floor(v / 32) - 4) * 32)
  const near = all.filter(
    (p) => p.east >= west && p.west <= west + 288 && p.south >= north && p.north <= north + 288
  )
  assert.equal(
    triangles(world),
    near.reduce((sum, { points }) => sum + 3 * points.length - 2, 0)
  )
  assert.ok(first < triangles(world) / 2)
  world.free()
})
