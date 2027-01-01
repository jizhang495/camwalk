import type { StreetStudy } from '../streetStudies'
import { flats } from '../raysonWay'

// Rayson Way south. The long red walls enclose two side-by-side
// groups of flats each. Keep upper entrances private. No.15a has
// a hedge growing behind the timber fence, with a clear gate to
// its short concrete door hood. Listing from December 2023.
// https://www.rightmove.co.uk/house-prices/details/c8bce67a-d333-4eb7-bddb-58204f3ce302
// The oblique return and its low side windows are visible in Abbey
// People's planting photographs of April 2025.
// https://abbeypeople.org.uk/barnwell-verge/
export default {
  surface: 'asphalt:#87847f',
  tarmac: true,
  homes: [
    {
      ...flats,
      edge: 2,
      depth: 8.83,
      homes: [
        [
          'w169573081',
          'LR',
          {
            depth: 8.88,
            garden: 'open',
            wall: 'brick:#b27a5c:#c38c68:0.4',
            cover: 'concrete:#786456',
            each: {
              1: { walls: { left: flats.walls.left, right: { ...flats.walls.right, door: 0.875 } } },
            },
          },
        ],
        [
          'w169573075',
          'LR',
          {
            depth: 8.73,
            cover: 'plain:#8b5944',
            pickets: '#7d694d',
            each: {
              0: { paint: '#425465' },
              1: { garden: 'hedge', paint: '#4e5942' },
            },
          },
        ],
        [
          'w169573072',
          'LR',
          { pickets: '#918066', cover: 'concrete:#826c5b', each: { 0: { paint: '#815032' } } },
        ],
      ],
    },
    {
      ...flats,
      edge: 1,
      depth: 8.77,
      plot: 4.73,
      road: 'w52015560',
      homes: [
        [
          'w169573079',
          'LR',
          {
            garden: 'open',
            each: {
              // A narrow window under a flat roof just behind the gable.
              // The low returns at 5.8–7.2 m back confirm the store.
              0: {
                add: [
                  {
                    at: [-3.07, 0.02, 5.58, 8.01],
                    wing: {
                      roof: 'flat',
                      eaves: 2.32,
                      trim: '#54514b',
                      walls: { front: { lower: [[0.69, 0.69, 2, 2.03, 0.83]] }, left: {}, right: {} },
                    },
                  },
                ],
              },
              1: { garden: 'hedge', paint: '#46594c' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
