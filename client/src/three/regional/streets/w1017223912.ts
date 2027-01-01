import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// D08 B216, on the site of Hayling House. The river elevations have
// recessed balconies on both floors. The grey links between gables
// contain the stairs. Keep the private paths and landward doors shut.
// https://democracy.cambridge.gov.uk/documents/s35649/160617FUL%20-%20Report.pdf#page=3
// https://www.nparchitects.co.uk/portfolios/fen-road-chesterton/
// https://www.geograph.org.uk/photo/7064995 (John Sutton, 9 January 2022)
// https://www.geograph.org.uk/photo/7920747 (John Sutton, 11 November 2024)
// https://www.geograph.org.uk/photo/8070418 (John Sutton, 12 June 2025)
// https://www.geograph.org.uk/photo/8344613 (John Sutton, 18 June 2026)

// The EA survey predates the new roofs. Estimate their heights from
// the exposed side of the first pair and the opposite level crossing.
const flats = {
  front: 0,
  floors: 2,
  ground: 3.01,
  roof: 'gable',
  ridges: 'across',
  eaves: 5.84,
  ridge: 7.79,
  overhang: 0.16,
  wall: 'brick:#a77c5e',
  cover: 'slate:#414147',
  trim: '#c5c0b2',
  crest: '#444247',
  gutter: '#393834',
  frame: '#333738',
  sill: '#6b645b',
  slab: '#73736d',
  rail: 'glass:#474e4c',
  panel: 'board:#464545',
  finishes: { c: 'board:#514c48' },
  canopy: 'none',
  door: '#373839',
  head: 2.49,
  sizes: {
    R: [5.61, 2.42, 3],
    I: [2.18, 2.3, 1],
    w: [1.37, 1.77, 2],
    n: [0.76, 1.37, 1],
    s: [1.03, 0.65, 1],
  },
  openProfiles: true,
  sheetFrames: true,
  usual: ['.'],
  paths: false,
} satisfies BlockOptions
const link = { roof: 'flat', cover: 'felt', eaves: 5.67 } as const
const side = ['n.s.s.']
const slots = [1.08, 3.65, 1.24, 0.7, 1.24, 5.03]

export default {
  blocks: [
    // East pair. The January view shows the stepped brick flank
    // before the other two blocks obscured it from the south steps.
    [
      'w1015911338',
      'councilFlats',
      {
        ...flats,
        eaves: 6.01,
        ridge: 8.35,
        bars: [
          { at: [-0.04, 6.1, 0, 12.96] },
          { at: [6.1, 8.43, 2.2, 11.12], ...link },
          { at: [8.43, 14.5, -0.06, 12.98] },
        ],
        walls: {
          0: ['R'],
          2: ['s'],
          4: ['R'],
          5: ['.s.s.n', '.s.s..'],
          6: ['wn'],
          8: ['g', 'D'],
          10: ['nw'],
          11: side,
        },
        clad: { 2: ['c'], 8: ['c'] },
        widths: { 5: [...slots].reverse(), 11: slots },
      },
    ],
    // In the June 2025 view the solar array runs along the west
    // pitch. The two broad gables meet at a shared valley.
    [
      'w1054354750',
      'councilFlats',
      {
        ...flats,
        eaves: 5.78,
        ridge: 8.14,
        solar: 9,
        sizes: { ...flats.sizes, R: [7.42, 2.42, 4], s: [1.01, 1.06, 1] },
        bars: [{ at: [0, 8.02, 0, 13.32] }, { at: [8.02, 16.04, 0, 13.32] }],
        walls: { 0: ['RR'], 1: ['.s.s.n', '.s.s..'], 2: ['wngnw', 'wnDnw'], 3: ['.s...', '...s.'] },
        widths: {
          1: [...slots].reverse(),
          2: [3.47, 3.21, 2.68, 3.21, 3.47],
          3: [6.53, 1.36, 3.52, 1.29, 0.62],
        },
        clad: { 2: ['..c..'] },
      },
    ],
    // Three gables nearest Fen Road. The narrow windows and taller
    // paired openings are visible above the boundary fence.
    [
      'w1087774879',
      'councilFlats',
      {
        ...flats,
        bars: [
          { at: [0, 6.3, 0, 13.8] },
          { at: [6.3, 8.55, 0, 13.8], ...link },
          { at: [8.55, 14.85, 0, 13.8] },
          { at: [14.85, 17.1, 0, 13.8], ...link },
          { at: [17.1, 23.4, 0, 13.8] },
        ],
        walls: { 0: ['RIRIR'], 1: ['.s.s..', '.s.s.n'], 2: ['nwgwngnw', 'nwDwnDnw'], 3: ['ws.n'] },
        widths: {
          0: [6.3, 2.25, 6.3, 2.25, 6.3],
          1: [...slots].reverse(),
          2: [2.97, 3.33, 2.25, 3.33, 2.97, 2.25, 2.97, 3.33],
        },
        clad: { 0: ['.c.c.'], 2: ['..c..c..'] },
      },
    ],
    // The flat cap and dark horizontal boards in the foreground
    // of 7920747. Keep the doors on the private courtyard side.
    [
      'w1328231245',
      'store',
      {
        front: 0,
        eaves: 2.66,
        ridge: 2.66,
        street: ['LL'],
        wall: 'board:#4c403d',
        cover: 'felt:#413c39',
        trim: '#463e3b',
        door: '#4f4640',
        garageDoor: '#4f4640',
        openProfiles: true,
        sheetFrames: true,
      },
    ],
  ],
} satisfies StreetStudy
