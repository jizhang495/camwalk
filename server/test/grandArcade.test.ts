import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  DataTexture,
  InstancedMesh,
  Mesh,
  PerspectiveCamera,
  Raycaster,
  Texture,
  TextureLoader,
  Vector3,
} from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh'
import { city, type Vec2 } from '../../client/src/geo'
import { surveyHeight } from '../../client/src/geo/heights'
import {
  arcadeFloor,
  arcadePoint,
  bridgeSoffit,
  bridgeStart,
  doorHalf,
  doorScreenWidth,
  hallEnd,
  hallHalf,
  hallPoint,
  hallSpring,
  hallStart,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import annex from '../../client/src/three/blocks/w1212210958'
import arcade from '../../client/src/three/blocks/w273015950'
import yard from '../../client/src/three/blocks/w40937938'
import johnLewis from '../../client/src/three/blocks/w40937939'
import { foundationLevel } from '../../client/src/three/foundations'
import {
  afterArcade,
  arcadeArrival,
  arcadeDrawn,
  prepareArcade,
} from '../../client/src/three/grandArcade/arrival'
import { arcadeSections, arcadeSigns } from '../../client/src/three/grandArcade/interior'
import { jlHeights, jlLift } from '../../client/src/three/grandArcade/jlPlan'
import {
  jlStreetEntrances,
  jlStreetPoint,
  jlStreetSections,
} from '../../client/src/three/grandArcade/jlStreetPlan'
import { first, second } from '../../client/src/three/grandArcade/levels'
import { mallFar, mallNear, rise, southWall } from '../../client/src/three/grandArcade/plan'
import { arcadeWallSegments } from '../../client/src/three/grandArcade/portals'
import { arcadeView, sightlines } from '../../client/src/three/grandArcade/sightlines'
import { libraryFloor } from '../../client/src/three/grandArcade/upperYard'
import { beginBuild, build, disposeGroup, rigid } from '../../client/src/three/kit'
import { length, nearest, yawOf } from '../../client/src/three/roadPlan'

test('Oblique Grand Arcade lettering returns on approach, zoom and stereo views', (t) => {
  const model = build((k) => k.sign(4, 0, -50, 2, 0.5, 'Shop', 'transparent', '#fff', -Math.PI / 2))
  t.after(() => disposeGroup(model))
  const sign = model.children.find((mesh) => mesh.userData.sign)!
  const paint = arcadeSigns(model)
  const camera = new PerspectiveCamera(75, 1100 / 650, 0.08, 310)
  function visible(z: number, zoom = 1, stereo = false) {
    camera.position.z = z
    camera.zoom = zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    paint(camera, stereo, 650)
    return sign.visible
  }
  assert.equal(visible(0), false)
  assert.equal(visible(0, 4), true)
  assert.equal(visible(0), false)
  assert.equal(visible(0, 1, true), true)
  assert.equal(visible(-32), true)
  camera.position.x = 5
  assert.equal(visible(-32), false, 'Back of the sign')
})

test('The arcade prepares each turn and preserves views through the open link and both Fisher entrances', () => {
  const through = sightlines()
  const camera = new PerspectiveCamera(66, 1.5, 0.08, 310)
  function look(x: number, s: number, targetX: number, targetS: number) {
    const [u, v] = hallPoint(x, s)
    const [a, b] = hallPoint(targetX, targetS)
    camera.position.set(u, arcadeFloor + rise(x, s) + 1.6, v)
    camera.lookAt(a, camera.position.y, b)
    camera.updateMatrixWorld()
    return through(x, s, camera)
  }
  const entrance = look(0, 10, 0, 64)
  assert.deepEqual([...entrance.visible], ['hall', 'court'])
  assert.ok(!entrance.prepare.has('church'))
  assert.ok(look(0, 75, 50, 94).visible.has('mall'))
  const facingOut = look(58, 97, 15, 89)
  assert.ok(facingOut.prepare.has('yard'))
  assert.ok(!facingOut.visible.has('yard'))
  for (const x of [68, 71.99, 72, 72.01, 73.5, 76]) {
    const { visible } = look(x, 99.75, 94, 99.75)
    assert.ok(visible.has('yard'), 'Towards Lion Yard from ' + x)
    assert.ok(look(x, 99.75, 12, 87).visible.has('mall'), 'Towards Grand Arcade from ' + x)
  }
  // At the external landing either opening can be at the edge of the view.
  const fisher = look(90, 133, 88, 127)
  assert.ok(fisher.visible.has('north') && fisher.visible.has('yard'))
  assert.ok(look(165, 107.5, 102, 107.5).visible.has('yard'))
  assert.ok(look(98.6, 47, 98.6, 102).visible.has('yard'))
  assert.ok(through(103, 107).visible.has('petty'), 'Stereo view')
})

test('John Lewis keeps the next department in view from its bridges, street doors and escalators', () => {
  const view = arcadeView()
  for (const [floor, base] of [
    ['ground', 0],
    ['first', first],
    ['second', second],
  ] as const) {
    const eye = base + 1.68
    const outside = base ? view(2, 62.2, eye) : view(-4, 79, eye)
    assert.ok(outside.visible.has('approaches') && outside.prepare.has(floor), floor + ' entrance')
    const inside = base ? view(-16, 62.2, eye) : view(-15.5, 77.5, eye)
    assert.ok(inside.visible.has(floor) && inside.visible.has(base ? 'hall' : 'court'), floor + ' return')
    // The open passage is visible from 39 m down the east aisle.
    assert.ok(view(-19, 18, eye).visible.has('approaches'), floor + ' east aisle')
  }
  for (const e of jlStreetEntrances) {
    const { visible } = view(e.x, e.s, e.base + 1.68)
    assert.ok(visible.has('street') && visible.has('store') && visible.has('ground'), e.id)
  }
  assert.ok(view(-61, 50, 1.68).visible.has('street'), 'Looking back towards Downing Street')
  const { visible, prepare } = view(-50.5, 31, first / 2 + 1.68)
  assert.ok(visible.has('ground') && visible.has('first'), 'Both landings halfway up')
  assert.ok(prepare.has('second') && !visible.has('third'), 'Prepare the next flight')
})

test('Only a complete indoor frame can reveal the landing on a stacked map pin', () => {
  const camera = new PerspectiveCamera()
  const [x, z] = hallPoint(-30, 28)
  const p = { x, z, y: arcadeFloor + jlHeights[0] }
  const inked: string[] = []
  prepareArcade(camera, p)
  assert.equal(arcadeArrival(camera)?.y, p.y)
  // On a cold arrival the street is ready before the indoor shell.
  afterArcade(camera, p, () => inked.push('LG'))()
  assert.equal(inked.length, 0)
  arcadeDrawn(camera)
  assert.deepEqual(inked, ['LG'])
  // On the return the visible shell can precede the city's final draw.
  p.y = arcadeFloor + jlHeights[4]
  const present = afterArcade(camera, p, () => inked.push('3'))
  assert.equal(arcadeArrival(camera)?.y, p.y)
  arcadeDrawn(camera)
  assert.deepEqual(inked, ['LG'])
  present()
  afterArcade(camera, { x: 0, y: 0, z: 0 }, () => inked.push('street'))()
  assert.deepEqual(inked, ['LG', '3', 'street'])
})

function arcadeModel(t: TestContext) {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const blocks: BuildingDetail[] = [arcade, yard, johnLewis, annex]
  const [downing] = jlStreetEntrances
  const door = hallPoint(downing.x, downing.s)
  const model = build((k) => {
    for (const block of blocks) {
      const site = city.buildings.find((b) => b.id === block.id)!
      const level = foundationLevel(site)
      const h = surveyHeight(site.id)!.eaves
      rigid(k, level, () => {
        if (block.mass?.(k, site)) return
        block.extra?.(k, site, h)
        // Include both copies of each party wall, including the masonry
        // between stacked openings. All three outer rings face inwards.
        const { points } = block.shell?.(site) ?? site
        for (const [i, b] of points.entries()) {
          const a = points[(i + 1) % points.length]
          arcadeWallSegments(site.id, a, b, (a, b, base, top = h) => {
            k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
              k.box(0, (base + top) / 2 - 0.04, -0.105, length(a, b) + 0.035, top - base + 0.08, 0.21, '#ccc')
            )
          })
          if (block === johnLewis && nearest(...door, a, b) < 0.01) {
            const x = (a[0] + b[0]) / 2,
              z = (a[1] + b[1]) / 2,
              yaw = yawOf(a, b)
            k.at(x, 0, z, yaw, () => johnLewis.facade(k, { a, b, w: length(a, b), h, x, z, yaw }))
          }
        }
      })
    }
  })
  t.after(() => disposeGroup(model))
  model.add(beginBuild(arcadeSections)(Infinity)!)
  model.updateMatrixWorld()
  // Index the large, merged surfaces once for the whole survey. Keep
  // instance picking and shared geometries untouched.
  model.traverse((mesh) => {
    if (!(mesh instanceof Mesh) || mesh instanceof InstancedMesh) return
    const g = mesh.geometry
    if (g.userData.shared || g.attributes.position.count < 512) return
    g.boundsTree ??= new MeshBVH(g)
    mesh.raycast = acceleratedRaycast
  })
  return model
}

