import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { PerspectiveCamera } from 'three'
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
