import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The green north of Hazelwood Close. Richard Vince, 2018.
// https://www.geograph.org.uk/photo/5694983
// Narrow paired end windows, wider two-light windows on the stepped
// front, white frames and dark concrete tiles. EA TL4060 2022 gives two
// levels and shallow ridges to the less visible ranges across the road.
// https://www.geograph.org.uk/photo/6659047
// https://www.geograph.org.uk/photo/5936237
// https://www.geograph.org.uk/photo/5226725
const flats: BlockOptions = {
  floors: 2,
  eaves: 5.3,
  ridge: 6.91,
  overhang: 0.2,
  head: 2.33,
  wall: 'brick:#ad7b5d',
  cover: 'concrete:#544944',
  trim: '#635a50',
  gutter: '#4f453d',
  frame: '#e7e6df',
  sill: '#d9d6c6',
  panel: 'brick:#71523f',
  canopy: 'none',
  glazing: 'top',
  sizes: { W: [2.16, 1.37, 3], w: [1.43, 1.36, 2], n: [0.84, 1.4, 1], F: [2.51, 2.24, 4], R: [2.51, 2.24, 3] },
  usual: ['wnW'],
  street: ['WnFnW', 'WnRnW'],
  paths: false,
}
// Short two-storey links with the through passages underneath.
// The glazed stair can be seen past the west gable in 5226725.
// The separate low screen in 5694983 follows the turn of the walk.
const link: BlockOptions = {
  wall: 'brick:#a07355',
  floors: 2,
  eaves: 5.14,
  ridge: 5.14,
  cover: 'felt:#767465',
  trim: '#75645b',
  frame: '#eeece7',
  door: '#594639',
  overhang: 0.05,
  head: 2.21,
  sizes: { T: [1.5, 2.19, 0], g: [2.16, 2.22, 3] },
}
const green: BlockOptions = {
  ...flats,
  front: 1,
  walls: { 1: ['wnwn'], 3: ['wWsWsW', 'wWnDwW'], 4: ['n'], 5: ['wn'] },
}
export default {
  tarmac: true,
  posts: [[1, -1, 9.55, 'lamp', 0.27, 5.78]],
  blocks: [
    ['w891095810', 'councilFlats', { ...green, wall: 'brick:#aa7857' }],
    ['w891095815', 'councilFlats', green],
    [
      'w891095823',
      'councilFlats',
      { ...flats, front: 5, walls: { 5: ['WwsWsw', 'wWdwnW'], 2: ['Wnw'], 3: ['.'] }, wall: 'brick:#a97858' },
    ],
    [
      'w891095820',
      'councilFlats',
      {
        ...flats,
        front: 0,
        walls: { 0: ['wWsW', 'wWdw'], 2: ['wWnwW'], 6: ['Wws', 'WwD'] },
        wall: 'brick:#a8785b',
      },
    ],
    [
      'w176130530',
      'councilFlats',
      { ...flats, front: 1, wall: 'brick:#a87557', ridge: 6.78, walls: { 2: ['nW'] } },
    ],
    ['w176130537', 'councilFlats', { ...flats, front: 0, wall: 'brick:#ad7e60', ridge: 6.78 }],

    [
      'w891095826',
      'councilFlats',
      {
        ...flats,
        front: 1,
        walls: { 1: ['wnwn'], 2: ['n'], 3: ['wWnWsW', 'wWdWwW'], 5: ['wn'] },
        wall: 'brick:#a97154',
      },
    ],
    [
      'w176130535',
      'councilFlats',
      { ...flats, front: 1, wall: 'brick:#ad7c62', ridge: 6.78, walls: { 0: ['nW'] } },
    ],
    [
      'w891095813',
      'store',
      { ...link, front: 7, widths: { 7: [2.98, 1.78, 1.84] }, walls: { 7: ['Wws', 'WDn'], 0: ['g'] } },
    ],
    ['w891095809', 'store', { ...link, front: 7, walls: { 7: ['Wws', 'Wdn'], 0: ['g'], 2: ['.', 'T'] } }],
    ['w891095832', 'store', { ...link, front: 4, walls: { 4: ['s', 'L'], 0: ['.', 'T'], 10: ['g'] } }],
    ['w891095802', 'store', { ...link, front: 4, walls: { 4: ['s', 'L'], 6: ['.', 'T'], 10: ['g'] } }],
    [
      'w136507630',
      'store',
      {
        ...link,
        front: 0,
        walls: { 0: ['...', '.T.'] },
        sizes: { T: [2.03, 2.33, 0] },
      },
    ],
  ],
} satisfies StreetStudy
