import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { city, type Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import nero from '../../client/src/three/blocks/w104589293'
import mill from '../../client/src/three/blocks/w129695128'
import { surveyHeight } from '../../client/src/geo/heights'
import { clearLanding } from '../../client/src/three/navigation'
import { shopBacking } from '../../client/src/three/blocks/shopBacking'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import iolla from '../../client/src/three/blocks/w1288648578'
import aesop from '../../client/src/three/blocks/w1288738592'
import fudge from '../../client/src/three/blocks/w134519862'
import alAmin from '../../client/src/three/blocks/w134995429'
import angel from '../../client/src/three/blocks/w680923107'
import cex from '../../client/src/three/blocks/w972910235'
import { buildingLevel, foundationLevel } from '../../client/src/three/foundations'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { cuts, toward } from '../../client/src/three/regional/fitzroySouthPlan'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { gaultRange, place } from '../../client/src/three/regional/romseyShopsPlan'
import { paintGrocerWall, paintSidneyGrocer } from '../../client/src/three/sidneyGrocer'
import { grocerEntry, grocerExit, grocerRow, grocerYaw } from '../../client/src/three/sidneyGrocerPlan'
import { supermarket } from '../../client/src/three/sidneySupermarket'
import { streetClear, yawOf } from '../../client/src/three/streetPlan'

// Shoot from the pavement to a point well inside the room and back. A painted
// window, a second lining or a gap in the façade all fail this check.
function sightlines(t: TestContext, paint: (k: Kit) => void) {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const k = new Kit()
  paint(k)
  const group = k.finish()
  group.updateMatrixWorld(true)
  t.after(() => disposeGroup(group))

  return (a: Vec2, b: Vec2, y: number, openAir = false) => {
    const eye = ([x, z]: Vec2) => new Vector3(x, y, z)
    const sight = (from: Vector3, to: Vector3) => {
      const direction = to.clone().sub(from)
      const ray = new Raycaster(from, direction.clone().normalize(), 0, direction.length())
      const hits = ray.intersectObject(group)
      const label = 'at ' + from.toArray().map(Math.round).join(', ')
      if (openAir) {
        assert.equal(hits.length, 0, 'shop fittings in the street ' + label)
        return
      }
      assert.ok(hits.length, 'missing glass ' + label)
      for (const { object } of hits)
        assert.ok(object instanceof Mesh && object.material.transparent, 'blocked view ' + label)
      return hits[0]
    }
    const outside = sight(eye(a), eye(b))
    const inside = sight(eye(b), eye(a))
    if (openAir) return
    assert.ok(outside && inside)
    assert.ok(
      outside.object === inside.object && outside.instanceId === inside.instanceId,
      'mismatched glazing at ' + a
    )
    assert.ok(outside.point.distanceTo(inside.point) < 0.05, 'separate panes on each side')
  }
}

const site = (id: string) => region.buildings.find((f) => f.id === id)!

const glazedShops: {
  shop: BuildingDetail
  // Distances along the signed elevation, measured from the left jamb
  // of the building rather than the centre of the shop.
  windows: number[]
  doors: number[]
  depth: number
}[] = [
  { shop: aesop, windows: [13.54, 13.93, 14.52, 15.54], doors: [12.57], depth: 1.4 },
  { shop: iolla, windows: [0.78, 1.08, 2.34, 5.45, 6.02, 7.46], doors: [3.88], depth: 1.8 },
  { shop: fudge, windows: [1.43, 3.25], doors: [2.38], depth: 0.69 },
  { shop: alAmin, windows: [2.83, 8.15, 9.17], doors: [4.572, 6.887], depth: 3 },
]

test('Angel Court retains its wall when exported without the adjoining Aesop shop', () => {
  const { from, to } = angel.shopOpening
  assert.equal(shopBacking(new Kit('building'), angel.shopOpening, from, to, 0, 10, '#987654'), false)
})

for (const { shop, windows, doors, depth } of glazedShops) {
  test(`${shop.name} shares each pane with the street and stays closed to walking and Blink`, (t) => {
    const { from, to } = shop.shopOpening!
    const { w, map } = axes(from, to)
    const [x, z] = map([w / 2, 0])
    const yaw = yawOf(from, to)
    const floor = buildingLevel(shop.id)
    const through = sightlines(t, (k) => {
      // Angel Court has its own copy of the wall behind No. 35.
      const models: BuildingDetail[] = shop === aesop ? [shop, angel] : [shop]
      for (const model of models) {
        const b = city.buildings.find((b) => b.id === model.id) ?? site(model.id)
        const a = b.points.find(([u, v]) => u === from[0] && v === from[1])!
        const end = b.points.find(([u, v]) => u === to[0] && v === to[1])!
        const h = model.eaves ?? surveyHeight(model.id)?.eaves ?? 10
        k.place(foundationLevel(b), () => {
          model.extra?.(k, b, h)
          k.at(x, 0, z, yaw, () => {
            assert.ok(shopBacking(k, model.shopOpening!, a, end, -0.12, h, '#987654'))
            model.facade?.(k, { a, b: end, x, z, w, h, yaw })
          })
        })
      }
    })
    for (const u of [...doors, ...windows]) through(map([u, -1]), map([u, depth]), floor + 1.68)
    for (const u of doors) {
      assert.ok(streetClear(...map([u, -0.75]), 0.33))
      assert.ok(!streetClear(...map([u, 0.45]), 0.33))
      assert.ok(!streetClear(...map([u, 0.45]), 0.12, true))
      for (const d of [0.6, 2, 4, 6, 8]) assert.ok(!clearLanding(map([u, d]), undefined, floor))
    }
  })
}

test('CeX and the two sides and corner of Caffè Nero look into their rooms through the same glazing', (t) => {
  const through = sightlines(t, (k) => {
    for (const model of [cex, nero]) {
      const s = site(model.id)
      k.place(foundationLevel(s), () => model.mass!(k, s))
    }
  })
  const shop = site(cex.id),
    cafe = site(nero.id)
  const [a, corner, b] = cafe.points.slice(8),
    [left, right] = cuts[nero.id][9]
  const entrance = axes(toward(corner, a, left), toward(corner, b, right))
  const edge = (p: Vec2[], i: number) => axes(p[i], p[i + 1])
  // The pavement at CeX is lower than the shared foundation. Look between the top two shelves.
  for (const [floor, front, height, positions] of [
    [shop, edge(shop.points, 0), 1.46, [1.34, 2.86, 4.38, 5.617, 6.567]],
    [shop, edge(shop.points, 0), 5.98, [1.06, 2.02, 2.98, 3.94, 4.9, 5.86, 6.82]],
    [cafe, edge(cafe.points, 8), 1.67, [18.375, 19.925, 21.475, 23.025]],
    [cafe, edge(cafe.points, 9), 1.67, [4.62, 5.64, 7.86]],
    [cafe, entrance, 1.67, [1.03, 2.48, 3.76]],
  ] as const)
    for (const s of positions) through(front.map([s, -1]), front.map([s, 3]), foundationLevel(floor) + height)
})

test('The café and salon on Mill Road have views into both shops from the pavement', (t) => {
  const s = site(mill.id)
  const through = sightlines(t, (k) => k.place(foundationLevel(s), () => mill.mass(k, s)))
  // Posters on a return wall must stop before the glass.
  through(place(gaultRange, [15, -0.95]), place(gaultRange, [26, -0.95]), gaultRange.level + 1.75, true)
  // Look above the small blackboard in the last pane.
  for (const u of [15.86, 17.2, 18.9, 20.8, 21.6, 23.1, 24.76])
    through(
      place(gaultRange, [u, -0.8]),
      place(gaultRange, [u, 3]),
      gaultRange.level + (u === 24.76 ? 2 : 1.75)
    )
})

test('The main supermarket entrance, checkout windows and corner exit share the street glazing', (t) => {
  const level = buildingLevel('w13864475'),
    corner = buildingLevel('w166139209')
  const through = sightlines(t, (k) => {
    k.place(level, () => paintSidneyGrocer(k))
    for (const id of ['w166139209', 'w13864475']) {
      const points = city.buildings.find((f) => f.id === id)!.points
      k.place(buildingLevel(id), () =>
        points.forEach((a, i) => {
          const b = points[(i + points.length - 1) % points.length]
          k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
            paintGrocerWall(k, id, a, b, -0.15, 11.65, '#eadcca')
          )
        })
      )
    }
  })
  through([160.6, -349.15], [155.97, -346.18], level + 1.6)
  through([166.43, -340.06], [161.8, -337.09], level + 1.6)
  through([162.25, -346.58], [156.36, -342.8], level + 1.6)
  through([169.13, -335.85], [165.6, -333.58], corner + 1.6)
  through([164.7, -329.8], [162.62, -333.04], corner + 1.6)
  // The decal covers the middle of the single diagonal leaf.
  const {
    centre: [x, z],
    yaw,
  } = grocerExit
  const at = (d: number): Vec2 => [x + Math.sin(yaw) * d, z + Math.cos(yaw) * d]
  through(at(1.5), at(-1.8), corner + 1.918)
})

