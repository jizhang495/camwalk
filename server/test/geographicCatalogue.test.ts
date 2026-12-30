import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadCatalogue } from '../../tools/catalogue/catalogue.mjs'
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
