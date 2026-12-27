import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BoxGeometry, Color, Float32BufferAttribute, Matrix4 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import { Kit, rigid } from '../../client/src/three/kit'
import { bonds } from '../../client/src/three/masonry'
import { panel } from '../../client/src/three/wallPanel'
import { reduceBuilding } from '../../tools/horizon/building'
import type { Point, RGB } from '../../tools/horizon/types'
import { representative } from '../../tools/materials/representative'

type Face = { vertices: Point[]; colour: RGB; area: number }
function bake(k: Kit, error = 0.3) {
  const faces: Face[] = []
  reduceBuilding(k, 'example', error, (a, b, c, colour) => {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      z = b[2] - a[2]
    const u = c[0] - a[0],
      v = c[1] - a[1],
      w = c[2] - a[2]
    const area = Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) * 0.5
    assert(area > 1e-6)
    assert(colour.every(Number.isFinite))
    faces.push({ vertices: [a, b, c], colour, area })
  })
  return faces
}
const area = (faces: Face[]) => faces.reduce((a, f) => a + f.area, 0)
const close = (a: number, b: number) => assert(Math.abs(a - b) < 1e-4, a + ' ≠ ' + b)

test('Distant windows replace the backing at one depth and retain the Kit finish', () => {
  const k = new Kit()
  rigid(k, terrainHeight(0, -0.1) + 2, () => {
    k.box(0, 3, -0.1, 8, 6, 0.2, 'stock:#e0c6b6:#cfcab9:0.5')
    k.box(0, 3, 0.07, 1.2, 2, 0.06, 'glass:#2e3847')
    for (let i = 0; i < 10; i++) k.box(i * 0.11 - 0.55, 3, 0.15, 0.032, 2, 0.04, '#ffffff')
  })
  const faces = bake(k)
  const points = faces.flatMap((f) => f.vertices)
  assert(points.every((p) => Math.abs(p[2]) < 1e-5))
  close(area(faces), 48)
  const expected = representative(
    'stock',
    new Color('#e0c6b6'),
    { joint: new Color('#cfcab9'), variation: 0.5 },
    true
  )
  const brick = faces.filter((f) => f.colour.every((c, i) => Math.abs(c - expected[i]) < 1e-5))
  close(area(brick), 48 - 2.4)
  assert(faces.length <= 12)
  const coarse = bake(k, 1.25)
  assert.equal(coarse.length, 2)
  const pane = new Color('#2e3847').toArray()
  for (let i = 0; i < 3; i++) close(coarse[0].colour[i], expected[i] * 0.95 + pane[i] * 0.05)
})

test('The broad stain on every bond is measured above the ground and averaged in linear light', () => {
  const tint = new Color('#d4a47d')
  for (const bond of Object.keys(bonds)) {
    const k = new Kit()
    rigid(k, terrainHeight(41, -30), () => k.box(41, 2, -30, 5, 4, 0.2, bond + ':#d4a47d'))
    const [wall] = bake(k)
    const samples = Array.from({ length: 800 }, (_, i) =>
      representative(bond, tint, undefined, true, (i + 0.5) / 200)
    )
    for (let i = 0; i < 3; i++) {
      const mean = samples.reduce((s, c) => s + c[i], 0) / samples.length
      assert(Math.abs(wall.colour[i] - mean) < 0.0003)
    }
  }
})

test('Sloped roof sheets collapse to the upper face for either pitch direction', () => {
  for (const pitch of [-0.74, 0.74]) {
    const k = new Kit()
    k.box(0, 7, 0, 8, 4, 0.1, 'slate:#88909a', pitch)
    const faces = bake(k)
    assert.equal(faces.length, 2)
    close(area(faces), 32)
    const elevations = faces.flatMap((f) => f.vertices.map((p) => p[1]))
    assert(Math.min(...elevations) + Math.max(...elevations) > 14)
  }
})

test('Recessed panes meet the surrounding wall but a passage remains open on a rotated façade', () => {
  const k = new Kit()
  rigid(k, 3.5, () =>
    k.at(381, 0, -259, 0.72, () => {
      panel(k, -2.25, 1, 0, 3.5, 2, 'brick:#cca691')
      panel(k, 2.25, 1, 0, 3.5, 2, 'brick:#cca691')
      panel(k, 0, 3, 0, 8, 2, 'brick:#cca691')
      panel(k, -2.5, 5, 0, 3, 2, 'brick:#cca691')
      panel(k, 2.5, 5, 0, 3, 2, 'brick:#cca691')
      panel(k, 0, 4.48, -0.09, 2, 0.96, 'glass:#495462')
      panel(k, 0, 5.52, -0.09, 2, 0.96, 'glass:#516073')
    })
  )
  const faces = bake(k)
  close(area(faces), 8 * 6 - 2)
  const pts = faces.flatMap((f) => f.vertices)
  close(Math.min(...pts.map((p) => p[1])), 3.5)
  close(Math.max(...pts.map((p) => p[1])), 9.5)
  assert(faces.length <= 14)
  assert.deepEqual(bake(k), faces)
})

