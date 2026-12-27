import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { libraryDoors } from '../../client/src/three/grandArcade/LibraryDoors'
import { libraryLanding } from '../../client/src/three/grandArcade/lionGallery'
import { libraryFloor } from '../../client/src/three/grandArcade/upperYard'
import { build, disposeGroup } from '../../client/src/three/kit'

const day = { night: false, rain: false }
function at(depth: number, offset = 0, h = 0) {
  const [x, z] = hallPoint(75.245 + offset, 109.5 + depth)
  return { x, z, y: arcadeFloor + libraryFloor + h, yaw: 0, pitch: 0 }
}

test('Library leaves close between visitors at all hours and clear both sprint directions', (t) => {
  const camera = at(-8, 6, 1.6)
  for (const night of [false, true]) {
    for (const side of [-1, 1]) {
      const { root, advance } = libraryDoors()
      t.after(() => disposeGroup(root))
      const visitor = { current: at(6 * side) }
      const scene =
        side > 0
          ? { night, rain: true, walkers: new Map([['reader', visitor]]) }
          : { ...day, night, listener: visitor }
      assert.equal(advance(0.03, camera, scene), 0)
      let early = false
      for (let d = 6; d >= -1.25; d -= 0.64) {
        visitor.current = at(side * d, side * 0.79, side < 0 ? Math.min(0.7, Math.max(0, (d - 1.2) / 4)) : 0)
        const open = advance(0.05, camera, scene)
        if (d > 1.5 && open > 0) early = true
        if (Math.abs(d) < 0.65) assert.equal(open, 1)
      }
      assert.ok(early)
      visitor.current = at(-4 * side)
      assert.equal(advance(1, camera, scene), 1)
      const closing = advance(0.3, camera, scene)
      assert.ok(closing > 0 && closing < 1)
      assert.equal(advance(1, camera, scene), 0)
    }
  }
})

test('The camera can trail the reader, and people on the ground floor do not trigger the library', (t) => {
  const { root, advance } = libraryDoors()
  t.after(() => disposeGroup(root))
  const listener = { current: at(1.8) }
  const behind = at(-1.8, 0, 2.55)
  const opposite = at(4, 0, 1.7)
  assert.equal(advance(0, behind, { ...day, listener }), 1)
  assert.equal(advance(3, behind, { ...day, listener }), 1)
  listener.current = at(0, 0, -libraryFloor)
  assert.equal(advance(3, opposite, { ...day, listener }), 0)
  assert.equal(advance(0, at(0, 0, 1.66), day), 1)
})

test('The library motor sounds once per stroke, reverses and cancels on a camera cut', (t) => {
  const events: [boolean, number][] = []
  const { root, advance } = libraryDoors((opening, seconds) => events.push([opening, seconds]))
  t.after(() => disposeGroup(root))
  const away = at(-8, 6, 1.6)
  advance(0.016, at(0, 0, 1.7), day)
  advance(3, away, day)
  assert.deepEqual(events, [])
  const listener = { current: at(-1.48) }
  const scene = { ...day, listener }
  for (let i = 0; i < 40; i++) advance(0.016, away, scene)
  assert.deepEqual(events, [[true, 0.48]])
  listener.current = at(-4)
  advance(1, away, scene)
  advance(0.1, away, scene)
  advance(0.1, away, scene)
  assert.deepEqual(events, [
    [true, 0.48],
    [false, 0.68],
  ])
  listener.current = at(-1.45)
  advance(0.016, away, scene)
  assert.equal(events[2][0], true)
  assert.ok(events[2][1] > 0.1 && events[2][1] < 0.11)
  const lens = at(0, 0, 1.65)
  for (let i = 0; i < 10; i++) advance(0.016, lens, scene)
  assert.deepEqual(events.slice(3), [[true, 0]])
})

test('The whole aperture clears between the fixed sidelights, plants and book detectors', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const [x, z] = hallPoint(0, 0)
  const landing = build((k) => k.at(x, arcadeFloor, z, hallYaw, () => libraryLanding(k)))
  const { root, slide } = libraryDoors()
  t.after(() => {
    disposeGroup(root)
    disposeGroup(landing)
  })
  landing.updateMatrixWorld()
  root.updateMatrixWorld()
  function hits(offset: number, h: number, side = 1) {
    const start = at(-0.8, offset, h),
      end = at(2.85, offset, h)
    const a = new Vector3().copy(start),
      b = new Vector3().copy(end)
    const ray = new Raycaster(
      side > 0 ? a : b,
      b.clone().sub(a).normalize().multiplyScalar(side),
      0,
      a.distanceTo(b)
    )
    return ray.intersectObjects([landing, root])
  }
  for (const side of [-1, 1]) {
    assert.ok(
      hits(side * 0.53, 1.62, side).some(
        (hit) => hit.object instanceof InstancedMesh && hit.object.material.transparent
      )
    )
  }
  slide(1)
  root.updateMatrixWorld()
  for (const u of [-1.139, -0.87, -0.48, 0, 0.48, 0.87, 1.139]) {
    for (const h of [0.02, 0.41, 1.07, 1.63, 2.19]) assert.equal(hits(u, h).length, 0, `u=${u}, h=${h}`)
  }
  assert.ok(hits(-1.21, 1.05).length)
  assert.ok(hits(1.21, 1.05).length)
})

test('Glass and printed decals retract into the side pockets without stretching their lettering', (t) => {
  const { root, slide } = libraryDoors()
  t.after(() => disposeGroup(root))
  const matrix = new Matrix4()
  for (const open of [0, 0.25, 0.5, 0.75, 1]) {
    slide(open)
    for (const part of root.children) {
      assert.ok(part instanceof Mesh)
      if (part instanceof InstancedMesh) {
        for (let i = 0; i < part.count; i++) {
          part.getMatrixAt(i, matrix)
          assert.ok(Math.abs(matrix.elements[12]) + matrix.elements[0] / 2 <= 1.645)
        }
      } else {
        const uv = part.geometry.getAttribute('uv')
        assert.ok(Math.abs(part.position.x) + part.scale.x / 2 <= 1.645)
        assert.ok(Math.abs(part.scale.x / (uv.getX(1) - uv.getX(0)) - 0.64) < 1e-6)
      }
    }
  }
})
