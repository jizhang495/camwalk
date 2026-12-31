import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import { DataTexture, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { city, type Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import nero from '../../client/src/three/blocks/w104589293'
import mill from '../../client/src/three/blocks/w129695128'
import { surveyHeight } from '../../client/src/geo/heights'
import { clearLanding } from '../../client/src/three/navigation'
import { shopBacking, type ShopOpening } from '../../client/src/three/blocks/shopBacking'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import satchel from '../../client/src/three/blocks/w119881004'
import marketStreet from '../../client/src/three/blocks/w1211951046'
import iolla from '../../client/src/three/blocks/w1288648578'
import amorino from '../../client/src/three/blocks/w1288730354'
import aesop from '../../client/src/three/blocks/w1288738592'
import fudge from '../../client/src/three/blocks/w134519862'
import spalding from '../../client/src/three/blocks/w134519982'
import alAmin from '../../client/src/three/blocks/w134995429'
import shopkeepersDaughter from '../../client/src/three/blocks/w1410529028'
import angel from '../../client/src/three/blocks/w680923107'
import indigo from '../../client/src/three/blocks/w1095394772'
import lui from '../../client/src/three/blocks/w149032876'
import david from '../../client/src/three/blocks/r2196957'
import { indigoFront, indigoBoard, indigoTable } from '../../client/src/three/blocks/indigoPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import cex from '../../client/src/three/blocks/w972910235'
import { buildingLevel, foundationLevel, wallFooting } from '../../client/src/three/foundations'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { cuts, toward } from '../../client/src/three/regional/fitzroySouthPlan'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { gaultRange, place } from '../../client/src/three/regional/romseyShopsPlan'
import { paintGrocerWall, paintSidneyGrocer } from '../../client/src/three/sidneyGrocer'
import { grocerEntry, grocerExit, grocerRow, grocerYaw } from '../../client/src/three/sidneyGrocerPlan'
import { supermarket } from '../../client/src/three/sidneySupermarket'
import { coveredWalk, walks } from '../../client/src/three/coveredWalks'
import { waterstonesFront, waterstonesOpenings, waterstonesWall } from '../../client/src/three/WaterstonesFront'
import { trinity27 } from '../../client/src/three/trinity27'
import { trinityOpenings } from '../../client/src/three/trinityOpenings'
import { outfitters } from '../../client/src/three/trinityOutfitters'
import { streetClear, yawOf } from '../../client/src/three/streetPlan'
import lionYard from '../../client/src/three/blocks/w40937938'
import { gates } from '../../client/src/three/grandArcade/portals'
import { walkHeight } from '../../client/src/three/walkHeight'
import { elevation } from './frontageSurvey'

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

  return (a: Vec2, b: Vec2, y: number, expected: 'glass' | 'clear' | 'solid' = 'glass') => {
    const eye = ([x, z]: Vec2) => new Vector3(x, y, z)
    const sight = (from: Vector3, to: Vector3) => {
      const direction = to.clone().sub(from)
      const ray = new Raycaster(from, direction.clone().normalize(), 0, direction.length())
      const hits = ray.intersectObject(group)
      const label = 'at ' + from.toArray().map(Math.round).join(', ')
      if (expected === 'clear') {
        assert.equal(hits.length, 0, 'shop fittings in the street ' + label)
        return
      }
      if (expected === 'solid') {
        assert.ok(
          hits.some(({ object }) => object instanceof Mesh && !object.material.transparent),
          'gap under shopfront ' + label
        )
        return
      }
      assert.ok(hits.length, 'missing glass ' + label)
      for (const { object } of hits)
        assert.ok(object instanceof Mesh && object.material.transparent, 'blocked view ' + label)
      return hits[0]
    }
    const outside = sight(eye(a), eye(b))
    if (expected === 'solid') return
    const inside = sight(eye(b), eye(a))
    if (expected === 'clear') return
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
  sharedWall?: BuildingDetail
  // Distances along the signed elevation, measured from the left jamb
  // of the building rather than the centre of the shop.
  windows: number[]
  doors: number[]
  depth: number
  eye?: number
}[] = [
  // Rohan, Up & Running and Aesop share this wall with Angel Court.
  {
    shop: aesop,
    sharedWall: angel,
    windows: [3.079, 7.809, 13.54, 13.93, 14.52, 15.54],
    doors: [5.442, 10.713, 12.57],
    depth: 1.4,
  },
  // Look above the cookie trays and between the phone shelves at nos. 19–22.
  {
    shop: marketStreet,
    windows: [2.31, 6.86, 10.62, 12.96, 16.03, 20.21],
    doors: [4.06, 11.78, 17.98],
    depth: 2.25,
    eye: 1.55,
  },
  // The plant shop at 7 Peas Hill sits inside both mapped footprints.
  {
    shop: shopkeepersDaughter,
    sharedWall: spalding,
    windows: [1.12, 4.03],
    doors: [3.08],
    depth: 2.7,
    eye: 1.81,
  },
  { shop: iolla, windows: [0.78, 1.08, 2.34, 5.45, 6.02, 7.46], doors: [3.88], depth: 1.8 },
  { shop: fudge, windows: [1.43, 3.25], doors: [2.38], depth: 0.69 },
  { shop: alAmin, windows: [2.83, 8.15, 9.17], doors: [4.572, 6.887], depth: 3 },
  // Look over the books and through the paired sash. The timber door is solid.
  { shop: david, windows: [1.532, 6.078, 6.778], doors: [4.037], depth: 1.1, eye: 2.062 },
  { shop: indigo, windows: [0.94, 1.326], doors: [2.973], depth: 0.914 },
  { shop: lui, windows: [1.663, 6.841], doors: [4.74], depth: 0.715 },
]

test('Indigo’s pavement furniture leaves the entrance and passage clear', () => {
  const front = frameOf(...indigoFront)
  for (const { x, z } of [indigoTable, indigoBoard]) assert.ok(!streetClear(...front(x, z), 0.12))
  for (let i = -8; i <= 8; i++) assert.ok(streetClear(...front(i / 4, 1.35), 0.33))
  for (const d of [0.6, 0.9, 1.25]) assert.ok(streetClear(...front(1.147, d), 0.33))
})

test('Rohan hangs coats behind its window and leaves the recessed doorway clear', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const k = new Kit()
  outfitters(k)
  const room = k.finish()
  t.after(() => disposeGroup(room))
  room.updateMatrixWorld(true)
  // The former flat case had two rails across the entrance. Test the
  // assembled stock in shop coordinates, including its nested rotations.
  const hits = (x: number, y: number) =>
    new Raycaster(new Vector3(x, y, 1), new Vector3(0, 0, -1), 0, 3).intersectObject(room)
  for (const x of [0.6, 1.1, 1.6]) {
    const rail = hits(x, 1.97)
    assert.ok(rail.length && rail[0].point.z < 0.245)
    assert.ok(hits(x, 1.5).every(({ point }) => point.z < 0.245))
  }
  for (const x of [5.3, 5.7, 6.1]) {
    for (const y of [0.6, 1.7, 2.27]) assert.equal(hits(x, y).length, 0)
  }
})

test('Angel Court retains its wall when exported without the adjoining Trinity Street shops', () => {
  const { from, to } = angel.shopOpenings[0]
  assert.equal(shopBacking(new Kit('building'), angel.shopOpenings, from, to, 0, 10, '#987654'), false)
})

test('Jigsaw’s glazed entrances clear both copies of the Angel Court wall', (t) => {
  const id = 'w1288738591'
  const openings = trinityOpenings[id]
  const [{ from, to }] = openings
  const { w, map } = axes(from, to)
  const [x, z] = map([w / 2, 0])
  const yaw = yawOf(from, to)
  const floor = buildingLevel(id)
  const through = sightlines(t, (k) => {
    k.at(x, floor, z, yaw, () => assert.ok(shopBacking(k, openings, from, to, 0, 10, '#987654')))
    k.at(x, buildingLevel(angel.id), z, yaw, () => {
      assert.ok(shopBacking(k, angel.shopOpenings, from, to, 0, 10, '#987654'))
    })
    k.at(from[0], floor, from[1], yaw, () => trinity27(k, w, surveyHeight(id)!.eaves))
  })
  // Two recessed glazed leaves, with a display in between.
  for (const u of [3.27, 5.18, 6.65]) through(map([u, -1.5]), map([u, 1.2]), floor + 1.64)
  assert.ok(!clearLanding(map([3.27, 2]), undefined, floor))
})

test('Waterstones has a shared window through the lower wall and leaves Hobson’s Passage clear', (t) => {
  const id = 'w135595983'
  const { mouth, exit } = walks[id]
  const [from, to] = waterstonesWall
  const { w, map } = axes(from, to)
  const floor = buildingLevel(id)
  const through = sightlines(t, (k) => {
    k.place(floor, () => {
      coveredWalk(k, id, '#987654', waterstonesOpenings)
      k.at(from[0], 0, from[1], yawOf(from, to), () => waterstonesFront(k, w))
    })
  })
  through(map([4.73, -1.3]), map([4.73, 1.6]), floor + 1.42)
  through(mouth, exit, floor + 1.6, 'clear')
  assert.ok(streetClear((mouth[0] + exit[0]) / 2, (mouth[1] + exit[1]) / 2, 0.33))
})

test('Amorino closes its glazed door beside the unobstructed Market Passage', (t) => {
  const { id, shopOpenings } = amorino
  const site = city.buildings.find((b) => b.id === id)!
  const { mouth, exit } = walks[id]
  // The shop sits against the shortened lower wall, while its elevation
  // spans both the room and the passage beneath the upper storey.
  const a = site.points[6],
    b = site.points[4]
  const { w, map } = axes(a, b)
  const [x, z] = map([w / 2, 0])
  const yaw = yawOf(a, b)
  const h = surveyHeight(id)!.eaves
  const floor = buildingLevel(id)
  const through = sightlines(t, (k) => {
    k.place(floor, () => {
      coveredWalk(k, id, amorino.wall, shopOpenings)
      amorino.extra(k, site, h)
      k.at(x, 0, z, yaw, () => assert.ok(amorino.facade(k, { a, b, w, h, x, z, yaw })))
    })
  })
  // Left door and the nearer of the two lights above the ice cream counter.
  for (const u of [4, 5.63]) through(map([u, -1]), map([u, 2.2]), floor + 1.84)
  through(mouth, exit, floor + 1.6, 'clear')
  assert.ok(streetClear(...map([1.15, 2]), 0.33))
  assert.ok(streetClear(...map([4, -0.75]), 0.33))
  assert.ok(!streetClear(...map([4, 0.45]), 0.33))
  assert.ok(!streetClear(...map([4, 0.45]), 0.12, true))
  assert.ok(!clearLanding(map([4, 2]), undefined, floor))
})

test('Cambridge Satchel’s three windows and double doors stay glazed and meet the sloping pavement', (t) => {
  const { id, shopOpenings, eaves: h } = satchel
  const floor = buildingLevel(id)
  // Two surveyed wall segments support one straight run of joinery.
  const { points } = city.buildings.find((site) => site.id === id)!
  const [a, joint, b] = [points[6], points[7], points[0]]
  const { w, map } = axes(a, b)
  const [x, z] = map([w / 2, 0])
  const yaw = yawOf(a, b)
  const through = sightlines(t, (k) => {
    k.place(floor, () => {
      for (const [from, to] of [
        [a, joint],
        [joint, b],
      ]) {
        const base = wallFooting(from, to, floor, 0)
        k.at((from[0] + to[0]) / 2, 0, (from[1] + to[1]) / 2, yawOf(from, to), () => {
          assert.ok(shopBacking(k, shopOpenings, from, to, base, h, satchel.wall))
        })
      }
      k.at(x, 0, z, yaw, () => assert.ok(satchel.facade(k, { a, b, w, h, x, z, yaw })))
    })
  })
  const bays = [1.04, 2.51, 3.99]
  const leaves = [5.39, 6.16]
  // Look to the side of the suspended bags and balls.
  for (const u of bays) through(map([u + 0.33, -1]), map([u + 0.33, 0.42]), floor + 1.43)
  for (const u of leaves) {
    through(map([u, -1]), map([u, 1]), floor + 1.43)
    assert.ok(streetClear(...map([u, -0.75]), 0.33))
    assert.ok(!streetClear(...map([u, 0.45]), 0.33))
    assert.ok(!streetClear(...map([u, 0.45]), 0.12, true))
    assert.ok(!clearLanding(map([u, 1]), undefined, floor))
  }
  // A level sill must still reach the sloping pavement, including at the door.
  for (const u of [...bays, ...leaves]) {
    const grade = terrainHeight(...map([u, -0.3]))
    through(map([u, -0.75]), map([u, 0.15]), grade + 0.02, 'solid')
  }
})

test('Two shops on one wall retain their dividing pier and separate lintels', (t) => {
  const from: Vec2 = [-5, 0],
    to: Vec2 = [5, 0]
  // Specify the right tenant first, as on the overlapping Bene’t Street wall.
  const openings: ShopOpening[] = [
    { from, to, span: [0.6, 0.9], head: 2.6 },
    { from, to, span: [0.1, 0.4], head: 3.1, districtOnly: true },
  ]
  for (const scope of ['district', 'building'] as const) {
    const k = new Kit(scope)
    assert.ok(shopBacking(k, openings, from, to, 0, 8, '#987654'))
    const wall = k.finish()
    t.after(() => disposeGroup(wall))
    wall.updateMatrixWorld(true)
    const solid = (x: number, h: number) =>
      new Raycaster(new Vector3(x, h, 1), new Vector3(0, 0, -1), 0, 2).intersectObject(wall).length > 0
    assert.ok(solid(-4.5, 1.6) && solid(0, 1.6) && solid(4.5, 1.6))
    assert.equal(solid(2, 1.6), false)
    assert.ok(solid(2, 2.9))
    assert.equal(solid(-2, 2.9), scope === 'building')
    assert.ok(solid(-2, 3.2))
  }
})

for (const { shop, sharedWall, windows, doors, depth, eye = 1.68 } of glazedShops) {
  test(`${shop.name} shares each pane with the street and stays closed to walking and Blink`, (t) => {
    const { from, to } = shop.shopOpenings![0]
    const { w, map } = axes(from, to)
    const [x, z] = map([w / 2, 0])
    const yaw = yawOf(from, to)
    const floor = buildingLevel(shop.id)
    const through = sightlines(t, (k) => {
      const models = sharedWall ? [shop, sharedWall] : [shop]
      for (const model of models) {
        const b = city.buildings.find((b) => b.id === model.id) ?? site(model.id)
        const a = b.points.find(([u, v]) => u === from[0] && v === from[1])!
        const end = b.points.find(([u, v]) => u === to[0] && v === to[1])!
        const h = model.eaves ?? surveyHeight(model.id)?.eaves ?? 10
        k.place(foundationLevel(b), () => {
          model.extra?.(k, b, h)
          k.at(x, 0, z, yaw, () => {
            assert.ok(shopBacking(k, model.shopOpenings!, a, end, -0.12, h, '#987654'))
            model.facade?.(k, { a, b: end, x, z, w, h, yaw })
          })
        })
      }
    })
    const panes = shop === david ? windows : [...doors, ...windows]
    for (const u of panes) through(map([u, -1]), map([u, depth]), floor + eye)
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
  through(place(gaultRange, [15, -0.95]), place(gaultRange, [26, -0.95]), gaultRange.level + 1.75, 'clear')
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

test('The three Tesco bays share one room beside the open Lion Yard passage', (t) => {
  const { id, shopOpenings } = lionYard
  const site = city.buildings.find((b) => b.id === id)!
  const h = surveyHeight(id)!.eaves
  const { face, level, at } = elevation(id, 25, 23, h)
  const through = sightlines(t, (k) => {
    k.place(level, () => {
      // The continuous west frontage spans two separate backing walls.
      for (const i of [25, 24]) {
        const { a, b, x, z, yaw } = elevation(id, i, i - 1).face
        k.at(x, 0, z, yaw, () => {
          assert.ok(shopBacking(k, shopOpenings, a, b, wallFooting(a, b, level, 0), h, '#ccc'))
        })
      }
      k.at(face.x, 0, face.z, face.yaw, () => assert.ok(lionYard.facade(k, face)))
      lionYard.extra(k, site, h)
    })
  })
  // The entrance sits half a bay right of centre. Look above the tills.
  const door = face.w / 16
  const floor = walkHeight(...at(door, 0.45))
  for (const u of [door - 5, door + 0.55, door + 5]) through(at(u, 1), at(u, -1.5), floor + 1.68)
  through(at(door - 5, -1.2), at(door + 5, -1.2), floor + 2.1, 'clear')
  through(at(door, -1.5), at(door, -18), floor + 1.68, 'solid')
  assert.ok(streetClear(...at(door, 1)))
  assert.ok(!streetClear(...at(door, -0.6)))
  assert.ok(!streetClear(...at(door, -0.6), 0.12, true))

  const { x, z, y, c, s } = gates.pettyCury
  const passage = (d: number): Vec2 => [x + d * s, z + d * c]
  through(passage(2), passage(-4), y + 1.68, 'clear')
  for (const d of [-4, -2, 0, 2]) assert.ok(streetClear(...passage(d)))
})
