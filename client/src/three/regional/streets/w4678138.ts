import type { BlockOptions } from '../homeBlocks'
import type { FrontGable } from '../homeVillaTypes'
import type { StreetStudy } from '../streetStudies'

// D08 B368. Hugh Venables, 25 September 2023, towards the three
// front gables on Ditton Fields from the opposite side of the green.
// https://www.geograph.org.uk/photo/7607477
// Each of the four mapped homes at the back of the court has one
// door. The narrow gable above the central gate is shared too.
// The Environment Agency 1 m surface shows a single ridge near 5 m.
// The outer doors, rear openings and garden returns are partly inferred.
const wall = 'brick:#864a3a'
const tile = 'plain:#574b46'
const paired: FrontGable = { shared: true, at: 0, wide: 3.72, top: 4.91, wall }
const gate: FrontGable = { shared: true, at: 1, wide: 2.58, top: 4.84, wall }

// The east and west returns are each a single mapped outline. TL4555
// shows the ridges turning the corner and a short gable facing the road.
// The right stack appears beyond the greenhouse. The far elevations and
// the individual door positions on the two returns are estimates.
const range = {
  floors: 1,
  roof: 'gable',
  wall,
  cover: tile,
  eaves: 2.67,
  ridge: 5.04,
  overhang: 0.17,
  trim: '#675949',
  crest: '#77523e',
  gutter: '#2a2724',
  bands: [],
  glazing: 'top',
  frame: '#efefeb',
  sill: '#803e30',
  canopy: 'hood',
  sizes: { w: [1.43, 1.13, 2], n: [0.98, 0.96, 2] },
  street: ['wdnnwdwdw'],
  usual: ['w'],
  paths: false,
} satisfies BlockOptions
export default {
  homes: [
    {
      type: 'lowBungalow',
      edge: 3,
      eaves: 2.66,
      ridge: 5.04,
      roof: 'gable',
      overhang: 0.17,
      wall,
      cover: tile,
      crest: '#77523e',
      trim: '#6b584a',
      gutter: '#2a2724',
      stack: 'far',
      stackWall: 'brick:#704636',
      stackLong: 0.92,
      stackHigh: 1.24,
      stackIn: 0.4,
      pots: 2,
      potColour: '#9e5239',
      frame: '#efefeb',
      glazing: 'mixed',
      sill: '#803e30',
      lower: [
        [0.113, 1.04, 2, 2.37, 0.96],
        [0.66, 1.49, 2, 2.38, 1.15],
      ],
      porch: 'hood',
      hood: tile,
      porchSize: [1.44, 0.48],
      sideLight: false,
      door: 2.48,
      doorStyle: 'half',
      plot: 15.56,
      paving: 'tarmac',
      drive: 'none',
      homes: [
        ['w521102506', 'R', { gables: [paired], paint: '#e2e1d8', garden: 'hedge' }],
        [
          'w521102510',
          'L',
          {
            gables: [paired, gate],
            paint: '#405f57',
            // The low hedge in front of the arch is cut back to the path.
            garden: 'open',
            leaves: '#415b33',
            fences: [
              ['hedge', [0.06, -15.31], [1.85, -15.31], 1.02],
              ['hedge', [3.11, -15.31], [7.53, -15.31], 1.04],
              ['hedge', [0.26, -15.07], [0.26, -0.24], 0.94],
            ],
          },
        ],
        ['w521102513', 'R', { gables: [paired, gate], paint: '#213248', garden: 'picket', bins: true }],
        ['w170597111', 'L', { gables: [paired], paint: '#e5e2d8', garden: 'picket' }],
      ],
    },
  ],
  blocks: [
    [
      'w170597151',
      'courtFlats',
      {
        ...range,
        front: 8,
        bars: [
          { at: [0, 22.83, 0, 6.06] },
          { at: [17.4, 23.44, 0, 16.04] },
          { at: [22.81, 28.36, 4.72, 12.04], ridges: 'across', ridge: 4.96 },
        ],
        walls: { 1: ['wdw'], 2: ['n'], 5: ['wnwwn'], 6: ['wwnww'], 7: ['n'] },
        stacks: [
          [0.67, 3.04, 2],
          [15.14, 3.04, 2],
          [20.41, 12.35, 2],
        ],
      },
    ],
    [
      'w170597156',
      'courtFlats',
      {
        ...range,
        front: 4,
        bars: [
          { at: [-0.03, 22.93, 0, 5.72] },
          { at: [-0.04, 5.21, 0, 15.84], ridge: 4.89 },
          { at: [-5.63, 0.05, 4.43, 11.94], ridges: 'across', ridge: 4.96 },
        ],
        walls: { 1: ['wdw'], 0: ['n'], 7: ['wnwwn'], 6: ['wwnww'], 5: ['n'] },
        stacks: [
          [22.2, 2.86, 2],
          [7.65, 2.86, 2],
          [2.61, 12.27, 2],
        ],
      },
    ],
  ],
} satisfies StreetStudy
