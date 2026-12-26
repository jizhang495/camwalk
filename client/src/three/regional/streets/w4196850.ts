import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// West of the end of Corfe Close. OSM at b4224293 gives three offset
// L plans and the pebble surface. Keep the cross wings, blank the 6 m
// party walls and put the doors on the recessed returns. EA 2022
// composite has 4.6–7.1 m and 5.8–7.3 m on the second and third. No fit
// on the first. Roof directions, door positions, infill and colours are
// estimates. No house numbers or continuing street beyond the end.
const close: BlockOptions = {
  floors: 2,
  wall: 'gault:#bfa581',
  cover: 'concrete:#64584e',
  frame: '#e1dfd6',
  canopy: 'hood',
  pitch: 3.3,
  usual: ['ws'],
  bands: [[2.63, 0.12, 'brick:#92543a']],
  sizes: { W: [2.16, 1.24, 3] },
}

export default {
  blocks: [
    [
      'w172138993',
      'courtFlats',
      {
        ...close,
        front: 1,
        eaves: 5.2,
        ridge: 7.25,
        door: '#4d5e5c',
        walls: { 0: ['.'], 1: ['wWw', 'wWD'], 2: ['wW'], 3: ['W'], 4: ['sww'] },
        bars: [
          { edge: 7, deep: 6.3, more: [0.4, 0.4] },
          { edge: 4, deep: 6.1, more: [0.25, 0.25] },
        ],
      },
    ],
    [
      'w173297365',
      'courtFlats',
      {
        ...close,
        front: 3,
        eaves: 4.95,
        ridge: 7.1,
        door: '#734333',
        wall: 'brick:#af8063',
        walls: { 2: ['.'], 3: ['wWWs', 'dWWs'], 5: ['s'], 6: ['.'] },
        bars: [
          { edge: 3, deep: 6.5, more: [0.4, 0.4] },
          { edge: 7, deep: 6.2, more: [0.2, 0.2] },
        ],
      },
    ],
    [
      'w173297366',
      'courtFlats',
      {
        ...close,
        front: 4,
        eaves: 5.8,
        ridge: 7.3,
        door: '#304553',
        walls: { 0: ['Ww'], 3: ['W'], 4: ['swW', 'sdW'], 6: ['.'], 7: ['wWs'] },
        bars: [
          { edge: 7, deep: 7.4, more: [0.4, 0.4] },
          { edge: 2, deep: 5.8, more: [0.4, 0.4] },
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
