import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// The service loop behind the Veterinary School. Geometry and the private
// walks from the OSM extract of 16 December 2026. EA 2022 local height
// ranges at Soulsby (3.1–4.8), the square annex (4–6.9) and its neighbour
// (3.3 flat). The other four roofs have no fit. The glazing, doors, cladding,
// roof orientation and the short covered connections are estimates.
// Campus context in the University's 20 October 2025 anniversary account
// https://www.vet.cam.ac.uk/news/celebrating-70-years-cambridge-vet-school-building

const court: BlockOptions = {
  wall: 'brick:#a36a52',
  cover: 'slate:#655d56',
  roof: 'gable',
  trim: '#d8d5ca',
  frame: '#eeeee9',
  glazing: 'top',
  door: '#3e5c57',
  usual: ['sw'],
  street: ['w'],
  head: 2.44,
  overhang: 0.19,
  sizes: { w: [1.6, 1.43, 2], W: [2.23, 1.46, 3], s: [1.1, 0.6, 2] },
  paths: undefined,
  mitrePaths: true,
}

export default {
  blocks: [
    // Soulsby. The east-wing door stands on the walk round the north
    // side. The narrow links run below the eaves at either end.
    [
      'w164348269',
      'store',
      {
        ...court,
        front: 7,
        eaves: 3.1,
        ridge: 4.8,
        bars: [
          { edge: 7, deep: 10.7 },
          { edge: 10, deep: 11.19, ridge: 4.8 },
          { edge: 17, deep: 13.49, ridge: 4.68 },
          { edge: 3, deep: 6.41, roof: 'flat', eaves: 2.95 },
          { edge: 1, deep: 6.13, roof: 'flat', eaves: 2.8 },
          { edge: 14, deep: 6.33, roof: 'flat', eaves: 2.78 },
        ],
        walls: {
          0: ['swws'],
          3: ['WwW'],
          5: ['wws'],
          6: ['sWw'],
          7: ['WwwDwWW'],
          8: ['ws.'],
          10: ['wwwWwwwWw'],
          11: ['wWs'],
          12: ['WwWWsWwWw'],
          15: ['swW'],
          16: ['Lsww'],
          17: ['sWWwWs'],
        },
        canopy: 'slab',
        bands: [[0.34, 0.12, 'brick:#795041']],
      },
    ],
    // Recessed beds on either side of the central yard. The southwest
    // wall of the shorter range steps back by about 4.4 m.
    [
      'w129857443',
      'store',
      {
        ...court,
        front: 4,
        eaves: 3.27,
        ridge: 4.74,
        wall: 'brick:#a9785e',
        bars: [
          { edge: 5, deep: 6.31 },
          { edge: 3, deep: 10.66, ridge: 5.26 },
        ],
        walls: { 0: ['w.'], 1: ['wsww'], 2: ['s'], 3: ['wwws'], 4: ['wDw'], 5: ['WWsWWsWW'] },
      },
    ],
    [
      'w129857447',
      'store',
      {
        ...court,
        front: 5,
        eaves: 3.14,
        ridge: 4.63,
        wall: 'painted:#c9c5b9',
        cover: 'zinc:#727b79',
        bars: [
          { edge: 5, deep: 6.83 },
          { edge: 1, deep: 2.49, roof: 'lean', eaves: 2.72, ridge: 3.51 },
        ],
        walls: { 1: ['Ls'], 3: ['wsw'], 4: ['sw'], 5: ['wWwsWwDw'], 6: ['ss'], 7: ['Ww'] },
      },
    ],
    // Tiny service huts by the fork in w256159254 and the north walk.
    [
      'w164348452',
      'store',
      {
        front: 0,
        eaves: 2.45,
        roof: 'mono',
        ridge: 2.96,
        cover: 'zinc:#646968',
        wall: 'plank:#796657',
        door: '#505b57',
        walls: { 0: ['Ls'], 2: ['.s'] },
      },
    ],
    [
      'w364218273',
      'store',
      {
        front: 0,
        eaves: 2.59,
        wall: 'board:#737d72',
        cover: 'felt:#55534f',
        door: '#4f5950',
        walls: { 0: ['LL'], 1: ['s'] },
      },
    ],
    // Pair tight against the return walk beside the main teaching block.
    // The roof of the smaller building is below the eaves of the larger.
    [
      'w164348350',
      'store',
      {
        ...court,
        front: 2,
        eaves: 4,
        ridge: 6.9,
        roof: 'hip',
        head: 2.94,
        wall: 'brick:#a7705d',
        walls: { 0: ['ss.'], 1: ['wws'], 2: ['WDW'], 3: ['sww'] },
        bands: [[3.53, 0.16, 'render:#d4c6af']],
      },
    ],
    [
      'w164365649',
      'store',
      {
        front: 3,
        eaves: 3.3,
        wall: 'brick:#9f654e',
        door: '#405751',
        cover: 'felt:#5f6160',
        parapet: 0.19,
        walls: { 0: ['s'], 1: ['.s'], 3: ['Lw'] },
      },
    ],
  ],
} satisfies StreetStudy
