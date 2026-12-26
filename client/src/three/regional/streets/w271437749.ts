import type { BlockOptions, Picture } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Pym Court from the service lane round to Cromwell Road. Cambridge
// Planning Committee 8 February 2012, 11/0902/REM §§2.3–2.12 gives
// dimensions, changes of height, stair cores, storage and balconies.
// https://democracy.cambridge.gov.uk/documents/s8872/171%20-%20211%20Cromwell%20Rd_lores.pdf
// The December 2015 draft Ridgeons SPD §2.8 fig 93 shows buff brick,
// render, glass and solar panels. Brown brick tones follow the Pym
// Court reference used by the flats kit.
// https://www.cambridge.gov.uk/media/2458/ridgeons_site_cromwell_road_spdv2.pdf#page=47
// https://www.geograph.org.uk/photo/4803289
//
// Follow the December 2026 OSM outlines where they depart from that
// scheme. Compare parapets with the EA 1 m ranges (flight date unknown).
// Window rhythm, side entrances, screen colours, plant and link uses
// are estimates. The unnamed service building is one level on the map.
const ivory = 'render:#e7e5dc'
const chestnut = 'brick:#a0795c'
const buff = 'gault:#b89a76'
const grey = 'zinc:#757d80'
const avenue: BlockOptions = {
  wall: chestnut,
  cover: 'felt:#777977',
  trim: '#989997',
  frame: '#42484a',
  door: '#445053',
  panel: 'board:#696e70',
  slab: '#b9baba',
  rail: 'glass',
  parapet: 0.27,
  overhang: 0.1,
  balcony: [1.37],
  pitch: 3.05,
  usual: ['.'],
  finishes: { r: ivory, z: grey },
  sizes: { F: [1.19, 2.06, 1], P: [1.2, 1.54, 2], n: [0.68, 1.45, 1] },
}
const core: Picture = ['g']
const render: Picture = ['r']
const stairFinish = {
  2: render,
  3: render,
  4: render,
  5: render,
  6: render,
  7: render,
  9: render,
  10: render,
  11: render,
  12: render,
  13: render,
  14: render,
  15: render,
}
const setBack: BlockOptions = {
  ...avenue,
  front: 3,
  floors: 4,
  eaves: 11.52,
  ridge: 11.52,
  parapet: 0.5,
  top: { back: 3.6, keep: [1], wall: ivory, high: 3.05, usual: ['Fw'], walls: { 1: ['nwwgn'], 3: ['FJFFJ'] } },
}

