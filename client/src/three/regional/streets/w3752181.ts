import type { StreetStudy } from '../streetStudies'
import { flats } from '../raysonWay'
import { chalk } from '../whitehillRoad'

// Rayson Way north. The west gable appears in the February 2019
// listing at 16a and the later winter view down the green. The
// September 2024 view at 8a supplies the access strip and tall shrubs.
// https://www.geograph.org.uk/photo/6054211
// https://www.geograph.org.uk/photo/6518559
// https://www.rightmove.co.uk/house-prices/details/1e8634e6-a6e1-48a4-8f35-f9dd05dd881f
// https://www.rightmove.co.uk/house-prices/details/e0558681-6121-4a3c-82f8-d1f77d8b4cef
export default {
  surface: 'asphalt:#807f7a',
  tarmac: true,
  homes: [
    {
      ...flats,
      depth: 8.44,
      homes: [
        [
          'w430080136',
          'L',
          {
            garden: 'open',
            walls: { left: { ...flats.walls.left, door: 0.136 }, right: flats.walls.right },
            drive: 'none',
            paving: 'tarmac',
            add: [
              {
                at: [-1.61, 0.02, 7.86, 9.41],
                wing: {
                  roof: 'flat',
                  eaves: 2.44,
                  wall: 'plank:#754830',
                  trim: '#57524c',
                  walls: { front: {}, right: {}, left: {} },
                },
              },
            ],
          },
        ],
        ['w169573076', 'R', { drive: 'none', pickets: '#826953' }],
        [
          'w430080060',
          'L',
          { depth: 8.64, pickets: '#766145', wall: 'brick:#b97c51:#d3966b:0.38', cover: 'plain:#9c5942' },
        ],
        [
          'w169573078',
          'R',
          {
            depth: 8.64,
            garden: 'open',
            wall: 'brick:#c38354:#deb076:0.33',
            cover: 'plain:#9c5942',
            paint: chalk,
            drive: 'none',
            lower: [
              [0.264, 1.02, 2, 2.17, 0.93],
              [0.578, 0.44, 1, 2.15, 1.94],
              [0.806, 2.27, 3],
            ],
          },
        ],
        [
          'w430080543',
          'L',
          {
            depth: 8.74,
            door: 5.09,
            garden: 'open',
            drive: 'none',
            paving: 'concrete',
            wall: 'brick:#aa7450:#bb8c6e:0.43',
            cover: 'concrete:#65574b',
            walls: { left: { ...flats.walls.left, door: 0.119 }, right: flats.walls.right },
          },
        ],
        [
          'w169573074',
          'R',
          {
            depth: 8.74,
            door: 5.09,
            pickets: '#8a795b',
            cover: 'concrete:#65574b',
            drive: 'front',
            paving: 'flags',
          },
        ],
      ],
    },
    // Both houses turn to the old footpath as one block. Width,
    // roof and alignment are measured. Doors follow the nearer pairs.
    {
      ...flats,
      depth: 8.8,
      ridge: 8.08,
      plot: 8.94,
      road: 'w233687205',
      homes: [
        ['w430080373', 'L', { garden: 'hedge', wall: 'brick:#b07c54' }],
        ['w169573077', 'R', { garden: 'picket', paint: '#506351' }],
      ],
    },
  ],
} satisfies StreetStudy
