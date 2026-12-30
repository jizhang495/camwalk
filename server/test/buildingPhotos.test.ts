import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseSiteNotes } from '../../tools/buildings/records'

const frontages = [{ name: 'Test frontage', source: 'https://example.org/' }]
const url = 'https://example.org/street'

test('a street photograph can link an unlabelled building without inventing a frontage', () => {
  const ref = 'commons-158280294#streets-k/kx12'
  assert.deepEqual(parseSiteNotes(JSON.stringify({ photoViews: [ref] })), { photoViews: [ref] })
  for (const photoViews of [[], [ref, ref], ['foo'], ['../site.json#street/a']])
    assert.throws(() => parseSiteNotes(JSON.stringify({ photoViews })))
})

test('site notes preserve link-only photo records and optional credits', () => {
  const photo = { url, photographer: 'A. Smith', date: '2024-02-29', description: 'Street frontage' }
  for (const references of [undefined, [{ url }], [photo]]) {
    const text = JSON.stringify({ frontages, references })
    assert.deepEqual(parseSiteNotes(text), JSON.parse(text))
  }
})

test('site notes reject embedded photos, unsafe links and invalid dates', () => {
  for (const references of [
    { url },
    [{ url, data: 'embedded' }],
    [{ url: 'data:image/png;base64,AA==' }],
    [{ url: 'javascript:void(0)' }],
    [{ url: 'https://user:password@example.org/photo' }],
    [{ url, date: '2025-02-29' }],
    [{ url, photographer: ' ' }],
  ])
    assert.throws(() => parseSiteNotes(JSON.stringify({ frontages, references })))
})
