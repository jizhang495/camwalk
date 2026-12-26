import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import RAPIER from '@dimforge/rapier3d-compat'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import {
  destinations,
  distance,
  mapDirectory,
  resolveWaypoint,
  walkingOptions,
} from '../../client/src/geo/walkingRoute'
import { cityCollision } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import {
  atChapel,
  atLodge,
  chapelRamp,
  lodgeColumns,
  lodgeOpening,
  stEdmundsFloors,
} from '../../client/src/three/regional/stEdmundsAccess'
import {
  axis,
  floor,
  porchFace,
  rampBack,
  rampFront,
  treads,
} from '../../client/src/three/regional/stEdmundsChapelTerrace'
import { collegeGrounds, collegeWays } from '../../client/src/three/regional/stEdmundsGrounds'
import {
  collegeCars,
  collegeGuards,
  collegeTrees,
  fingerposts,
  lamps,
  orchardWalk,
  pergolaPosts,
  welcomeSign,
  yew,
} from '../../client/src/three/regional/stEdmundsPlan'
import { nearest, regionalFurniture, streetClear } from '../../client/src/three/streetPlan'
import { regionalFloor, walkHeight } from '../../client/src/three/walkHeight'

const way = (id: string) => region.roads.find((f) => f.id === id)!
const walkable = ([x, z]: Vec2) => streetClear(x, z, 0.32)

test('Every St Edmund’s obstacle is registered once and stops a walker', () => {
  assert.equal(new Set(collegeGuards.map((g) => g.id)).size, collegeGuards.length)
  for (const g of collegeGuards) {
    assert.ok(regionalFurniture.includes(g), g.id)
    assert.ok(g.height > 0.15, g.id)
    assert.equal(streetClear(...g.centre), false, g.id)
  }
})

test('The college paths stay open past the furniture, planting and chapel steps', () => {
  // South drive, library bridge, then the paths of the garden and both lawns.
  const open = [
    'w136023189',
    'w147318878',
    'w147318912',
    'w147318830',
    'w147318922',
    'w147318951',
    'w147318957',
  ]
  for (const id of open) assert.ok(collegeWays.has(id), id)
  for (const id of open) {
    const { points } = way(id)
    let blocked = 0,
      n = 0
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]]
      const d = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let s = 0; s < d; s += 0.25) {
        const at = (off: number): Vec2 => [
          a[0] + ((b[0] - a[0]) * s - (b[1] - a[1]) * off) / d,
          a[1] + ((b[1] - a[1]) * s + (b[0] - a[0]) * off) / d,
        ]
        n++
        // A walker may step aside, but some line along the way must be free.
        if (![0, 0.35, -0.35, 0.7, -0.7].some((off) => walkable(at(off)))) blocked++
      }
    }
    // Only the last step into a doorway or wall may be closed.
    assert.ok(blocked <= 4, [id, blocked, n].join())
  }
})

test('Visitors can stand at the foot and head of the chapel steps and at both college signs', () => {
  assert.ok(walkable([-607.64, -984.4]))
  assert.ok(walkable([-606.3, -987]))
  assert.equal(walkable(atChapel([axis, porchFace])), false)
  for (const p of [welcomeSign.centre, ...fingerposts.map(([p]) => p)]) {
    const ring = Array.from({ length: 12 }, (_, i): Vec2 => {
      const t = (i * Math.PI) / 6
      return [p[0] + 1.3 * Math.cos(t), p[1] + 1.3 * Math.sin(t)]
    })
    assert.ok(ring.some(walkable), p.join())
  }
})

test('The outside stair, stair block and low court wall stop a walker without closing the path beside them', () => {
  const solid: Vec2[] = [
    [-547.2, -1012.2],
    [-540.3, -988.3],
    [-534.4, -1012.5],
    [-611.7, -1034.1],
  ]
  for (const p of solid) assert.equal(streetClear(...p, 0.05), false, p.join())
  // Paving lies beyond the foot of the stair.
  assert.ok(walkable([-547.9, -1010.3]))
})

