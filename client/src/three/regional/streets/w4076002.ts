import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// N Chadwick, Gilbert Close. Tall stair screens and recessed entrances
// on the north side, a rendered return with high sill windows opposite.
// https://www.geograph.org.uk/photo/6659050
// https://www.geograph.org.uk/photo/5936242
// https://www.geograph.org.uk/photo/5337274
// EA 2022 TL4060. The narrow middle link and the eastern rear range
// share the scale of the road wing. Their window spacing is inferred.
const buff: BlockOptions = {
  floors: 2,
  eaves: 5.27,
  ridge: 6.71,
  overhang: 0.19,
  wall: 'gault:#b49a79:#a38b71:0.45',
  cover: 'concrete:#565049',
  trim: '#6a6155',
  gutter: '#544c46',
  head: 2.32,
  frame: '#e9e9e4',
  sill: '#d8d6cd',
  panel: 'brick:#7d644b',
  canopy: 'none',
  glazing: 'top',
  sizes: {
    W: [2.19, 1.37, 3],
    w: [1.44, 1.34, 2],
    n: [0.85, 1.36, 1],
    F: [3.14, 2.28, 6],
    R: [3.14, 2.28, 3],
    s: [1.3, 0.54, 2],
  },
  usual: ['wnW'],
  paths: false,
}
const stairs = ['WwnFnwW', 'WwnRnwW']
export default {
  tarmac: true,
  posts: [[0, 1, 11.85, 'lamp', 0.29, 5.45]],
  blocks: [
    [
      'w121176527',
      'councilFlats',
      {
        ...buff,
        front: 0,
        widths: { 0: [3.82, 3.14, 2.63, 3.47, 1.78, 2.22, 3.5] },
        walls: { 0: stairs, 1: ['nw'], 5: ['WnW'], 7: ['wWw'], 11: ['WnW'] },
      },
    ],
    [
      'w175730282',
      'councilFlats',
      { ...buff, front: 3, street: ['wWw'], walls: { 1: ['Wnw'], 2: ['.'], 0: ['.'] } },
    ],
    [
      'w175730268',
      'councilFlats',
      { ...buff, front: 5, walls: { 5: stairs, 0: ['Wnw'], 4: ['.'], 6: ['Wnw'], 10: ['nwW'], 11: ['Wnw'] } },
    ],
    [
      'w175730272',
      'councilFlats',
      {
        ...buff,
        front: 9,
        wall: 'render:#d5ccac',
        walls: { 9: ['WwwW', 'WDwW'], 10: ['s'], 2: ['nw'], 11: ['Wn'] },
        ridge: 6.87,
      },
    ],

    [
      'w175730265',
      'councilFlats',
      {
        ...buff,
        front: 1,
        street: ['Wn'],
        wall: 'render:#d5ccac',
        ridge: 6.87,
        walls: { 1: ['Wnw'], 2: ['.'] },
      },
    ],
    [
      'w175730263',
      'councilFlats',
      {
        ...buff,
        front: 3,
        street: ['wW'],
        wall: 'render:#d5ccac',
        ridge: 6.87,
        walls: { 3: ['wn'], 1: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