test('The coarse shell keeps a pitched ridge, elevated chimney and taper tip', () => {
  const k = new Kit()
  rigid(k, 2, () => {
    k.box(0, 3, 0, 8, 6, 6, 'stock:#efdec0')
    for (const side of [1, -1]) {
      const a: Point = [-4, 6, 3 * side],
        b: Point = [4, 6, 3 * side]
      k.tri(a, b, [4, 9, 0], 'slate:#757575')
      k.tri(a, [4, 9, 0], [-4, 9, 0], 'slate:#757575')
      k.tri([4 * side, 6, -3], [4 * side, 6, 3], [4 * side, 9, 0], 'stock:#efdec0')
      for (const x of [-2, 2])
        for (const level of [1.8, 4.45]) k.box(x, level, 3.04 * side, 1.2, 1.55, 0.03, 'glass:#385066')
    }
    k.box(2, 9, 0, 0.65, 2.5, 0.75, 'brick:#c99280')
    k.cyl(-2, 14, 0, 0, 0.4, 12, 'metal:#546565')
    for (let i = 0; i < 60; i++) k.cyl(i * 0.1 - 3, 1, 5, 0.025, 0.025, 2, 'metal:#293438')
  })
  const near = bake(k)
  const far = bake(k, 1.25)
  assert(near.length <= 100)
  assert(far.length <= 35)
  assert(far.length < near.length)
  const vertices = far.flatMap((f) => f.vertices)
  for (const side of [-1, 1]) assert(vertices.some(([x, y, z]) => x === 4 * side && y === 11 && z === 0))
  assert(vertices.some(([, y]) => y === 12.25))
  assert(vertices.some(([x, y]) => x === -2 && y === 22))
  assert(!vertices.some(([, , z]) => z > 4))
  assert.throws(() => bake(k, 0), /example/)
})

test('Narrow arcade piers survive coarse simplification as separate uprights', () => {
  const k = new Kit()
  for (let i = 0; i <= 15; i++) panel(k, i * 3.9, 2.34, 0, 0.52, 4.68, 'stock:#fffbe2')
  const faces = bake(k, 1.5)
  assert.equal(faces.length, 32)
  close(area(faces), 16 * 0.52 * 4.68)
})

test('A coarse arcade keeps the half-width end piers and the solid plinth beneath its glazing', () => {
  const k = new Kit()
  for (const side of [-1, 1]) k.box(side * 1.68, 2.34, 0, 0.36, 4.68, 0.63, 'stock:#fffbe2')
  k.box(0, 0.43, 0, 3, 0.86, 0.45, 'stock:#fffbe2')
  k.box(0, 2.77, 0, 3, 3.82, 0.01, 'plateGlass:#b1c5cc')
  const visible = bake(k, 1.8).filter(
    (f) => f.vertices.every((p) => p[2] >= 0) && f.vertices.every((p) => p[2] === f.vertices[0][2])
  )
  close(area(visible), 3.72 * 4.68)
})

test('Indexed stamps retain dimensions and linear vertex tints', () => {
  const k = new Kit()
  const shape = new BoxGeometry(8, 7, 4)
  const count = shape.getAttribute('position').count
  shape.setAttribute(
    'color',
    new Float32BufferAttribute(Array.from({ length: count }, () => [0.25, 0.5, 0.75]).flat(), 3)
  )
  k.stamp(shape, new Matrix4().makeTranslation(6, 4, 1))
  const faces = bake(k)
  close(area(faces), 2 * (8 * 7 + 8 * 4 + 7 * 4))
  for (const f of faces) assert.deepEqual(f.colour, [0.25, 0.5, 0.75])
  close(Math.min(...faces.flatMap((f) => f.vertices.map((v) => v[0]))), 2)
})

test('Arch fans join into longer chords without losing the head at coarse scale', () => {
  const k = new Kit()
  const point = (i: number): Point => [
    1.5 * Math.cos((i * Math.PI) / 18),
    4.68 + 1.5 * Math.sin((i * Math.PI) / 18),
    0,
  ]
  for (let i = 0; i < 18; i++) k.tri([0, 4.68, 0], point(i), point(i + 1), 'glass:#86949f')
  for (const error of [0.3, 1.25, 1.8]) {
    const result = bake(k, error)
    assert(result.length >= 3 && result.length < 18)
    assert(area(result) > Math.PI * 1.5 ** 2 * 0.4)
    close(Math.max(...result.flatMap((f) => f.vertices.map((p) => p[1]))), 6.18)
  }
})
