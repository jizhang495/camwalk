import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// William Smith Close, west and south courts. OSM b4224293 has paths right
// up to the stairs on both sides of each court. Keep those paths, including
// the ones between the wings. Eaves and ridges from the EA 1 m survey
// (11 December 2019), levelled over adjoining roofs.
// Pocock & Shaw, courtyard elevation (2021), buff over red with dark frames
// https://media.onthemarket.com/properties/10683867/1361446908/document-0.pdf
// End terrace, kitchen and bathroom to the front, open lawn (2025)
// https://fs-03.apex27.co.uk/data_ba05/listing_521555_0020_b8953353.pdf
// Window spacing, individual colours, tile profile and porch details estimated.
const red = 'brick:#9c5944'
const buff = 'gault:#d0b585'
const tiles = 'concrete:#695549'
const row = {
  wall: red,
  upper: buff,
  split: 2.53,
  cover: tiles,
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  porch: 'lean',
  door: 0.91,
  lower: [[0.68, 1.33, 2]],
  upperWindows: [
    [0.23, 0.65, 1],
    [0.68, 1.23, 2],
  ],
  flatBacks: true,
} satisfies HomeChange

const flats = {
  eaves: 7.95,
  ridge: 10.4,
  wall: buff,
  base: red,
  frame: '#503b32',
  door: '#49382d',
  trim: '#513d30',
  gutter: '#3d3734',
  bands: [
    [2.81, 0.14, red],
    [5.33, 0.15, red],
  ],
  cover: tiles,
  canopy: 'hood',
  glazing: 'top',
  sizes: { w: [1.24, 1.22, 2], W: [1.77, 1.27, 3], D: [1.34, 2.15, 1] },
  street: ['w'],
  usual: ['w'],
  paths: false,
} satisfies BlockOptions

export default {
  homes: [
    // Four north-facing houses on the south arm. The row continues
    // across the ownership line to the east. Stop at the last shared wall.
    {
      ...row,
      type: 'buffHouse',
      edge: 1,
      depth: 8.74,
      eaves: 4.97,
      ridge: 7.98,
      homes: [
        ['w1000340434', 'L', { paint: '#644331' }],
        ['w1000340435', 'R', { paint: '#485756', frame: '#e4e0da' }],
        ['w1000340436', 'L', { paint: '#4a352c', paving: 'gravel' }],
        ['w1000340437', 'R', { paint: '#4b4242' }],
      ],
    },
    // West-facing run at the bend. Keep the turn into the service drive open.
    {
      ...row,
      type: 'buffHouse',
      edge: 2,
      depth: 8.47,
      eaves: 4.98,
      ridge: 7.85,
      homes: [
        ['w1000340457', 'R', { paint: '#5f443e' }],
        ['w1000340458', 'L', { paint: '#423830', frame: '#e4ded2' }],
        ['w1000340459', 'R', { paint: '#5e342c', paving: 'block' }],
        ['w129860098', 'L', { paint: '#333e4d' }],
      ],
    },
  ],
  blocks: [
    // North of the parking court. The west gable has its own walk
    // (w1000340470). Two more end at opposite sides of the narrow link.
    [
      'w1000340480',
      'courtFlats',
      {
        ...flats,
        front: 2,
        ridges: 'across',
        walls: { 1: ['wWs'], 2: ['ngn', 'nDn'], 3: ['WwW'] },
      },
    ],
    [
      'w1000340481',
      'courtFlats',
      {
        ...flats,
        front: 11,
        bars: [
          { edge: 11, deep: 8.23 },
          { edge: 4, deep: 8.25, more: [0.15, 0], ridges: 'along' },
          { edge: 2, deep: 3.91, ridges: 'along', ridge: 9.36 },
        ],
        walls: {
          0: ['wsw'],
          1: ['ww'],
          2: ['g', 'D'],
          4: ['Ww'],
          6: ['wW'],
          7: ['s'],
          8: ['g', 'D'],
          9: ['sw'],
          11: ['WwwWwW'],
        },
      },
    ],
    [
      'w1000340482',
      'courtFlats',
      {
        ...flats,
        front: 2,
        // The steps here are set back 4.7 m from the end of w1000340471.
        paths: [
          [
            [6.44, 11.6],
            [6.64, 15.98],
          ],
        ],
        bars: [
          { edge: 2, deep: 8.28 },
          { edge: 6, deep: 5.15, ridges: 'across', ridge: 9.57 },
        ],
        walls: { 0: ['ws'], 2: ['WwwWw'], 3: ['wnw'], 4: ['ww'], 5: ['s'], 6: ['g', 'D'], 7: ['.'] },
      },
    ],

    // Three arms around the common lawn. Return blocks share the stairs
    // in the wings, with no extra door on the side facing Carter Bridge.
    [
      'w1000340496',
      'courtFlats',
      {
        ...flats,
        front: 0,
        eaves: 7.83,
        ridge: 9.95,
        walls: { 0: ['WswwW'], 1: ['ws'], 2: ['....w'], 3: ['Ww'] },
      },
    ],
    [
      'w1000340497',
      'courtFlats',
      {
        ...flats,
        front: 7,
        ridge: 10.32,
        bars: [
          { edge: 7, deep: 9.18 },
          { edge: 3, deep: 6.8, ridges: 'across', ridge: 9.43 },
        ],
        walls: { 1: ['Wsw'], 2: ['g', 'D'], 4: ['g', 'D'], 5: ['wW'], 6: ['wsw'], 7: ['WwWwwW'] },
      },
    ],
    [
      'w1000340498',
      'courtFlats',
      {
        ...flats,
        front: 2,
        ridge: 10.32,
        bars: [
          { edge: 2, deep: 8.35 },
          { edge: 6, deep: 5.05, ridges: 'across', ridge: 9.32 },
        ],
        walls: { 0: ['ww'], 1: ['s.s'], 2: ['WwwWw'], 4: ['wW'], 5: ['.'], 6: ['g', 'D'], 7: ['.'] },
      },
    ],
    [
      'w1000340499',
      'courtFlats',
      {
        ...flats,
        front: 9,
        bars: [
          { edge: 9, deep: 8.78 },
          { edge: 2, deep: 8.27, ridges: 'along' },
          { edge: 6, deep: 3.48, ridges: 'along', ridge: 9.4 },
        ],
        walls: {
          0: ['g', 'D'],
          2: ['wW'],
          4: ['Ww'],
          5: ['s'],
          6: ['g', 'D'],
          7: ['ww'],
          9: ['wWwwWw'],
          10: ['wsw'],
          11: ['Ww'],
        },
      },
    ],
    [
      'w1000340500',
      'courtFlats',
      {
        ...flats,
        front: 1,
        ridges: 'along',
        ridge: 10.45,
        walls: { 0: ['wsw'], 1: ['WwW'], 3: ['wwW'] },
      },
    ],
  ],
} satisfies StreetStudy
