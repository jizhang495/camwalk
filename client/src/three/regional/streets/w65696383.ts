import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Fitzgerald Place, the three blocks either side of the end of the drive.
// OSM 16 Dec 2026, EA 2022 1 m composite, and the adjoining w65696403
// study. Apartments with balconies over the landscaped court.
// https://media.onthemarket.com/properties/1070917/doc_0_0.pdf
// https://media.onthemarket.com/properties/2603452/doc_0_1.pdf
// The five and four storey counts at either end are mapped. Estimate five
// on the NE return. Panel divisions, window spacing, doors and colours
// are a continuation of the adjoining range, not a flat-by-flat survey.
const stone = 'gault:#c2a779'
const timber = 'board:#76573d'
const court = {
  wall: stone,
  base: 'gault:#ad966f',
  panel: timber,
  frame: '#464e50',
  rail: 'glass',
  balcony: [1.18],
  slab: '#797c76',
  canopy: 'slab',
  pitch: 3.15,
  sizes: { F: [1.53, 2.1, 2], W: [2.15, 1.48, 3] },
  finishes: { t: timber, p: 'render:#ece8dc' },
} satisfies BlockOptions

export default {
  blocks: [
    // The deep, stepped block presents the broader elevation to the court.
    // Keep the stairs to its north clear. Recess the top facing the meadow.
    [
      'w135685353',
      'boxFlats',
      {
        ...court,
        front: 10,
        floors: 4,
        eaves: 12.97,
        top: { back: 1.3, high: 2.94, usual: ['FJF'], wall: timber, roof: 'mono', rise: 1.79, overhang: 0.42 },
        walls: {
          0: ['.'],
          1: ['wP'],
          2: ['J', 'F'],
          3: ['FBP', 'FFP'],
          4: ['BwFwB', 'FwFwF'],
          5: ['PBw', 'PFw'],
          6: ['F'],
          7: ['PJ', 'PF'],
          8: ['.'],
          9: ['n'],
          10: ['FJPwgPwJF', 'FFPwDPwFF'],
          11: ['w'],
        },
        clad: { 10: ['.tt...tt.', '.........'], 4: ['p...p', '.....'] },
        widths: { 10: [1, 1, 0.77, 1, 1.24, 0.77, 1, 1, 1] },
      },
    ],
    // The SE wall looks onto the path from the bridge.
    [
      'w135685366',
      'slopeFlats',
      {
        ...court,
        front: 2,
        eaves: 14,
        ridge: 17.3,
        floors: 5,
        walls: { 0: ['BFPwPFB', 'FFPwPFF'], 1: ['Fwn'], 2: ['PFwgFwP', 'PFwDFwP'], 3: ['JFw', 'FFw'] },
        clad: { 0: ['.t...t.', '.......'], 2: ['t..p..t', '.......'] },
        widths: { 0: [1.22, 0.92, 1, 0.95, 1, 0.92, 1.22] },
      },
    ],
    [
      'w135685370',
      'slopeFlats',
      {
        ...court,
        front: 0,
        eaves: 12,
        ridge: 13.5,
        floors: 4,
        roof: 'lean',
        walls: { 0: ['BPwgwPB', 'FPwDwPF'], 1: ['wnF'], 2: ['FJwPwJF', 'FFwPwFF'], 3: ['nFw'] },
        clad: { 0: ['.tt.tt.', '.......'], 2: ['...p...', '.......'] },
        widths: { 0: [1.25, 1, 1, 0.87, 1, 1, 1.25] },
      },
    ],
  ],
} satisfies StreetStudy
