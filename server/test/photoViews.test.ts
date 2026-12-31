import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { PerspectiveCamera, Vector3 } from 'three'
import { fitPhoto } from '../../tools/verification/fit.mjs'
import { photoSites } from '../../tools/verification/photo.mjs'

const reference = {
  id: 'saxon',
  name: 'Saxon Street',
  source: 'https://www.geograph.org.uk/photo/1615910',
  credit: 'Sebastian Ballard',
  date: '2009-02-19',
  pos: [357.87, 698.74],
  heading: 71.3,
  pitch: 0.014,
  vfov: 61.26,
  viewSize: [717, 960],
}

test('a matched photo keeps its aspect, vertical lens and clockwise bearing', () => {
  const [site] = photoSites([reference])
  const { width, height } = site.viewport
  const camera = new PerspectiveCamera(75, width / height)
  camera.zoom = site.zoom
  assert.ok(Math.abs(camera.getEffectiveFOV() - reference.vfov) < 1e-7)
  assert.equal(camera.aspect, 717 / 960)
  const [x, z] = site.pos
  const heading = Math.atan2(site.view[0] - x, z - site.view[1])
  assert.ok(Math.abs((heading * 180) / Math.PI - reference.heading) < 1e-7)
  assert.equal(site.pitch, reference.pitch)
  assert.equal(site.source, reference.source)
})

test('only an explicit historical eye elevation pins the camera in world metres', () => {
  const [walking] = photoSites([reference])
  assert.ok(!('eyeY' in walking))
  for (const eyeY of [0, -0.4, 6.329567]) {
    const [fixed] = photoSites([{ ...reference, eyeY }])
    assert.deepEqual(fixed, { ...walking, eyeY })
  }
})

test('optional photo roll preserves the signed local tilt in degrees', () => {
  const [level] = photoSites([reference])
  assert.ok(!('rollDeg' in level))
  for (const rollDeg of [-1.2, 0, 3.4]) {
    const [tilted] = photoSites([{ ...reference, rollDeg }])
    assert.deepEqual(tilted, { ...level, rollDeg })
  }
})

test('the shared camera catalogue contains valid credited views of all four surveyed streets', () => {
  const file = new URL('../../tools/verification/regional-photos.json', import.meta.url)
  const sites = photoSites(JSON.parse(readFileSync(file, 'utf8')))
  for (const name of ['Saxon Street', 'Angus Close', 'Elsworth Place', 'St Philip’s Road'])
    assert.ok(
      sites.some((site) => site.name === name),
      name
    )
})

test('Measured image corners recover the pitched and rolled walking camera across north', () => {
  // Synthetic image measurements from the same Three camera as the verifier.
  const [width, height] = reference.viewSize
  const lens = new PerspectiveCamera(53, width / height, 0.1, 300)
  lens.position.set(12, 9, 33)
  lens.rotation.set(0.08, Math.PI / 180, 0, 'YXZ')
  lens.rotateZ(-0.034)
  lens.updateMatrixWorld()
  const corners: [number, number, number][] = [
    [9, 22, 7.6],
    [15, 22, 7.6],
    [9, 22, 12.2],
    [15, 22, 12.2],
    [7, 11, 7.4],
    [16, 11, 7.4],
    [7, 11, 14],
    [16, 11, 14],
  ]
  const landmarks = corners.map((p): [typeof p, number, number] => {
    const { x, y } = new Vector3(p[0], p[2], p[1]).project(lens)
    return [p, ((x + 1) * width) / 2, ((1 - y) * height) / 2]
  })
  const input = {
    ...reference,
    pos: [12.7, 31.8],
    heading: 1.4,
    pitch: 0.06,
    vfov: 57,
    eyeY: 8.86,
    rollDeg: 0,
    landmarks,
    uncertainty: [3, 3, 12, 0.16, 10, 5, 0.5],
  }
  const { photo, rms } = fitPhoto(input)
  assert.ok(rms < 0.05)
  assert.ok(Math.abs(photo.heading - 359) < 0.03)
  assert.ok(Math.abs(photo.rollDeg + (0.034 * 180) / Math.PI) < 0.02)
  assert.ok(Math.abs(photo.vfov - 53) < 0.05)
  assert.ok(Math.hypot(photo.pos[0] - 12, photo.pos[1] - 33, photo.eyeY - 9) < 0.02)
  assert.equal(photoSites([photo])[0].source, reference.source)
  assert.ok(!('landmarks' in photo))
  assert.equal(input.heading, 1.4)
  // A surveyed eye elevation can be held fixed even when the initial fit is imperfect.
  const fixed = fitPhoto({ ...input, uncertainty: [3, 3, 12, 0.16, 10, 5, 0] })
  assert.equal(fixed.photo.eyeY, input.eyeY)
  assert.ok(fixed.rms > rms)
  assert.throws(() => fitPhoto({ ...input, heading: 180 }), /behind/)
  assert.throws(() => fitPhoto({ ...input, uncertainty: [1] }), /uncertainties/)
  assert.throws(() => fitPhoto({ ...input, landmarks: [[corners[0], 1, 1]] }), /more landmarks/)
})

test('invalid photo data fails before writing a view or starting a browser', () => {
  assert.throws(() => photoSites([reference, reference]), /repeated/)
  for (const field of [
    { id: '../view' },
    { id: 'nul' },
    { id: 'lpt1' },
    { source: 'file:///view.jpg' },
    { credit: '' },
    { date: '' },
    { pos: [1] },
    { eyeY: null },
    { eyeY: '4' },
    { eyeY: Infinity },
    { eyeY: NaN },
    { rollDeg: '2' },
    { rollDeg: Infinity },
    { rollDeg: null },
    { pitch: 45 },
    { heading: -20 },
    { vfov: 0 },
    { viewSize: [0, 720] },
  ]) {
    assert.throws(() => photoSites([{ ...reference, ...field }]))
  }
})