test('Grand Arcade, Lion Yard and John Lewis keep clear passages and glazed shopfronts', async (t) => {
  const model = arcadeModel(t)
  const at = ([x, z]: Vec2, y: number) => new Vector3(x, arcadeFloor + y, z)
  const ray = new Raycaster()
  ray.firstHitOnly = true
  function distance(from: Vector3, to: Vector3) {
    ray.set(from, to.clone().sub(from).normalize())
    ray.far = from.distanceTo(to) + 1.2
    return ray.intersectObject(model)[0]?.distance ?? Infinity
  }
  function open(a: Vector3, b: Vector3, label: string) {
    const span = a.distanceTo(b)
    assert.ok(distance(a, b) > span && distance(b, a) > span, 'Obstructed ' + label)
  }
  const eyeAt = (x: number, s: number, base = rise(x, s)) => at(hallPoint(x, s), base + 1.68)
  function paving(x: number, s: number, base = rise(x, s)) {
    const drop = distance(eyeAt(x, s, base), at(hallPoint(x, s), base))
    assert.ok(Math.abs(drop - 1.68) < 0.025, 'Paving at ' + [x, s, base] + ', drop ' + drop)
  }
  function headroom(x: number, s: number, base: number, min: number, max: number) {
    const head = distance(eyeAt(x, s, base), at(hallPoint(x, s), base + max)) + 1.68
    assert.ok(head > min && head < max, 'Ceiling at ' + [x, s, base] + ', height ' + head)
  }
  function storey(x: number, s: number, base: number, min: number, max: number) {
    paving(x, s, base)
    headroom(x, s, base, min, max)
  }
  function aisle(x: number, s: number, u: number, t: number, base?: number) {
    open(eyeAt(x, s, base), eyeAt(u, t, base), 'aisle from ' + [x, s, base] + ' to ' + [u, t])
  }

  await t.test('St Andrew’s Street entrance and hall', () => {
    // A solid collision check alone would miss a backdrop across the opening.
    for (const side of [-1, 1]) {
      const u = side * (doorHalf + doorScreenWidth / 2)
      const pane = distance(at(arcadePoint(u, 0), 1.68), at(arcadePoint(u, -lobbyDepth), 1.68))
      assert.ok(Math.abs(pane - lobbyDepth) < 0.15, 'Missing sidelight at ' + u)
    }
    for (const y of [0.55, 1.68, 2.72]) {
      // Only the moving leaves may project into the covered recess.
      for (const depth of [0.3, 1.6])
        open(
          at(arcadePoint(-3, depth - lobbyDepth), y),
          at(arcadePoint(3, depth - lobbyDepth), y),
          'across the recess at ' + [depth, y]
        )
      for (const side of [-1, 0, 1]) {
        const street = at(arcadePoint(side * 1.45, 1), y)
        const inside = at(hallPoint(-1, hallStart + 1), y)
        open(street, inside, 'entrance at ' + [side, y])
        const start = at(hallPoint(side * 0.38, hallStart + 1), y)
        const end = at(hallPoint(side * 0.38, hallEnd + 1), y)
        open(start, end, 'walk under the first bridges at ' + [side, y])
      }
    }

    // Measure the fixed panes beside the Bubbleology and Krispy Kreme doors.
    for (const s of [14.1, 26.1, 44.8, 56.2, bridgeStart + 0.6]) {
      if (s > bridgeStart) storey(0.13, s, 0, bridgeSoffit - 0.1, bridgeSoffit + 0.1)
      else storey(0.13, s, 0, hallSpring - 0.3, hallSpring + 1.9)
      for (const side of [-1, 1])
        for (const y of s < bridgeStart ? [1.68, 7.5] : [1.68]) {
          const width = distance(at(hallPoint(0, s), y), at(hallPoint(side * hallHalf, s), y))
          assert.ok(width > hallHalf - 0.3 && width < hallHalf + 1.1, 'Shop or gallery at ' + [side, s, y])
        }
    }

    // Looking back at the thin joint between the mat and the first tile
    // must reveal the grout bed, even with the terrain falling away below.
    const eye = at(hallPoint(-0.21, hallStart + 0.51), 1.68)
    const joint = at(hallPoint(-0.015, hallStart + 0.0006), 0)
    const gap = distance(eye, joint) - eye.distanceTo(joint)
    assert.ok(gap >= 0 && gap < 0.01, 'Unbacked mat joint at the turn into the hall')
  })

  await t.test('Ground floor links and street exits', () => {
    // Look both ways through the turns, including the short link under the
    // shared wall and the ends of the four passages out to the street.
    for (const [x, s, u, t] of [
      [-8.7, 85, -8.7, 97], // South lifts
      [10, 87, 17, 87], // Court to main mall
      [70, 101, 70, 112], // North lifts
      [71.5, 131.7, 87.5, 131.7], // Fisher Square from Grand Arcade
      [67, 99.725, 79, 99.725], // Grand Arcade to Lion Yard
      [98.5, 96, 98.5, 49], // Church Walk
      [108, 107.5, 160, 107.5], // Petty Cury
      [97.5, 107, 97.5, 126], // Fisher Square from Lion Yard
      [97.5, 125.5, 91.5, 125.5],
      [91.5, 125.5, 91.5, 130],
    ])
      aisle(x, s, u, t)

    // Sample the grout beds where separate painters meet, plus each of the
    // sloping surfaces. The town terrain can be metres below the paving.
    for (const [x, s] of [
      [0, hallEnd],
      [-8.7, southWall(-8.7)],
      [12, 87],
      [70, mallFar(70)],
      [81, 131.7],
      [72, 99.725],
      [73.5, 99.725],
      [82, 99.725],
      [98.5, 92.75],
      [98.5, 56],
      [112.75, 107.5],
      [143, 107.5],
      [97.5, 110.4],
      [91.5, 126.5],
    ])
      paving(x, s)

    // Cross sections use the planned half-width and allow for recessed
    // glazing. A missing shop must not pass by hitting the shell behind it.
    const middle = (mallFar(36) + mallNear(36)) / 2
    for (const [x, s, dx, ds] of [
      [-8.8, 92.3, 1.85, 0], // Before the South stair landing
      [36, middle, 0, mallFar(36) - middle],
      [70.35, 124, 1.4, 0], // Beyond the open escalator well
      [72.75, 99.725, 0, 3],
      [82, 99.75, 0, 5.75],
      [98.625, 71, 2.625, 0], // Beside the eurochange entrance
      [137.8, 107.575, 0, 2.825], // Facing fixed glass at MINISO and O2
      [97.5, 119, 3.5, 0],
    ]) {
      const from = eyeAt(x, s)
      for (const side of [-1, 1]) {
        const width = distance(from, eyeAt(x + side * dx, s + side * ds))
        const recess = width - Math.hypot(dx, ds)
        assert.ok(recess > -0.4 && recess < 1.1, 'Wall at ' + [x, s, side] + ', recess ' + recess)
      }
    }
    // Look up from clear floor, under the crossings and at each street mouth.
    for (const [x, s, min, max] of [
      [0, 77, 16, 18],
      [14, 87, 4.4, 4.7],
      [36, middle, 14, 16.5],
      [70, 100, 4.4, 4.7],
      [-9.1, 94.5, 4, 4.5],
      [70.35, 124, 3, 4.5],
      [72.75, 99.725, 3.5, 3.9],
      [82, 99.75, 7, 10.5],
      [96, 100, 7, 10.5],
      [98.625, 70, 3, 10.5],
      [137, 107.575, 3, 10.5],
      [97.5, 119, 3, 4],
      [86.35, 131.73, 3, 4.2],
      [91.525, 128.64, 3, 4.2],
      [98.625, 50.84, 3, 4.2],
      [158.705, 107.575, 3, 4.2],
    ])
      headroom(x, s, rise(x, s), min, max)
  })

  await t.test('John Lewis street doors and sales floors', () => {
    // The two John Lewis street doors sit in different buildings. Follow
    // the turn off each level mat and down its slope into the sales floor.
    for (const e of jlStreetEntrances) {
      const street = (u: number, z: number) => eyeAt(...jlStreetPoint(e, u, z), e.base)
      const [, mat, end] = jlStreetSections(e)
      const center = street(0, -2.3)
      open(street(0, 1), center, e.id + ' doors')
      const x = (end.left[0] + end.right[0]) / 2,
        s = (end.left[1] + end.right[1]) / 2
      open(center, e.id === 'downing' ? eyeAt(x + 1, s, 0) : eyeAt(x, s + 1, 0), e.id + ' approach')
      for (const u of [-1.4, 1.4]) {
        const pane = distance(street(u, 0), street(u, -1))
        assert.ok(Math.abs(pane + e.doorZ) < 0.05, e.id + ' sidelight at ' + u)
      }
      storey((mat.right[0] + end.left[0]) / 2, (mat.right[1] + end.left[1]) / 2, e.base / 2, 3.5, 4.3)
    }

    // The central aisle leads out to the arcade on three of five levels.
    // At the other two the end wall must close off the back of the store.
    for (const [i, base] of jlHeights.entries()) {
      aisle(-19, 54, -19, 18, base)
      aisle(jlLift.x, 18, jlLift.x, 16, base)
      storey(-19, 37, base, 3.9, 4.7)
      if (base < 0 || base > second) {
        // The lower-ground kidswear bay projects 0.77 m from this wall.
        // Keep the aisle clear up to it, then sight beside and above it.
        if (base < 0) aisle(-19, 54, -19, 56.2, base)
        for (const [x, h] of [
          [base < 0 ? -17.15 : -19, 1.68],
          [-19, 3.3],
        ]) {
          const wall = distance(at(hallPoint(x, 54), base + h), at(hallPoint(x, 57), base + h))
          assert.ok(Math.abs(wall - 3) < 0.2, 'End wall at ' + [jlLift.labels[i], x, h])
        }
      }
    }
    aisle(-6, 80.6, -15.5, 77.5, 0)
    aisle(-15.5, 77.5, -15.5, 67.3, 0)
    aisle(-15.5, 67.3, -19, 54, 0)
    storey(-15.5, 67.3, 0, 3.8, 4.4)
  })

  await t.test('Upper bridges, galleries and library landing', () => {
    for (const base of [first, second]) {
      aisle(6, 62.2, -19, 62.2, base)
      aisle(-19, 62.2, -19, 54, base)
      aisle(14, 78, 14, 96, base)
      for (const [x, s] of [
        [0, 62.2],
        [-5.82, 62.2],
        [14, 87],
      ])
        storey(x, s, base, base === first ? 4.1 : 3, base === first ? 4.5 : 3.6)
    }

    // Walk both upper galleries, the two separate links into Lion Yard,
    // the library bridge and the turn onto the Church Walk balcony.
    for (const [x, s, u, t] of [
      [23, mallNear(23) - 1.4, 70, mallNear(70) - 1.4],
      [14, mallFar(14) + 1.4, 70, mallFar(70) + 1.4],
      [70, 92.5, 70, 119],
      [70, 92.5, 94.8, 92.5],
      [70, 104.4, 75.8, 104.4],
      [75.8, 104.4, 75.8, 92.5],
      [94.8, 92.5, 94.8, 62.4],
      [94.8, 62.4, 102, 62.4],
    ])
      aisle(x, s, u, t, first)
    for (const [x, s] of [
      [36, mallNear(36) - 1.4],
      [36, mallFar(36) + 1.4],
      [70, 114],
      [72, 92.5],
      [75.8, 100],
      [94.8, 72],
    ])
      storey(x, s, first, 3, 3.7)
    storey(74.3, 108.7, libraryFloor, 3.9, 4.4)
  })
})
