import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseSiteNotes } from '../../tools/buildings/siteNotes'

const frontages = [{ name: 'Test frontage', source: 'https://example.org/' }]
const url = 'https://example.org/street'

test('a partial assessment leaves unreviewed attributes and frontages absent', () => {
  for (const assessment of [
    { priority: 'landmark' },
    { exterior: 'basic', materials: 'default' },
    { interior: 'partial' },
    { exterior: 'detailed', interior: 'accessible', materials: 'customised', priority: 'destination' },
  ])
    assert.deepEqual(parseSiteNotes(JSON.stringify({ assessment })), { assessment })
  assert.throws(() => parseSiteNotes('{}'))
  assert.throws(() => parseSiteNotes(JSON.stringify({ assessment: { interior: 'none' }, frontages: [] })))
})

test('assessments reject unknown fields, empty values and ratings for the wrong attribute', () => {
  for (const assessment of [
    null,
    {},
    [],
    { geometry: 'bespoke' },
    { priority: 'high' },
    { exterior: 'partial' },
    { materials: 'detailed' },
    { interior: 'verified' },
  ])
    assert.throws(() => parseSiteNotes(JSON.stringify({ frontages, assessment })))
})

test('verified exteriors and materials require a dated review and a photograph', () => {
  const lastVerified = '2026-11-03'
  const references = [{ url }]
  const photoViews = ['commons-158280294#streets-k/kx12']
  for (const assessment of [{ exterior: 'verified' }, { materials: 'verified' }]) {
    for (const photos of [{ references }, { photoViews }]) {
      const notes = { assessment, lastVerified, ...photos }
      assert.deepEqual(parseSiteNotes(JSON.stringify(notes)), notes)
      assert.throws(() => parseSiteNotes(JSON.stringify({ assessment, ...photos })))
    }
    assert.throws(() => parseSiteNotes(JSON.stringify({ assessment, frontages, lastVerified })))
    assert.throws(() => parseSiteNotes(JSON.stringify({ assessment, lastVerified, references: [] })))
  }
})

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
