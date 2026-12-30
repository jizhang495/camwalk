import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { buildingFootprints } from '../../client/src/geo/buildingFootprints'
import { siteEvidence } from '../../tools/buildings/siteNotes'
import { loadCatalogue } from '../../tools/catalogue/catalogue.mjs'
import { photoIndex, replaySite } from '../../tools/catalogue/photos.mjs'
import { progressIndex } from '../../tools/catalogue/progress.mjs'
import { covers, validate } from '../../tools/catalogue/validate.mjs'

const published = loadCatalogue(false)

test('the published catalogue works without a local survey, including cross-layer and split buildings', async () => {
  const data = await published
  await validate(data)
  const districts = new Map(data.blocks.map((b) => [b.id, b.district]))
  function find(id: string) {
    const b = data.buildings.find((b) => b.id === id)
    assert.ok(b, id)
    return b
  }
  assert.equal(districts.get(find('w26987093').block), 'D03') // Sidgwick Site, stored in city.json
  assert.equal(districts.get(find('w1204142218').block), 'D01') // Magdalene, stored in region.json
  assert.equal(find('r1735863').block, find('r1735863.2').block)
  assert.ok(find('w317744426').uses.includes('transport'))
  assert.ok(find('w317744426').uses.includes('leisure'))
})

test('a pitch can be a block inside a park while the park still contains its ponds', async () => {
  const { blocks } = await published
  const park = blocks.find((b) => b.id === 'G018')!
  const pitch = blocks.find((b) => b.id === 'S012')!
  assert.equal(pitch.district, park.district)
  assert.ok(covers(park.rings, [1726, -1154]))
  assert.ok(!covers(park.rings, [1631, -1091]))
  assert.ok(covers(pitch.rings, [1631, -1091]))
})

const read = (file: string) => JSON.parse(readFileSync(new URL('../../tools/' + file, import.meta.url), 'utf8'))
const index = photoIndex()

test('progress counts each game footprint once, independently of its site file and number of views', async () => {
  const data = await published
  const part = data.buildings.find((b) => b.id === 'r3240')!
  const block = data.blocks.find((b) => b.id === part.block)!
  const ref = 'commons-158280294#streets-k/kx12'
  const buildings = [
    part,
    { ...part, id: 'w640386502', uses: ['retail', 'residential'] },
    { ...part, id: 'w1', source: 'survey' as const },
    { ...part, id: 'w2', source: 'game' as const },
  ]
  const { byId, totals } = progressIndex(
    { ...data, buildings },
    new Map([
      ['w640386502', { photoViews: [ref, ref + '-4x'], assessment: { priority: 'destination' } }],
      ['w2', { assessment: { interior: 'partial' } }],
    ]),
    index
  )
  assert.equal(byId.get(part.id)?.dedicated, true)
  assert.equal(byId.get(part.id)?.siteRecord, false)
  assert.equal(byId.get('w2')?.dedicated, false)
  assert.equal(byId.get('w2')?.evidence, 'missing')
  assert.equal(byId.has('w1'), false)
  for (const key of [block.id, block.district, 'all']) {
    const t = totals.get(key)!
    assert.equal(t.game, 3)
    assert.equal(t.survey, 1)
    assert.equal(t.matched, 1)
    assert.equal(t.assessed, 1)
    assert.equal(t.verified, 0)
  }
})

test('a camera used only for a control cannot establish a photographic match', () => {
  const ref = 'commons-158280294#streets-k/kx12'
  const match = index.get(ref)!
  const id = 'w640386502'
  const photos = new Map([[ref, { ...match, view: { ...match.view, status: 'Walking control' } }]])
  const site = { photoViews: [ref], lastVerified: '2026-12-01' }
  assert.equal(siteEvidence(id, site, photos).level, 'sourced')
  const reviewed = { ...site, assessment: { exterior: 'verified' as const } }
  assert.throws(() => siteEvidence(id, reviewed, photos), /matched view/)
  assert.equal(siteEvidence(id, reviewed, index).level, 'camera-matched')
  assert.throws(() => siteEvidence(id, { photoViews: [ref, 'missing#test/later'] }, index), /misassigned/)
})

test('matched cameras and their historical reviews can be located without a photo cache', () => {
  const history = new Map()
  const keys = new Set()
  for (const [ref, match] of index) {
    const { photo, view, key } = match
    assert(!keys.has(key), key)
    keys.add(key)
    assert(view.targets.length, ref)
    if (photo.download || photo.repoPath) assert.match(photo.sha256!, /^[a-f0-9]{64}$/)
    if (!view.camera) {
      assert.equal(view.role, 'context', ref)
      assert.equal(view.captures.length, 0)
      continue
    }
    const [batch, id] = key.split('/')
    if (!history.has(batch)) history.set(batch, read('catalogue/history/' + batch + '.json'))
    const { versions, reviews } = history.get(batch)
    if (typeof view.review === 'string') assert(reviews[view.review].views.includes(id), ref)
    assert(view.captures.length, ref)
    for (const frame of [...view.captures, ...(view.integrated ?? [])]) {
      const v = versions[frame.version]
      assert.match(v.revision ?? v.comparisonRevision, /^[a-f0-9]{40}$/)
      assert.match(frame.sha256, /^[a-f0-9]{64}$/)
      const site = replaySite(match, frame)
      assert(Number.isFinite(site.eyeY), ref)
    }
  }
})

test('references point back to the right building, way or block, including shared photos', async () => {
  const { blocks } = await published
  const owners = new Map<string, string>()
  const links = new Map(blocks.map((b) => [b.id, new Set(b.photoViews)]))
  for (const b of blocks) {
    for (const id of Object.keys(b.buildings)) owners.set(id, b.id)
    for (const ref of b.photoViews ?? []) assert(index.has(ref), ref)
  }
  const features: Record<string, string[]> = read('catalogue/features.json')
  const sites = new Map<string, string[]>()
  for (const [ref, { view }] of index) {
    if (view.cameraBlock) assert(links.get(view.cameraBlock)?.has(ref), ref)
    for (const id of view.targets) {
      if (buildingFootprints.has(id)) {
        if (!sites.has(id)) sites.set(id, read('buildings/sites/' + id + '.json').photoViews)
        assert(sites.get(id)?.includes(ref), id + ' ' + ref)
      } else assert(features[id]?.includes(ref), id + ' ' + ref)
      const block = owners.get(id)
      if (block) assert(links.get(block)?.has(ref), ref)
    }
  }
  for (const [id, refs] of [...sites, ...Object.entries(features)]) {
    for (const ref of refs) {
      const view = index.get(ref)?.view
      assert(view?.targets.includes(id) || view?.context?.includes(id), id + ' ' + ref)
    }
  }
})
