import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Service court off Coldhams Lane. Figure 23 and the site assessment,
// consultation closed 30 January 2026, show a community use and parking.
// https://consultations.greatercambridgeplanning.org/draft-greater-cambridge-local-plan-consultation/site-allocations/cambridge-urban-area/policy-slac-3
// Follow the four existing outlines. Only the narrow north hall has an
// EA section (3.2 / 5.2 m, ridge parallel to wall 0). Other sections,
// opening schedules, brick and fascia colours are estimates. No assignment
// of individual occupants or extra paths across the mapped service ways.

const court: BlockOptions = {
  wall: 'gault:#bca27d',
  glazing: 'top',
  frame: '#ede8df',
  trim: '#495756',
  door: '#30595c',
  bands: [[0.3, 0.18, 'brick:#755242']],
  head: 2.47,
  sizes: { W: [2.48, 1.65, 4], w: [1.65, 1.5, 3], s: [1.08, 0.62, 2] },
}

export default {
  blocks: [
    [
      'w133035252',
      'store',
      {
        ...court,
        front: 0,
        eaves: 3.2,
        ridge: 5.2,
        roof: 'gable',
        cover: 'concrete:#5e554e',
        overhang: 0.32,
        walls: { 0: ['WWdWWwW'], 1: ['.s'], 2: ['wWwwWws'], 3: ['ds'] },
      },
    ],
    // Long south elevation steps forward twice at the drop-off. A glazed
    // lobby at the first step and high lights in the service returns.
    [
      'w133035256',
      'store',
      {
        ...court,
        front: 0,
        eaves: 3.75,
        ridge: 3.75,
        roof: 'flat',
        parapet: 0.24,
        cover: 'felt:#676967',
        piers: 0.11,
        bands: [
          [0.3, 0.18, 'brick:#755242'],
          [3.25, 0.28, 'board:#50605c'],
        ],
        canopy: 'slab',
        slab: '#546968',
        walls: {
          0: ['WWwWwWWd'],
          1: ['Fw'],
          2: ['WFDFFW'],
          3: ['s'],
          4: ['WWwWWd'],
          5: ['wL'],
          6: ['s.'],
          7: ['L'],
          8: ['wsWwW.s'],
          9: ['wWws'],
          10: ['WwW'],
          11: ['s.'],
          12: ['WwWWdWwW'],
          13: ['wWWw'],
        },
      },
    ],
    [
      'w133035261',
      'store',
      {
        ...court,
        front: 3,
        eaves: 3.3,
        ridge: 3.3,
        roof: 'flat',
        wall: 'brick:#9c7058',
        cover: 'felt:#777775',
        parapet: 0.17,
        walls: { 0: ['w.ws'], 1: ['ss.s'], 2: ['WwwW'], 3: ['WdWw'] },
      },
    ],
    [
      'w133035271',
      'store',
      {
        ...court,
        front: 3,
        eaves: 3.25,
        ridge: 5.45,
        roof: 'hip',
        wall: 'gault:#b19976',
        cover: 'concrete:#685547',
        overhang: 0.35,
        walls: { 0: ['WsW'], 1: ['wWwswWw'], 2: ['s.L'], 3: ['dWWwWwWd'] },
      },
    ],
  ],
} satisfies StreetStudy
