import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { test } from 'node:test'
import { landmarkNames, landmarkViews, streetPreview, streetViews } from '../../client/src/geo/previews'
import { mapDirectory } from '../../client/src/geo/walkingRoute'
import { checkLandmarks } from '../../tools/verification/landmarks'

test('Only explicitly selected landmark cameras have a street preview', async () => {
  const files = await readdir(new URL('../../client/public/atlas/views/', import.meta.url))
  const directory = mapDirectory.map(({ name }) => name)
  assert.ok(landmarkNames.length > 0 && landmarkNames.length <= 50)
  assert.deepEqual(checkLandmarks(landmarkNames, landmarkViews, directory, files), [])
  assert.deepEqual(
    landmarkViews.map(({ name }) => name),
    landmarkNames
  )
  for (const name of directory) {
    const shot = landmarkViews.find((v) => v.name === name)
    if (shot) assert.equal(streetPreview(name)?.src, shot.src, name)
    else assert.equal(streetPreview(name), undefined, name)
  }
  assert.ok(streetViews.some((view) => view.name === 'Sidney Street'))
  assert.equal(streetPreview('Sidney Street'), undefined)
  assert.equal(streetPreview('King’s College Chapel')?.src, '/atlas/views/king-s-college-chapel.webp')
})

test('The preview audit rejects excess, missing, duplicated and unlisted assets', () => {
  const names = Array.from({ length: 51 }, (_, i) => 'Landmark ' + i)
  const views = names.map((name, i) => ({ name, src: '/atlas/views/' + i + '.webp' }))
  const files = names.map((_, i) => i + '.webp')
  const check = (n: number, f = files.slice(0, n)) =>
    checkLandmarks(names.slice(0, n), views.slice(0, n), names, f)
  assert.deepEqual(check(50), [])
  assert.match(check(51).join(), /50/)
  assert.match(check(1, []).join(), /Missing preview/)
  assert.match(check(1, files.slice(0, 2)).join(), /Unused preview/)
  assert.match(checkLandmarks(names.slice(0, 1), [], names, []).join(), /No camera/)
  views[1].src = views[0].src
  assert.match(check(2).join(), /Duplicate preview/)
})
