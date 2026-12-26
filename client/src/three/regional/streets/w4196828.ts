import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// East of Derby Road at the crossing from Sterne Close. The turning
// head belongs with w4196829 to the west. Join the 5.3 m eave of
// w173283047 and keep the small open drives inside the path bend.
// The rows south of the crossing have narrow fronts and mirrored rear
// ranges. Victorian houses on Derby Road, checked 26 December 2026:
// https://www.onthemarket.com/details/2571740/
// The broad unmeasured southern ring is taken as two similar widths,
// with a shallower addition behind. Doors, bay details, garden fences,
// the two small stores and the part heights at the rear are estimates.
const elm = {
  road: 'w1262963992',
  edge: 3,
  depth: 6.05,
  flatBacks: true,
  wall: 'brick:#af835f',
  cover: 'concrete:#604e44',
  garden: 'open',
  drive: 'front',
  paving: 'block',
  screen: false,
} satisfies HomeChange
const row = {
  road: 'w4196826',
  edge: 4,
  depth: 8.45,
  wall: 'gault:#bba67f',
  cover: 'slate:#626368',
  gutter: '#353737',
  dentil: 'brick:#a0684f',
  outrigger: false,
  rear: [5.13, 6.37, 'gable'],
  garden: 'wall',
  drive: 'none',
  paving: 'flags',
  gardenWall: 'gault:#ad976d',
} satisfies HomeChange

export default {
  homes: [
    {
      ...elm,
      type: 'lowSemi',
      eaves: 5.3,
      ridge: 6.7,
      plot: 5.8,
      homes: [['w173283050', 'R', { paint: '#31473f', porch: 'hood', panels: 'board:#e5dec8' }]],
    },
    {
      ...elm,
      type: 'lowSemi',
      eaves: 4.96,
      ridge: 6.87,
      plot: 7.05,
      wall: 'brick:#ad7e5a',
      homes: [
        ['w173283057', 'L', { paint: '#5e4335', porch: 'canopy' }],
        ['w173283046', 'R', { paint: '#525959', porch: 'glazed', porchBase: 'brick:#ab7b5b' }],
      ],
    },
    {
      ...row,
      type: 'redArchRow',
      eaves: 5.81,
      ridge: 8.02,
      homes: [
        ['w173283060', 'L', { paint: '#2e414c', garden: 'privet', paving: 'tiles' }],
        ['w173283054', 'R', { paint: '#813930', loft: ['light'], glazing: 'top' }],
      ],
    },
    {
      ...row,
      type: 'stoneBayRow',
      eaves: 5.7,
      ridge: 8.02,
      wall: 'gault:#b39d78',
      depth: 8.39,
      homes: [
        ['w173283051', 'L', { paint: '#425047', doorStyle: 'stained', paving: 'tiles' }],
        ['w173283059', 'R', { paint: '#3c444d', garden: 'rail', bay: { paint: '#e3dcca' } }],
      ],
    },
    {
      ...row,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.8,
      ridge: 8.08,
      depth: 8.67,
      rear: [
        [5.4, [5.05, 6.48, 'cross']],
        [4.4, [2.8, 3.46, 'lean']],
      ],
      each: {
        0: { paint: '#6c3f32', garden: 'picket' },
        1: { paint: '#334555', garden: 'hedge', coat: 'painted:#e5ddcc' },
      },
      homes: [['w173283048', 'LR']],
    },
  ],
  blocks: [
    [
      'w1378825769',
      'store',
      {
        front: 2,
        roof: 'mono',
        eaves: 2.09,
        ridge: 2.41,
        wall: 'plank:#8b7054',
        cover: 'felt:#555652',
        door: '#614e3d',
        walls: { 2: ['Ls'] },
      },
    ],
    [
      'w1378825770',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 2.11,
        ridge: 2.52,
        wall: 'board:#656e5a',
        cover: 'felt:#4f5250',
        door: '#576353',
        walls: { 0: ['L'], 1: ['s'] },
      },
    ],
  ],
} satisfies StreetStudy
