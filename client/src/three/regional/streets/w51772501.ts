import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Hazelwood Close either side of the turn. The apparently tall blocks
// in the previous model all have transverse ridges at 6.6 to 7 m in
// the 2022 EA surface. Red and buff tones and the end windows follow
// the glimpses behind the trees. Entrances, windows and rear finishes
// are estimates from the similar two-storey ranges on the green.
// https://www.geograph.org.uk/photo/5223115
// https://www.geograph.org.uk/photo/5339773
// https://www.geograph.org.uk/photo/5936239
const flats: BlockOptions = {
  floors: 2,
  eaves: 5.28,
  ridge: 6.8,
  roof: 'gable',
  overhang: 0.19,
  wall: 'gault:#b69876',
  cover: 'concrete:#594e46',
  head: 2.29,
  frame: '#e7e6df',
  trim: '#efece2',
  gutter: '#55514a',
  sill: '#ddd5bf',
  glazing: 'top',
  usual: ['Wnw'],
  street: ['WwFwW', 'WwRwW'],
  sizes: { W: [2.39, 1.37, 3], w: [1.54, 1.34, 2], n: [0.78, 1.36, 1], F: [2.56, 2.24, 5], R: [2.56, 2.24, 3] },
  canopy: 'none',
}
const staggered: BlockOptions = {
  ...flats,
  front: 5,
  walls: { 1: ['Wnw'], 3: ['wW'], 4: ['ns'] },
  wall: 'brick:#aa7c5d',
}
export default {
  blocks: [
    ['w891095794', 'councilFlats', staggered],
    ['w891095789', 'councilFlats', { ...staggered, wall: 'brick:#a97b62', ridge: 6.91 }],
    ['w176130528', 'councilFlats', { ...flats, front: 3, walls: { 2: ['nW'] } }],
    ['w176130534', 'councilFlats', { ...flats, front: 3, walls: { 2: ['nW'] }, wall: 'gault:#bb9f79' }],
    ['w176130532', 'councilFlats', { ...flats, front: 3, walls: { 2: ['ns'] }, ridge: 6.72 }],
  ],
} satisfies StreetStudy
