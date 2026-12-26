import type { StreetStudy } from '../streetStudies'

// Two separate archaeology offices north of IoA Path. The service
// access and final bend face the two south-west elevations. Ring order
// from CamWalk b4224293 and EA composite (2022) 3.4–4.9 m for w137226506.
// The parallel roof of w137226507 is estimated, as are both sets of
// casements, doors and cladding. Keep the mapped gap open.
export default {
  blocks: [
    [
      'w137226506',
      'store',
      {
        front: 2,
        eaves: 3.4,
        ridge: 4.9,
        roof: 'gable',
        wall: 'board:#8b8474',
        cover: 'felt:#616665',
        bars: [
          { at: [-10.6, 0.31, -4.75, 14.23] },
          { at: [-3.1, 14.3, -0.54, 6.51] },
          { at: [-8.4, 0.85, 8.9, 14.38], eaves: 3.05, ridge: 3.86 },
        ],
        walls: { 2: ['WwDW'], 4: ['www.W'], 0: ['w'], 13: ['W'], 11: ['.ss.'], 3: ['w'], 8: ['L'] },
        frame: '#e4e3d7',
        door: '#405a61',
        glazing: 'top',
        canopy: 'slab',
        trim: '#565552',
        overhang: 0.21,
      },
    ],
    [
      'w137226507',
      'store',
      {
        front: 3,
        eaves: 3.11,
        ridge: 4.3,
        roof: 'gable',
        wall: 'plank:#92836c',
        cover: 'felt:#636968',
        walls: { 3: ['DWWW'], 0: ['Ww.'], 1: ['ww.s'], 2: ['.L.'] },
        door: '#403e35',
        frame: '#e5e0cf',
        glazing: 'top',
      },
    ],
  ],
} satisfies StreetStudy
