import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Railway stores seen from the car park, cycle bridge and station. OpenStreetMap
// footprints at b4224293, EA regional roof ranges 5.7–9.5 m on the pitched shed
// and level roofs at 3.0 and 3.1 m on the two long modules beyond the platforms.
// John Sutton records yellow brick around the old depot on 12 April 2010
// (https://www.geograph.org.uk/photo/1800421). It is a local material reference,
// not an identification of the surviving shed. Services, side lights, paint,
// door locations and the heights of all four smaller cabins are estimates.
// The mapped single-storey shed retains its full 5.7 m to eaves for the tall shutters.
// No access routes to the railway side.
const cabin = {
  front: 2,
  wall: 'board:#9eaaa4',
  trim: '#596566',
  cover: 'zinc:#697376',
  frame: '#42525a',
  door: '#3d5659',
  overhang: 0.15,
  sizes: { s: [1.1, 0.64, 2], L: [1.46, 2.16, 0] },
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w45195303',
      'store',
      {
        front: 3,
        eaves: 5.7,
        ridge: 9.5,
        roof: 'gable',
        ridges: 'across',
        wall: 'gault:#ad936f',
        cover: 'slate:#555957',
        trim: '#555851',
        bands: [
          [0.55, 0.29, 'brick:#74594c'],
          [5.24, 0.2, 'brick:#825747'],
        ],
        overhang: 0.26,
        garageDoor: '#4c5753',
        frame: '#443f36',
        door: '#475755',
        head: 4.58,
        sizes: { G: [4.15, 4.45, 0], W: [1.85, 2.7, 4], s: [1.35, 1.1, 3] },
        walls: { 0: ['WWWWWW'], 1: ['.s.', 'sLs'], 2: ['WWWWWW'], 3: ['.s.', 'G.G'] },
        widths: { 3: [5.66, 2.2, 5.66] },
        roofLights: 5.65,
      },
    ],
    [
      'w1337816002',
      'store',
      { ...cabin, eaves: 2.86, wall: 'zinc:#92978e', walls: { 2: ['LsL'], 0: ['..s'] } },
    ],
    // A long low run and the narrower linked pair south of it. Leave the
    // joint at edges 3 and 1 blind.
    [
      'w1337815996',
      'store',
      {
        ...cabin,
        eaves: 3,
        walls: { 2: ['swLwwswLwwswLwwswLww'], 1: ['L.'], 0: ['s..ws..ws..ws..ws..w'], 3: ['.s'] },
        plant: [
          [9.6, 3.8, 2.3, 1.75, 0.54],
          [35, 3.8, 2.3, 1.75, 0.54],
        ],
      },
    ],
    [
      'w1337815997',
      'store',
      { ...cabin, eaves: 3.1, walls: { 2: ['wLw'], 0: ['s.s'], 3: ['.w'] }, door: '#5e5f53' },
    ],
    [
      'w1337815999',
      'store',
      { ...cabin, eaves: 2.85, walls: { 2: ['wsLwLw'], 0: ['s..s..'] }, wall: 'board:#a2a69e' },
    ],
    ['w1337815998', 'store', { ...cabin, eaves: 3.05, walls: { 2: ['Ls'], 3: ['w'] }, door: '#4b5764' }],
    // Separate hut beside the southern tracks, viewed across The Railyard.
    [
      'w1337815995',
      'store',
      { ...cabin, eaves: 2.65, walls: { 2: ['sLLs'], 0: ['s.s'] }, cover: 'felt:#545956' },
    ],
  ],
} satisfies StreetStudy
