import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, PlaneGeometry } from 'three'
import { casement } from '../../client/src/three/regional/homeFronts'
import { parkedCar } from '../../client/src/three/regional/parking'
import { Meter } from './placeMeter'

test('Places count every wheel and glazing bar in repeated cars and windows', () => {
  const k = new Meter('frontage')
  for (const i of [0, 1]) {
    parkedCar(k, { centre: [1400 + 7 * i, -300], yaw: 1.5, scale: 0.9, height: 1.05, paint: i })
    casement(k, 1 + 7 * i, 0.6, 1.5, 1.3, 0, 2, 'top')
    // Shell, trim, four wheels, the glass and six frame members.
    assert.equal(k.triangles, (i + 1) * (102 + 148 + 4 * 160 + 2 + 6 * 6))
  }
})

test('Stamp counts use the draw range and check each placement and shared buffer', () => {
  const k = new Meter('frontage')
  const shape = new PlaneGeometry()
  const place = new Matrix4()
  k.stamp(shape, place)
  assert.equal(k.triangles, 2)
  shape.setDrawRange(0, 3)
  k.stamp(shape, place)
  assert.equal(k.triangles, 3)
  assert.throws(() => k.stamp(shape, new Matrix4().setPosition(NaN, 0, 0)), /frontage stamp/)
  shape.setDrawRange(0, 4)
  assert.throws(() => k.stamp(shape, place), /frontage .*range/)
  shape.setDrawRange(0, 6)
  shape.attributes.position.setX(0, Infinity)
  assert.throws(() => k.stamp(shape, place), /frontage .*position/)
})

test('A distant shape is checked separately from the full detail budget', () => {
  const k = new Meter('wheel')
  const wheel = new PlaneGeometry()
  const far = new PlaneGeometry()
  wheel.userData.far = { geometry: far, error: 0.01 }
  k.stamp(wheel, new Matrix4())
  assert.equal(k.triangles, 2)
  far.attributes.uv.setY(0, NaN)
  assert.throws(() => k.stamp(wheel, new Matrix4()), /wheel .*uv/)
})
