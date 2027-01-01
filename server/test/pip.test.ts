import assert from 'node:assert/strict'
import { test } from 'node:test'
import { area, grantchesterPlace } from '@camwalk/shared'
import { localStory } from '../src/concierge'

test('Pip tells the story of a nearby landmark within a broader district', () => {
  for (const [x, z, topic] of [
    [234.9, -191.2, /Sidney Street/],
    [31, 17, /The Eagle/],
    [10, 23, /Corpus Clock/],
    [79, 60.3, /Free School Lane/],
    [-132, 232, /Mill Lane/],
    [-173, 203, /Mathematical Bridge.*1749/],
    [20, -77, /Copper Kettle/],
  ] as const)
    assert.match(localStory({ zone: 'centre', x, z }), topic)
})

test('Outside a landmark Pip falls back to the current area', () => {
  assert.match(localStory({ zone: 'parade', x: 5.45, z: -10 }), /King’s College Chapel.*1446/)
  assert.match(localStory({ zone: 'market', x: 95, z: -146 }), /Cambridge Market/)
  assert.match(localStory({ zone: 'court', x: 78, z: 246 }), /1347/)
})

test('Pip distinguishes Grantchester village and the river walk within the same voice zone', () => {
  for (const [x, z, place, story] of [
    [-1656, 2742, 'Grantchester', /Orchard Tea Garden/],
    [-1368, 3178, 'Grantchester', /Orchard Tea Garden/],
    [-975, 1540, 'Grantchester Meadows', /Grantchester Meadows/],
    [-1194, 2396, 'Grantchester Meadows', /Grantchester Meadows/],
    [-1550, 2500, 'Grantchester Meadows', /Grantchester Meadows/],
  ] as const) {
    const zone = area(x, z)
    assert.equal(zone, 'west')
    assert.equal(grantchesterPlace(x, z), place)
    assert.match(localStory({ x, z, zone }), story)
  }
  // The farm track w392282058 follows the far side of the Cam.
  assert.equal(grantchesterPlace(-1223, 2720), undefined)
  assert.equal(grantchesterPlace(-1152, 2363), undefined)
  assert.match(localStory({ zone: 'west', x: -1668, z: -741 }), /West Cambridge/)
})
