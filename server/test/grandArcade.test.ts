import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, PerspectiveCamera, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { city, type Vec2 } from '../../client/src/geo'
import { surveyHeight } from '../../client/src/geo/heights'
import {
  arcadeFloor,
  arcadePoint,
  bridgeSoffit,
  bridgeStart,
  doorGuard,
  doorHalf,
  hallEnd,
  hallHalf,
  hallPoint,
  hallSpring,
  hallStart,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import arcade from '../../client/src/three/blocks/w273015950'
import yard from '../../client/src/three/blocks/w40937938'
import { foundationLevel } from '../../client/src/three/foundations'
import { arcadeSections, arcadeSigns } from '../../client/src/three/grandArcade/interior'
import { mallFar, mallNear, rise, southWall } from '../../client/src/three/grandArcade/plan'
import { sightlines } from '../../client/src/three/grandArcade/sightlines'
import { arcadeWallSegments } from '../../client/src/three/grandArcade/portals'
import { beginBuild, build, disposeGroup, rigid } from '../../client/src/three/kit'
import { length, yawOf } from '../../client/src/three/roadPlan'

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

test('Grand Arcade and Lion Yard keep their painted passages open and their shop walls closed', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const model = build((k) => {
    for (const block of [arcade, yard]) {
      const site = city.buildings.find((b) => b.id === block.id)!
      const level = foundationLevel(site)
      rigid(k, level, () => block.extra(k, site, surveyHeight(site.id)!.eaves))
      // Include both copies of the party wall. A thin section through each
      // surveyed edge suffices to catch a closing wall behind a portal.
      const { points } = block.shell(site)
      for (const [i, a] of points.entries())
        arcadeWallSegments(site.id, a, points[(i + 1) % points.length], (a, b, base) => {
          const x = (a[0] + b[0]) / 2,
            z = (a[1] + b[1]) / 2
          k.box(x, level + base + 3, z, length(a, b), 6, 0.01, '#ccc', 0, yawOf(a, b))
        })
    }
  })
  t.after(() => disposeGroup(model))
  model.add(beginBuild(arcadeSections)(Infinity)!)
  model.updateMatrixWorld()

  const at = ([x, z]: Vec2, y: number) => new Vector3(x, arcadeFloor + y, z)
  function distance(from: Vector3, to: Vector3) {
    const ray = new Raycaster(from, to.clone().sub(from).normalize(), 0, from.distanceTo(to) + 1.2)
    return ray.intersectObject(model)[0]?.distance ?? Infinity
  }
  function open(a: Vector3, b: Vector3, label: string) {
    const span = a.distanceTo(b)
    assert.ok(distance(a, b) > span && distance(b, a) > span, 'Obstructed ' + label)
  }
  // A solid collision check alone would miss a backdrop across the opening.
  for (const side of [-1, 1]) {
    const u = side * (doorHalf + doorGuard.width - 0.02)
    const pane = distance(at(arcadePoint(u, 0), 1.68), at(arcadePoint(u, -lobbyDepth), 1.68))
    assert.ok(Math.abs(pane - lobbyDepth) < 0.15, 'Missing sidelight at ' + u)
  }
  for (const y of [0.55, 1.68, 2.72]) {
    for (const side of [-1, 0, 1]) {
      const street = at(arcadePoint(side * 1.45, 1), y)
      const inside = at(hallPoint(-1, hallStart + 1), y)
      open(street, inside, 'entrance at ' + [side, y])
      const start = at(hallPoint(side * 0.38, hallStart + 1), y)
      const end = at(hallPoint(side * 0.38, hallEnd + 1), y)
      open(start, end, 'walk under the first bridges at ' + [side, y])
    }
  }

  for (const s of [13.3, 26.1, 43.7, 56.2, bridgeStart + 0.6]) {
    const p = hallPoint(0.13, s)
    const eye = at(p, 1.68)
    assert.ok(Math.abs(distance(eye, at(p, 0)) - 1.68) < 0.02, 'Floor at ' + s)
    const height = distance(eye, at(p, 20)) + 1.68
    if (s > bridgeStart) assert.ok(Math.abs(height - bridgeSoffit) < 0.1, 'Bridge soffit')
    else assert.ok(height > hallSpring - 0.3 && height < hallSpring + 1.9, 'Vault at ' + s)
    for (const side of [-1, 1])
      for (const y of [1.68, 7.5]) {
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

  // Look both ways through the turns, including the short link under the
  // shared wall and the ends of the four passages out to the street.
  const deck = (x: number, s: number, y = 1.68) => at(hallPoint(x, s), rise(x, s) + y)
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
    open(deck(x, s), deck(u, t), 'passage from ' + [x, s] + ' to ' + [u, t])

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
  ]) {
    const drop = distance(deck(x, s), deck(x, s, 0))
    assert.ok(Math.abs(drop - 1.68) < 0.025, 'Paving at ' + [x, s] + ', drop ' + drop)
  }

  // Cross sections use the planned half-width and allow for recessed
  // glazing. A missing shop must not pass by hitting the shell behind it.
  const middle = (mallFar(36) + mallNear(36)) / 2
  for (const [x, s, dx, ds] of [
    [-9.1, 94.5, 1.8, 0],
    [36, middle, 0, mallFar(36) - middle],
    [71.4, 124, 1.4, 0], // Beyond the open escalator well
    [72.75, 99.725, 0, 3],
    [82, 99.75, 0, 5.75],
    [98.625, 70, 2.625, 0],
    [137, 107.575, 0, 2.825],
    [97.5, 119, 3.5, 0],
  ]) {
    const from = deck(x, s)
    for (const side of [-1, 1]) {
      const width = distance(from, deck(x + side * dx, s + side * ds))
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
    [71.4, 124, 3, 4.5],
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
  ]) {
    const head = distance(deck(x, s), deck(x, s, 20)) + 1.68
    assert.ok(head > min && head < max, 'Ceiling at ' + [x, s] + ', height ' + head)
  }
})
