import assert from 'node:assert/strict'
import { test } from 'node:test'
import { type Vec2 } from '../../client/src/geo'
import { resolveWaypoint, viewpoints } from '../../client/src/geo/walkingRoute'
import { cameraRadius } from '../../client/src/three/cameraArm'
import { radius } from '../../client/src/three/motor'
import { streetClear } from '../../client/src/three/streetPlan'
import { projectsOnGround, type Kit } from '../../client/src/three/kit'
import { shoppingStreets } from '../../client/src/three/ShoppingStreets'
import { northPaving } from '../../client/src/three/NorthPaving'
import { elevation } from './frontageSurvey'

test('A trading name leads to the same clear shop entrance as its address or street preview', () => {
  const shops = [
    ['Tortilla', 'Tortilla'],
    ['Ben’s Cookies', "ben's cookies"],
    ['Le Creuset', '15 Rose Crescent'],
    ['Timpson', '35 Petty Cury'],
    ['POP MART', '36 Petty Cury'],
    ['Kiltane', '20 Kings Parade'],
    ['Fitzbillies', '15 Kings Parade'],
    ['Ryder & Amies', '22 Kings Parade'],
    ['Phone Boss', '25 Petty Cury'],
    ['Fat Face', 'FatFace'],
    ['Byard Art', '14 Kings Parade'],
  ]
  for (const [trader, address] of shops) {
    const shop = resolveWaypoint(trader)
    assert.ok(shop, trader)
    assert.deepEqual(shop, resolveWaypoint(address), trader)
    const shot = viewpoints.find((v) => v.name === shop.name)
    assert.ok(shot, trader)
    assert.ok(streetClear(...shop.pos, 0.45), trader)
  }
  assert.equal(resolveWaypoint('Cenu Cacao'), undefined)
  assert.equal(resolveWaypoint('Crabtree & Evelyn'), undefined)
})

test('Sidney Street display glass stops the walker and camera without closing the door recesses', () => {
  // Measure from the surveyed walls, independently of the collision outlines.
  // Each fraction is a bay centre. Depth is the distance out towards the street.
  function shop(id: string, start: number, cases: [number, number][], doors: number[]) {
    const { face, at } = elevation(id, start, 6)
    for (const [camera, r] of [
      [false, radius],
      [true, cameraRadius],
    ] as const) {
      const probe = (fraction: number, depth: number, clear: boolean) => {
        const [x, z] = at((fraction - 0.5) * face.w, depth + r)
        const where = [id, camera ? 'camera' : 'walker', fraction, depth].join(' ')
        assert.equal(streetClear(x, z, r, camera), clear, where)
      }
      for (const [f, glass] of cases) {
        probe(f, glass - 0.025, false)
        probe(f, glass + 0.1, true) // allow for the projecting mullions
      }
      for (const f of doors) {
        probe(f, 0.1, false) // the doors themselves are closed
        probe(f, 0.44, true) // 0.60 m to the camera centre, 0.76 m to the walker
      }
      for (let i = 0; i <= 10; i++) probe(i / 10, 1.2 - r, true)
    }
  }
  shop(
    'w1047150807',
    5,
    [
      [0.2085, 0.565],
      [0.6645, 0.565],
      [0.8965, 0.565],
    ],
    [0.426]
  )
  // Include the small northern case and the cash machine at M&S.
  shop(
    'w229676052',
    0,
    [
      [0.0445, 0.414],
      [0.327, 0.54],
      [0.4505, 0.56],
      [0.7645, 0.56],
    ],
    [0.136, 0.2385, 0.6155]
  )
})

test('Paving stays in plan across a crossfall, a rotated bend and a rising bridge', () => {
  assert.ok(projectsOnGround([0, 0.041, 0], [3.81, 0.024, 0], [3.81, 0.024, 26]))
  assert.ok(projectsOnGround([8, 0.041, -41], [12, 0.024, -40], [15, 0.041, -70]))
  assert.ok(projectsOnGround([0, 0, -2], [0, 0, 2], [2, 0.4, 2]))
  assert.ok(!projectsOnGround([0, 0, 0], [4, 0, 0], [4, 6, 0]))
  assert.ok(!projectsOnGround([0, 0, 0], [0, 1, 4], [0, 6, 4]))
})
test('The brick lane and the stone footways keep their own continuous, finite texture coordinates', () => {
  type V = [number, number, number]
  const surfaces = new Map<string, number>()
  const kit = {
    at(_x: number, _y: number, _z: number, _yaw: number, paint: () => void) {
      paint()
    },
    box() {},
    cyl() {},
    ball() {},
    rod() {},
    sign() {},
    tri(a: V, b: V, c: V, material: string, uv?: Vec2[]) {
      // Planting sprays also emit triangles, with a solid tint and no map.
      if (material.startsWith('#')) return
      assert.ok(uv, material)
      assert.ok([...a, ...b, ...c, ...uv.flat()].every(Number.isFinite), material)
      const area = (b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])
      assert.ok(Math.abs(area) > 1e-8, material)
      const type = material.split(':')[0]
      surfaces.set(type, (surfaces.get(type) ?? 0) + Math.abs(area) * 0.5)
    },
  } as unknown as Kit
  shoppingStreets(kit)
  northPaving(kit)
  for (const [name, min] of [
    ['brindle', 880],
    ['york', 1200],
    ['herringbone', 400],
    ['flags', 1200],
    ['grate', 24],
    ['graniteFan', 350],
    ['perforated', 0.22], // the two trapezoidal covers at Rose Crescent
  ] as const) {
    assert.ok((surfaces.get(name) ?? 0) > min, name)
  }
})
