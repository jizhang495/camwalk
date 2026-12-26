import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Bailey House and the original crescent, on the former Leica site.
// Cambridge Planning, 23 Feb 2005, 04/1286/REM §§1.3, 2.1–4 and 8.24:
// buff brick, stepped heights and parking in the eastern block, linear
// green to the south. The plans are proposals. OSM (16 Dec 2026) and
// the EA 1 m ranges agree on the three distinct volumes.
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Glass balconies with dark supports and pale upper finish in the
// Tucker Gardner particulars (2015). Bay rhythm, stair and door
// positions, terraces at the back and colours are estimates.
// https://img.nethouseprices.com/lp6/55e09adbb9ef6.pdf
const buff = 'gault:#c4a571'
const pale = 'render:#dedfdc'
const bailey = {
  front: 1,
  wall: buff,
  upper: pale,
  panel: 'board:#8e7053',
  frame: '#4a5154',
  trim: '#adb2b2',
  rail: 'glass',
  balcony: [1.36, true],
  slab: '#52585a',
  parapet: 0.39,
  head: 2.38,
  sizes: { B: [2.25, 2.24, 3], F: [1.18, 2.19, 2], w: [1.27, 1.62, 2] },
  finishes: { p: pale, s: 'zinc:#797e7f' },
} satisfies BlockOptions

// A separate six-metre front on each chord. The little house at the
// north-west end bridges the actual road w888266085 into the mews.
const crescent = {
  wall: 'gault:#ceb282',
  frame: '#64635f',
  trim: '#888782',
  rail: '#4e5254',
  panel: 'board:#8c6046',
  door: '#5e5046',
  parapet: 0.25,
  canopy: 'slab',
  sizes: { w: [1.42, 1.55, 2], J: [1.76, 2.12, 2], W: [2.24, 1.53, 3] },
} satisfies BlockOptions

export default {
  blocks: [
    // 1a, railway end. Two light-coloured floors at the head of the tower.
    [
      'w888266099',
      'cityFlats',
      {
        ...bailey,
        floors: 6,
        eaves: 18.96,
        walls: {
          0: ['FnwF', 'Fnww'],
          1: ['wBFgFBw', 'wBFDFJw'],
          2: ['FwJB', 'FwJF'],
          3: ['BwwBFwB', 'FwwFFwF'],
        },
        clad: {
          0: ['p', 'p', '.', '.', '.', '.'],
          1: ['ppppppp', 'ppppppp', '...s...', '...s...', '...s...', '...s...'],
          2: ['p', 'p', '.', '.', '.', '.'],
          3: ['p', 'p', '.', '.', '.', '.'],
        },
        plant: [[9, 8, 4.4, 3.6, 0.68]],
      },
    ],
    // 1b. Two entrances on the avenue, projecting decks on the green.
    [
      'w888266097',
      'cityFlats',
      {
        ...bailey,
        floors: 5,
        eaves: 15.62,
        walls: {
          0: ['JwwF', 'FwwF'],
          1: ['FwBgFwBwwFgBwF', 'FwFDJwFwwJDFwF'],
          2: ['FwJn', 'Fwwn'],
          3: ['BwFBwFwBFwBFwB', 'FwFFwFwFFwFFwF'],
        },
        clad: { 1: ['...s......s...'] },
        widths: { 1: [1, 1, 1.3, 0.8, 1, 1, 1.3, 1, 1, 1, 0.8, 1.3, 1, 1] },
        plant: [
          [13, 8, 3.2, 3.5, 0.76],
          [38, 7, 3.2, 3.5, 0.76],
        ],
      },
    ],
    // 1c. A ventilated brick parking base, with the access from the
    // avenue. Keep the end wall back from the footpath through the gap.
    [
      'w888266096',
      'cityFlats',
      {
        ...bailey,
        floors: 4,
        eaves: 12.38,
        ground: 3,
        upper: buff,
        base: 'brick:#9a7859',
        balcony: [1.32],
        walls: {
          0: ['BwFwB', 's.s.s'],
          1: ['wBFgwwBFwFgFBw', 'ss.Ds.LLs.D.GG'],
          2: ['JnwF', 'ss.s'],
          3: ['BFwBwFwBwFwBwB', 'ssss..ss..ssss'],
        },
        sizes: { ...bailey.sizes, s: [1.98, 0.51, 3], G: [3.1, 2.5, 0] },
        garageDoor: '#646b6e',
        clad: { 1: ['...s......s...'] },
        bands: [[2.88, 0.16, 'render:#c8c3b5']],
      },
    ],
    [
      'w143731132',
      'cityFlats',
      {
        ...crescent,
        front: 3,
        floors: 3,
        eaves: 9.12,
        ridge: 10.06,
        roof: 'mono',
        cover: 'zinc:#787978',
        walls: {
          15: ['wJ', 'wW', 'dW'],
          0: ['Jw', 'Ww', 'Wd'],
          1: ['wJ', 'wW', 'dW'],
          2: ['Jw', 'Ww', 'Wd'],
          3: ['wJ', 'wW', 'dW'],
          4: ['Jw', 'Ww', 'Wd'],
          5: ['wJ', 'wW', 'dW'],
          6: ['Jw', 'Ww', 'Wd'],
          7: ['n.wn', 'n.wn', '..wn'],
          8: ['ww', 'wF'],
          9: ['Ww', 'Fw'],
          10: ['ww', 'wF'],
          11: ['Ww', 'Fw'],
          12: ['ww', 'wF'],
          13: ['Ww', 'Fw'],
          14: ['.n.', '...'],
        },
        clad: {
          15: ['b.', '..'],
          0: ['.b', '..'],
          1: ['b.', '..'],
          2: ['.b', '..'],
          3: ['b.', '..'],
          4: ['.b', '..'],
          5: ['b.', '..'],
          6: ['.b', '..'],
        },
        finishes: { b: 'board:#a47755' },
      },
    ],
    [
      'w888266087',
      'cityFlats',
      {
        ...crescent,
        front: 3,
        floors: 3,
        ground: 3.2,
        eaves: 8.47,
        // Estimate a 4.85 m opening with an extra 24 cm of brick on
        // the left. The rear wall is oblique. Its two jambs are about
        // 7.07 m and 7.55 m behind the front, measured on the map.
        walls: { 3: ['.W', '.T'], 1: ['ww', '..'] },
        widths: { 3: [0.24, 5.95] },
        sizes: { ...crescent.sizes, T: [4.85, 2.94, 0], W: [3.04, 1.5, 3] },
        bands: [[3.02, 0.19, 'zinc:#575d61']],
      },
    ],
  ],
} satisfies StreetStudy