test('The corner checkout room screens the groceries but leaves a route around the wall', (t) => {
  const k = new Kit()
  supermarket(k)
  const group = k.finish()
  group.updateMatrixWorld(true)
  t.after(() => disposeGroup(group))
  // Test the room alone so neither a poster nor a closed gate can mask
  // a missing wall. Include oblique views through the back of the queue.
  const windows = [
    [-4.51, 0.9],
    [-3.3, 0.17],
    [-0.2, 0.1],
    ...[1.8, 3, 6, 8.1, 9.8, 10.7].map((d) => [-4.81, d]),
  ]
  for (const [x, d] of windows) {
    for (const [shelf, depth] of [
      [2.09, 12],
      [2.98, 7],
      [3.45, 10.3],
      [14.92, 3],
      [18.9, 11],
    ]) {
      for (const height of [0.76, 1.68, 2.26]) {
        const start = new Vector3(x, height, -d)
        const dir = new Vector3(shelf, height, -depth).sub(start).normalize()
        const hits = new Raycaster(start, dir).intersectObject(group)
        assert.ok(
          hits.some(
            ({ object, point }) =>
              object instanceof Mesh && !object.material.transparent && point.x < 1.82 && point.x > -0.1
          ),
          'exposed aisle from ' + [x, d, height, shelf, depth]
        )
      }
    }
  }
  const path = [
    [-2.52, 2],
    [-2.52, 9.8],
    [0.85, 9.8],
    [0.85, 5.78],
    [5.12, 5.78],
  ]
  for (let i = 1; i < path.length; i++) {
    const [x, d] = path[i - 1],
      [u, v] = path[i]
    const dir = new Vector3(u - x, 0, d - v)
    const ray = new Raycaster(new Vector3(x, 1.14, -d), dir.clone().normalize(), 0, dir.length())
    assert.equal(ray.intersectObject(group).length, 0)
  }
})

test('All six closed shop doors admit a pavement approach and stop both player and camera', () => {
  const { jamb, right, depth } = grocerEntry
  const entry = axes(...grocerRow).map([(jamb + right) / 2, depth])
  for (const [shop, [x, z], yaw] of [
    ['Sidney Street entrance', entry, grocerYaw],
    ['Green Street exit', grocerExit.centre, grocerExit.yaw],
    ['CeX', [853.48, -309.66], 0.04288],
    ['Caffè Nero', [877.64, -297.244], -2.177],
    ['Relevant', [1988.03, 763.238], 3.082],
    ['Salon 262', [1993.366, 763.556], 3.082],
  ] as const) {
    const at = (d: number): Vec2 => [x + Math.sin(yaw) * d, z + Math.cos(yaw) * d]
    assert.ok(streetClear(...at(0.65), 0.33), shop + ' approach')
    assert.ok(!streetClear(...at(-0.45), 0.33), shop + ' player')
    assert.ok(!streetClear(...at(-0.45), 0.12, true), shop + ' camera')
  }
})