export default {
  blocks: [
    // A and C. Stair glazing on the straight cheeks of each mapped curve.
    // Their steps run in opposite directions, down away from the central green.
    [
      'w346940828',
      'cityFlats',
      {
        ...avenue,
        front: 18,
        floors: 4,
        eaves: 11.76,
        ridge: 11.76,
        bars: [{ at: [-1, 37, -1, 17], eaves: 8.91, ridge: 8.91 }, { at: [-1, 18.15, -1, 17] }],
        walls: {
          0: ['nJF', 'nFF'],
          1: ['FP', 'FL'],
          2: core,
          7: core,
          8: ['wPwwPw', 'DLwwLD'],
          9: core,
          15: core,
          16: ['PF', 'LF'],
          17: ['Fnw'],
          18: ['FBPFwBBwFPBF', 'FFFFwFFwFFFF'],
        },
        clad: { ...stairFinish, 0: ['.rr', '.rr'], 18: ['...rr..rr...', '...rr..rr...'] },
        plant: [[9, 7.1, 3.1, 2, 0.82]],
      },
    ],
    [
      'w251921814',
      'cityFlats',
      {
        ...avenue,
        front: 19,
        floors: 6,
        eaves: 17.36,
        ridge: 17.36,
        bars: [{ at: [-1, 37, -1, 17], eaves: 14.6, ridge: 14.6 }, { at: [18.11, 37, -1, 17] }],
        walls: {
          0: ['wnFw'],
          1: ['Pw', 'PL'],
          2: core,
          7: core,
          8: ['FPwwPF', 'DLwwLD'],
          9: core,
          16: core,
          17: ['wP', 'LP'],
          18: ['wFnw'],
          19: ['FBwPFBwFPwBF', 'FFwFFFwFFwFF'],
        },
        clad: { ...stairFinish, 16: render, 18: ['rr..'], 19: ['..rr....rr..'] },
        plant: [
          [9.1, 7.4, 2.8, 2.3, 0.88],
          [26.7, 7.3, 2.8, 2.3, 0.88],
        ],
      },
    ],
    // B sits across the end of the space with balconies on the short returns.
    [
      'w241555584',
      'cityFlats',
      {
        ...avenue,
        front: 1,
        solar: 12,
        wall: buff,
        eaves: 11.26,
        ridge: 11.26,
        walls: {
          0: ['BFwFB', 'FFwFF'],
          1: ['FPggPF', 'FLD.LF'],
          2: ['BFwFB', 'FFwFF'],
          3: ['FJwPwJF', 'FFwPwFF'],
        },
        clad: { 1: ['..rr..'], 3: ['rr...rr'] },
        plant: [[8, 6, 3, 2.8, 0.84]],
      },
    ],
    // E and F share the same inset fifth floor, stair glazing and high sills
    // towards the neighbouring sports hall. The mapped links close both gaps.
    [
      'w294203469',
      'cityFlats',
      {
        ...setBack,
        walls: { 1: ['nwgwgnw', 'nwgLgww'], 2: ['wFBnF', 'wFFnF'], 3: ['BFwgwPFB', 'FFLDLFFw'] },
        clad: { 1: ['..z.z..'], 2: ['.rr..'], 3: ['rr....rr'] },
      },
    ],
    [
      'w294203466',
      'cityFlats',
      {
        ...setBack,
        eaves: 11.48,
        ridge: 11.48,
        walls: { 1: ['wngwgwn', 'wngLgwn'], 3: ['BFPwgwFB', 'wFFLDLFF'] },
        clad: { 1: ['..z.z..'], 3: ['rr....rr'] },
      },
    ],
    [
      'w1185843132',
      'store',
      {
        front: 2,
        eaves: 2.73,
        ridge: 2.73,
        wall: chestnut,
        cover: 'felt:#64696b',
        trim: '#6c7274',
        walls: { 2: ['L'], 3: ['s'] },
      },
    ],
    // G. The tall arm and the lower return meet on the avenue corner.
    [
      'w294203471',
      'cityFlats',
      {
        ...avenue,
        front: 3,
        wall: buff,
        solar: 8,
        eaves: 11.52,
        ridge: 11.52,
        walls: { 1: ['ngwFw', 'ngLLw'], 3: ['FJgPB', 'FFDPF'] },
        clad: { 3: ['...rr'] },
      },
    ],
    [
      'w271157115',
      'cityFlats',
      {
        ...avenue,
        front: 0,
        wall: buff,
        floors: 3,
        eaves: 9.28,
        ridge: 9.28,
        walls: { 0: ['FBPgwJF', 'FFPDwFF'], 2: ['...nww'], 3: ['JPF', 'FPF'] },
        clad: { 0: ['rr..z..'], 3: ['..r'] },
      },
    ],
  ],
  homes: [
    // Fig 102 counts nine houses in all. Treat the four narrower
    // residential outlines linking E, F and G as three-storey homes.
    {
      type: 'cubeTown',
      road: 'w251921812',
      edge: 3,
      depth: 10.14,
      eaves: 8.49,
      ridge: 8.49,
      parapet: 0.39,
      wall: buff,
      upper: ivory,
      split: 2.81,
      frame: '#494e50',
      lower: [[0.692, 1.51, 2]],
      upperWindows: [
        [0.24, 0.79, 1],
        [0.69, 1.56, 2, 5.03, 2.03],
      ],
      door: 1,
      drive: 'none',
      garden: 'open',
      screen: false,
      homes: [
        ['w294203470', 'R', { paint: '#35444c' }],
        ['w294203465', 'L', { paint: '#504640' }],
        ['w294203468', 'R', { road: 'w251921812.2', depth: 10, paint: '#494445' }],
        ['w294203467', 'L', { road: 'w251921812.2', depth: 10, paint: '#34444b' }],
      ],
    },
    // H. Five houses, 9.6 m to the parapet in the report. Set the ginnel
    // towards the left of the wider middle house and its door to the right.
    {
      type: 'cubeTown',
      road: 'w824240993',
      edge: 0,
      depth: 9.18,
      eaves: 9.23,
      ridge: 9.23,
      parapet: 0.37,
      wall: buff,
      frame: '#444a4c',
      doorStyle: 'tall',
      paint: '#415458',
      lower: [[0.695, 1.65, 2]],
      garden: 'beds',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w271157119',
          'LRRLR',
          {
            at: [4.77, 9.53, 15.58, 20.37],
            each: {
              0: { paint: '#384449' },
              1: { paint: '#62493c', upper: ivory, split: 3.03 },
              2: { passage: [0.84, 1.35], lower: [[0.487, 1.73, 2]], paint: '#354647' },
              3: { paint: '#62493c', upper: ivory, split: 3.03 },
              4: { paint: '#3f5058', walls: { right: { upper: [[0.39, 1.05, 1]] } } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
