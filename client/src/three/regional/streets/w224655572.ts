import type { StreetStudy } from '../streetStudies'

// The Cantabrigian boathouse faces SE at the river. Its approach w224655572
// is from Pepys Court, separate from the housing on Lynfield Lane.
// https://cantabsrowing.org.uk/about/find-us/ (checked 26 Dec 2026).
// The very end houses turn back to the lane, with no connecting route.
// OSM 16 Dec 2026 and EA 2022 roof ranges. Continue the brick and tiles
// in w4008123. Bay counts, cladding, door and garage positions, garden
// paving and wing roofs are inferred. No signed entrances or new routes.
const tile = 'concrete:#665048'
const russet = 'brick:#aa6f4f'
const buff = 'gault:#c7a678'
export default {
  homes: [
    // The two long front wings come right up to the outside of the elbow.
    // Place the entrances in the recessed part of each outline.
    {
      type: 'leanPorch',
      edge: 0,
      road: 'w4008123',
      roof: 'hip',
      eaves: 5.8,
      ridge: 9.2,
      depth: 9.32,
      cover: tile,
      wall: russet,
      door: 2.96,
      porch: 'hood',
      drive: 'none',
      garden: 'open',
      lower: [[0.32, 1.61, 3]],
      upperWindows: [
        [0.24, 1.42, 2],
        [0.67, 1.14, 2],
      ],
      front: { eaves: 5.38, ridge: 8.71, roof: 'gable', garage: true },
      side: [5.54, 8.72, 'hip'],
      rear: [5.43, 8.78, 'hip'],
      homes: [
        // Outside the bend the centreline falls outside the front's span.
        // A straight 8.67 m path meets the pavement behind the kerb.
        ['w135695833', 'R', { paint: '#4e5744', plot: 8.67 }],
        ['w135695842', 'R', { wall: buff, eaves: 5.6, ridge: 9.1, depth: 9.12, paint: '#49433b', door: 3.13 }],
      ],
    },
    {
      type: 'leanPorch',
      edge: 0,
      road: 'w4008123',
      eaves: 5.7,
      ridge: 9,
      roof: 'hip',
      depth: 8.48,
      cover: tile,
      wall: buff,
      garden: 'open',
      drive: 'none',
      door: 2.15,
      porch: 'hood',
      front: { eaves: 5.51, ridge: 8.73, roof: 'gable', garage: true },
      side: [5.46, 8.72, 'hip'],
      rear: [5.39, 8.39, 'hip'],
      lower: [[0.69, 2.14, 3]],
      upperWindows: [
        [0.24, 1.38, 2],
        [0.71, 1.83, 3],
      ],
      homes: [['w135695840', 'L', { paint: '#333f4a' }]],
    },
    {
      type: 'leanPorch',
      road: 'w135673339',
      edge: 7,
      depth: 6.19,
      eaves: 5.1,
      ridge: 9.4,
      cover: tile,
      wall: russet,
      roof: 'hip',
      side: [5.1, 8.56, 'hip'],
      rear: [5.09, 8.86, 'hip'],
      // The short return looks into the back wing. Keep one landing
      // light there and reserve the wider casements for the street.
      walls: { right: { lower: [], upper: [[0.5, 0.74, 1]] } },
      drive: 'none',
      garden: 'open',
      porch: 'none',
      door: 3.73,
      lower: [
        [0.18, 1.85, 2],
        [0.78, 2.01, 2],
      ],
      upperWindows: [
        [0.16, 1.61, 2],
        [0.44, 0.94, 1],
        [0.78, 1.81, 2],
      ],
      homes: [['w135695822', 'L', { frame: '#ebe4d9', paint: '#543a31' }]],
    },
  ],
  blocks: [
    // Set back beyond the lane. The approach is uncertain so stop at
    // the actual house, with a separate roof on the short return.
    [
      'w135699015',
      'store',
      {
        front: 5,
        eaves: 5.7,
        ridge: 8,
        floors: 2,
        roof: 'hip',
        wall: buff,
        cover: tile,
        frame: '#edeae2',
        door: '#415248',
        glazing: 'top',
        canopy: 'hood',
        trim: '#ddd8cf',
        walls: { 0: ['w'], 1: ['ww', 'Gw'], 2: ['s.wW'], 3: ['WwWWw', 'WFwWw'], 4: ['w.'], 5: ['Www', 'WDw'] },
      },
    ],
    [
      'w14023442',
      'store',
      {
        front: 0,
        eaves: 4.1,
        ridge: 6.5,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#6b7170',
        wall: 'plank:#83614b',
        trim: '#e5e2da',
        door: '#3b4945',
        garageDoor: '#324f62',
        frame: '#d4d8cc',
        head: 3.54,
        bands: [
          [0.53, 1.07, 'brick:#8c5b47'],
          [3.87, 0.14, 'board:#d9dad4'],
        ],
        walls: { 0: ['GGG'], 1: ['.s.s.s.'], 2: ['L.ss'], 3: ['d.s.s.s'] },
        sizes: { G: [3.56, 3.39, 0], s: [1.68, 0.54, 2] },
      },
    ],
  ],
} satisfies StreetStudy
