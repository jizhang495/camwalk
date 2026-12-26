import type { StreetStudy } from '../streetStudies'

// Private services either side of the University Printing House approach.
// The garage and kiosk lack reliable roof returns. Heights, number of
// shutters, colours and the kiosk opening are estimates on the b4224293
// OSM outlines. The long run faces the drives north of the service loop.
export default {
  blocks: [
    [
      'w160916786',
      'store',
      {
        front: 2,
        eaves: 2.69,
        wall: 'gault:#bfaf8c',
        cover: 'felt:#666b67',
        walls: { 2: ['GGGGGGGGGLGGGGGGGGG'] },
        garageDoor: '#6c7473',
        door: '#53605c',
        trim: '#4f585a',
      },
    ],
    [
      'w160916790',
      'store',
      {
        front: 2,
        eaves: 2.82,
        wall: 'board:#858981',
        cover: 'zinc:#606663',
        walls: { 2: ['wdw'], 1: ['s'] },
        door: '#3b534a',
        frame: '#535755',
      },
    ],
  ],
} satisfies StreetStudy
