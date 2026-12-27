import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, PerspectiveCamera, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { city, type Vec2 } from '../../client/src/geo'
import {
  arcadeFloor,
  arcadePoint,
  arcadeRear,
  bridgeSoffit,
  bridgeStart,
  doorGuard,
  doorHalf,
  hallHalf,
  hallPoint,
  hallSpring,
  hallStart,
  hallStop,
  lobbyDepth,
} from '../../client/src/three/arcadePlan'
import arcade from '../../client/src/three/blocks/w273015950'
import { foundationLevel } from '../../client/src/three/foundations'
import { arcadeSections, arcadeSigns } from '../../client/src/three/grandArcade/interior'
import { beginBuild, build, disposeGroup, rigid } from '../../client/src/three/kit'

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

test('The painted Grand Arcade is open through the lobby and enclosed up to the bridges', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const site = city.buildings.find((b) => b.id === arcade.id)!
  // If this edge moves the generic wall would close off the walk again.
  const { points } = arcade.shell(site)
  assert.ok(points.some((a, i) => arcadeRear(a, points[(i + 1) % points.length])))
  const level = foundationLevel(site)
  const model = build((k) => rigid(k, level, () => arcade.extra(k, site, 20)))
  t.after(() => disposeGroup(model))
  model.add(beginBuild(arcadeSections)(Infinity)!)
  model.updateMatrixWorld()

  const at = ([x, z]: Vec2, y: number) => new Vector3(x, arcadeFloor + y, z)
  function distance(from: Vector3, to: Vector3) {
    const ray = new Raycaster(from, to.clone().sub(from).normalize())
    return ray.intersectObject(model)[0]?.distance ?? Infinity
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
      const span = street.distanceTo(inside)
      assert.ok(distance(street, inside) > span, 'Obstructed entrance at ' + [side, y])
      assert.ok(distance(inside, street) > span, 'Obstructed exit at ' + [side, y])
      const start = at(hallPoint(side * 0.38, hallStart + 1), y)
      const end = at(hallPoint(side * 0.38, hallStop), y)
      const err = distance(start, end) - start.distanceTo(end)
      assert.ok(Math.abs(err) < 0.1, 'Expected the end screen at ' + [side, y] + ', offset ' + err)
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
})