test('The chapel floor and ramp walls follow the terrace that is drawn', () => {
  // The terrace is modelled along the college grid from this corner.
  const world = ([x, z]: Vec2): Vec2 => [-605.3 + 0.946 * x - 0.324 * z, -1010 + 0.324 * x + 0.946 * z]
  const guards = collegeGuards.filter((g) => g.id.startsWith('st-edmunds-chapel-'))
  const base = foundationLevel(region.buildings.find((b) => b.id === 'w147318813')!)
  const steps = stEdmundsFloors.filter((f) => f.way === 'w147318854')
  for (const x of [-2, -1, 0, 1, 2]) {
    const landing = world([axis + x, porchFace + 1])
    assert.ok(Math.abs(regionalFloor(...landing)! - base - floor) < 0.01, landing.join())
  }
  const [a, b] = treads.at(-1)!
  const corners = steps.flatMap((g) => g.corners)
  for (const t of [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (i * Math.PI) / 8)) {
    const p = world([axis + a * Math.cos(t), porchFace + b * Math.sin(t)])
    assert.ok(Math.min(...corners.map((c) => Math.hypot(c[0] - p[0], c[2] - p[1]))) < 0.05, p.join())
  }
  for (const x of [-1.62, -0.93, 1.62]) assert.equal(walkable(world([axis + x, porchFace + 0.2])), false)
  // Match the cap heights at the centre of each tread and meet the drive at the ramp foot.
  for (const [i, [, depth]] of treads.entries()) {
    const p = atChapel([axis, porchFace + depth - 0.165])
    assert.ok(Math.abs(regionalFloor(...p)! - (base + floor - 0.145 * i)) < 0.01, p.join())
  }
  for (const [x, y, z] of chapelRamp.slice(3, 5)) {
    const p = atChapel([x, z])
    assert.ok(Math.abs(regionalFloor(...p)! - (base + y)) < 0.005, p.join())
    assert.ok(Math.abs(terrainHeight(...p) - (base + y)) < 0.005, p.join())
  }
  // Both ramp walls need a guard along their whole length.
  for (const line of [rampFront, rampBack])
    line.slice(1).forEach((b, i) => {
      const a = line[i]
      for (let t = 0.05; t < 1; t += 0.05) {
        const p = world([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
        assert.ok(
          guards.some((g) => overlap(square(p, 0.02), g.points)),
          p.join()
        )
      }
    })
})

test('The tower porch has an open apron between the six columns and a solid door behind it', () => {
  const building = region.buildings.find((b) => b.id === 'w60375445')!
  const base = foundationLevel(building)
  const resurvey = [...building.points]
  resurvey[4] = [resurvey[4][0] + 1, resurvey[4][1]]
  assert.equal(lodgeOpening(resurvey), undefined)
  assert.equal(lodgeColumns.length, 6)
  for (const p of lodgeColumns) assert.equal(walkable(atLodge(p)), false)
  for (const z of [35.7, 37.9, 40.35]) {
    assert.equal(walkable(atLodge([57.6, z])), false)
    for (const x of [58.25, 59.6]) {
      const p = atLodge([x, z])
      assert.ok(walkable(p), p.join())
      assert.ok(Math.abs(regionalFloor(...p)! - base) < 0.005, p.join())
    }
  }
})

test('People walk under the tower, up the chapel flight and along its ramp in both directions', async () => {
  await RAPIER.init()
  const world = new RAPIER.World({ x: 0, y: -20, z: 0 })
  const motor = pedestrian(world)
  try {
    cityCollision().attach(world, RAPIER)
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased())
    const capsule = world.createCollider(RAPIER.ColliderDesc.capsule(halfHeight, radius), body)
    world.step()
    // The ceiling and its two lanterns stop a jumping walker and the camera.
    for (const side of [-1.75, 0, 1.75]) {
      const [x, z] = atLodge([59.8, 37.9 + side])
      const ray = new RAPIER.Ray({ x, y: walkHeight(x, z) + 1, z }, { x: 0, y: 1, z: 0 })
      const hit = world.castRay(ray, 3, true)
      assert.ok(hit && Math.abs(hit.timeOfImpact + 1 - (side ? 2.26 : 2.8)) < 0.01, 'Porch roof at ' + [x, z])
    }
    const lodge = atLodge([58.25, 37.9])
    const chapel = atChapel([axis, porchFace + 0.55])
    const ramp = [
      atChapel([17.4, 15.87]),
      atChapel([16.1, 16.01]),
      atChapel([11.2, 18.71]),
      atChapel([9.35, 19.36]),
      atChapel([8.67, 20.1]),
      atChapel([8.62, 21.15]),
      atChapel([axis, porchFace + 1.02]),
      chapel,
    ]
    const approaches = [
      [atLodge([65.2, 37.9]), lodge],
      [atLodge([63.1, 33.9]), lodge],
      [atLodge([63.1, 41.9]), lodge],
      ...[-3.6, 0, 3.6].map((x) => [atChapel([axis + x, porchFace + 3.9]), chapel]),
      ramp,
    ]
    for (const approach of approaches)
      for (const [start, ...stops] of [approach, [...approach].reverse()]) {
        const p = { x: start[0], z: start[1], y: walkHeight(...start), yaw: 0, pitch: 0 }
        motor.place(body, p)
        world.step()
        for (const [x, z] of stops) {
          for (let i = 0; ; i++) {
            const dx = x - p.x,
              dz = z - p.z,
              d = Math.hypot(dx, dz)
            if (d < 0.06) break
            assert.ok(i < 180, 'Stuck from ' + start + ' at ' + [p.x, p.z])
            motor.move(body, capsule, p, (4 * dx) / d, (4 * dz) / d, false)
            world.step()
            const gap = p.y - walkHeight(p.x, p.z)
            // A capsule lifts before its centre reaches a riser. The ramp has no risers.
            const maxGap = approach === ramp ? 0.04 : 0.27
            assert.ok(gap > -0.04 && gap < maxGap, 'Off the flight or ramp at ' + [p.x, p.z, gap])
            assert.ok(streetClear(p.x, p.z, radius), 'Walk crossed a guard at ' + [p.x, p.z])
          }
        }
        const end = stops.at(-1)!
        assert.ok(Math.abs(p.y - walkHeight(...end)) < 0.04, 'Wrong level at ' + end)
        // Keep pressing towards the closed doors. Neither building admits a walker.
        if (end === chapel || end === lodge) {
          const door = end === chapel ? atChapel([axis, porchFace]) : atLodge([57.6, 37.9])
          const ux = (door[0] - end[0]) / distance(door, end),
            uz = (door[1] - end[1]) / distance(door, end)
          for (let i = 0; i < 60; i++) {
            motor.move(body, capsule, p, 8 * ux, 8 * uz, i === 5 && 'variable')
            world.step()
            assert.ok((door[0] - p.x) * ux + (door[1] - p.z) * uz > 0.26, 'Passed the door at ' + door)
          }
        }
      }
  } finally {
    motor.dispose()
    world.free()
  }
})

const square = ([x, z]: Vec2, r: number): Vec2[] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
/** Whether two convex outlines cross. Each edge normal is a possible gap. */
function overlap(a: Vec2[], b: Vec2[]) {
  return [a, b].every((ring) =>
    ring.every(([x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      const [p, q] = [a, b].map((r) => r.map((c) => c[0] * (v - z) - c[1] * (u - x)))
      return Math.max(...p) > Math.min(...q) && Math.max(...q) > Math.min(...p)
    })
  )
}

test('Trees, posts, furniture and parked cars stand clear of each other and of the buildings', () => {
  assert.equal(new Set(collegeTrees.map((t) => t.id)).size, collegeTrees.length)
  const near = region.buildings.filter((b) => Math.hypot(b.points[0][0] + 600, b.points[0][1] + 1000) < 160)
  assert.ok(near.length >= 10)
  const inside = ([x, z]: Vec2, ring: Vec2[]) => {
    let hit = false
    ring.forEach((a, i) => {
      const b = ring[(i + ring.length - 1) % ring.length]
      if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) hit = !hit
    })
    return hit
  }
  for (const p of [
    ...lamps,
    ...pergolaPosts,
    ...collegeTrees.map((t) => t.point),
    ...collegeCars.map((c) => c.centre),
  ])
    for (const b of near) assert.equal(inside(p, b.points), false, [b.id, ...p].join())
  // Every free-standing object keeps its footprint to itself. Only shrubs
  // may grow from the walled bed beside the chapel steps.
  const loose =
    /-(lamp|light|bollard|bin|mast|finger|welcome|table|bench|tennis|goal|car|trunk|tree-seat|yew|cherry|terrace-seat|entry-post)\b/
  for (const g of collegeGuards.filter((g) => loose.test(g.id)))
    for (const other of collegeGuards) {
      if (other === g || (other.id.includes('-chapel-terrace-') && g.id.includes('-trunk-'))) continue
      assert.equal(overlap(g.points, other.points), false, g.id + ' ' + other.id)
    }
  for (const p of [yew, ...collegeTrees.map((t) => t.point)])
    assert.ok(nearest(...p, ...orchardWalk) > 1.2 ** 2, 'Orchard path ' + p.join())
})

test('The college name leads to the lodge and every building keeps one walkable arrival', () => {
  for (const name of ["St Edmund's College", 'St Edmund’s College Porters’ Lodge', 'Okinaga Tower', 'Eddies'])
    assert.equal(resolveWaypoint(name)?.name, 'Norfolk Building, St Edmund’s College', name)
  assert.equal(resolveWaypoint("St Edmund's Chapel")?.name, 'St Edmund’s College Chapel')
  const near = mapDirectory.filter(({ pos: [x, z] }) => x > -660 && x < -530 && z > -1060 && z < -940)
  const names = near.map((p) => p.name)
  for (const name of [
    'Norfolk Building, St Edmund’s College',
    'St Edmund’s College Chapel',
    'Richard Laws Building',
    'Brian Heap Building',
    'Luzio Building',
    'The Maisonettes, St Edmund’s College',
    'The Flats, St Edmund’s College',
  ]) {
    const place = near.filter((p) => p.name === name)
    assert.equal(place.length, 1, name)
    assert.ok(walkable(place[0].pos), name)
    const { path } = walkingOptions(destinations.parade, place[0])
    assert.ok(path.length > 1 && distance(path.at(-1)!, place[0].pos) < 1, name)
  }
  // The shelters share the college arrival rather than adding their own.
  assert.ok(!names.some((name) => /cycle shelter/.test(name)))
})

test('Every college model and the grounds use finite faces with area', async () => {
  const check = (name: string, draw: (k: Kit) => void) => {
    const k = new Kit(),
      tri = k.tri
    let faces = 0
    k.tri = function (a, b, c, color, coords, shade) {
      assert.ok([a, b, c, coords ?? []].flat(2).every(Number.isFinite), name + ' ' + color)
      faces++
      return tri.call(this, a, b, c, color, coords, shade)
    }
    draw(k)
    assert.ok(faces > 0, name)
  }
  for (const id of [
    'w147318776',
    'w147318782',
    'w147318793',
    'w147318800',
    'w147318805',
    'w147318813',
    'w147318816',
    'w60375445',
    'w60375457',
    'w60375463',
  ]) {
    const site = region.buildings.find((f) => f.id === id)!
    const { default: block } = await import(`../../client/src/three/blocks/${id}.ts`)
    check(id, (k) => block.mass(k, site))
  }
  check('grounds', (k) => {
    for (const _ of collegeGrounds(k));
  })
})
