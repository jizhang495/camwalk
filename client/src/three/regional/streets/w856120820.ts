import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// North end of Grand Central, south of the Rustat–Clifton cycleway.
// Two gardens separated by the long range. EA 1 m readings give flat
// roofs around 9 m on the paired blocks and 6.2 m on the smaller pairs.
// The long range is an estimate from these neighbours and the scheme's
// mix of flats and duplexes. OSM, 16 Dec 2026, for the footprints and paths.
// Savills 2017 and 2016 sales photographs for the brick, grey metal,
// broad balcony doors and glass balustrades. Exact bay counts, materials
// per range, door positions and approach paths remain estimates.
// https://assets.savills.com/properties/GBCARSCAS170210/CAS170210_CAS17002634.PDF
// https://media.onthemarket.com/properties/3078124/doc_1_2.pdf
const court = {
  floors: 3,
  parapet: 0.32,
  mitrePaths: true,
  wall: 'gault:#c1ac8b',
  panel: 'zinc:#778481',
  frame: '#4c5657',
  trim: '#71817d',
  rail: 'glass',
  slab: '#627572',
  canopy: 'slab',
  balcony: [1.28],
  sizes: { F: [1.32, 2.11, 2], B: [2.24, 2.12, 3], J: [1.75, 2.04, 2] },
  finishes: { s: 'zinc:#74817e' },
} satisfies BlockOptions
const pair = {
  ...court,
  floors: 2,
  eaves: 5.94,
  front: 0,
  door: '#415353',
  walls: { 0: ['Fw', 'dF'], 2: ['wF', 'FF'] },
  usual: ['.n.', '...'],
} satisfies BlockOptions

export default {
  blocks: [
    // Both entrances look into the north garden. Keep the outer
    // projections away from the cycleway and the Clifton Road kerb.
    [
      'w856120827',
      'cityFlats',
      {
        ...court,
        front: 0,
        eaves: 8.72,
        walls: { 0: ['BFwgFB', 'FFwDFF'], 1: ['wJw', 'wFw'], 2: ['JFwJFw', 'FFwFFw'], 3: ['F.w'] },
        clad: { 0: ['...s..'] },
      },
    ],
    [
      'w439465582',
      'cityFlats',
      {
        ...court,
        front: 2,
        eaves: 8.8,
        walls: { 0: ['wFJwFJ', 'wFFwFF'], 1: ['wJw', 'wFw'], 2: ['BFgwFB', 'FFDwFF'], 3: ['w.F'] },
        clad: { 2: ['..s...'] },
      },
    ],
    // The cross wing projects to the north. Leave the narrow east
    // return against the higher pair solid.
    [
      'w439466048',
      'cityFlats',
      {
        ...court,
        front: 7,
        floors: 4,
        eaves: 11.64,
        upper: 'zinc:#778281',
        walls: {
          1: ['BFwBF', 'FFwFF'],
          2: ['Fw'],
          3: ['FwwF', 'JwwJ'],
          4: ['wF'],
          5: ['BFwBF', 'FFwFF'],
          6: ['wnJ', 'wnF'],
          7: ['BFwBgFwBFgBwFB', 'FFwFDFwFFDFwFF'],
        },
        clad: { 7: ['....s....s....'] },
        plant: [[22, 9, 4, 3.4, 0.75]],
      },
    ],
    // Duplexes and houses. Two taller units at the end of the
    // long range face east. The western pair turns into the garden.
    [
      'w856120832',
      'cityFlats',
      {
        ...pair,
        floors: 3,
        eaves: 8.76,
        upper: 'zinc:#748382',
        walls: { 0: ['wJ', 'wF', 'Fd'], 1: ['.n.', '...'] },
      },
    ],
    [
      'w856120833',
      'cityFlats',
      {
        ...pair,
        floors: 3,
        eaves: 8.76,
        upper: 'zinc:#748382',
        walls: { 0: ['Jw', 'Fw', 'dF'], 3: ['.n.', '...'] },
      },
    ],
    [
      'w856120834',
      'cityFlats',
      {
        ...pair,
        front: 2,
        door: '#4e5c61',
        walls: { 0: ['wF', 'FF'], 2: ['Fw', 'dF'] },
      },
    ],
    [
      'w856120835',
      'cityFlats',
      {
        ...pair,
        front: 2,
        walls: { 0: ['Fw', 'FF'], 2: ['wF', 'Fd'] },
      },
    ],
    ['w856120836', 'cityFlats', { ...pair, door: '#535456' }],
    [
      'w856120837',
      'cityFlats',
      {
        ...pair,
        walls: { 0: ['wF', 'Fd'], 2: ['Fw', 'FF'] },
      },
    ],
  ],
} satisfies StreetStudy
