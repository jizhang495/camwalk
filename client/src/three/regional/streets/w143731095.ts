import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The inside faces of the two arcs look on to the green. The terrace
// nearest Carter Bridge faces west and the low mews front the back drive.
// Cambridge Planning 23 February 2005, item 4.2 §1.3, former Leica works
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Cheffins, CB1 3PF, first-floor living rooms with Juliet rails
// https://www.onthemarket.com/details/17841860/
// OSM b4224293, EA 1 m ranges (11 December 2019). The doors, panels,
// courtyard windows and precise roof breaks are estimates. Keep the short
// stretches where the wall meets the walk free of projecting porches.
const town = {
  floors: 3,
  eaves: 8.84,
  ridge: 10.2,
  roof: 'gable',
  cover: 'zinc:#797e7f',
  overhang: 0.28,
  wall: 'gault:#ceb282',
  frame: '#64635f',
  trim: '#888782',
  rail: '#4e5254',
  panel: 'board:#8c6046',
  door: '#5e5046',
  finishes: { b: 'board:#a47755' },
  sizes: { w: [1.42, 1.55, 2], J: [1.96, 2.12, 2], W: [2.24, 1.53, 3] },
  head: 2.32,
} satisfies BlockOptions

const left = ['wW', 'nJ', 'dw']
const right = ['Ww', 'Jn', 'wd']
const rear = ['ww', 'wF']

export default {
  blocks: [
    [
      'w143731166',
      'slopeFlats',
      {
        ...town,
        front: 2,
        eaves: 8.62,
        walls: {
          0: ['wwWwwWwwWwwWww', 'wFFwwFFwwFFwwF'],
          1: ['n.wn', '....'],
          2: ['wWWwwWWwwWWwwW', 'nJJnnJJnnJJnnJ', 'dwwddwwddwwddw'],
          3: ['wn.w', '...w'],
        },
        clad: { 2: ['b..bb..bb..bb.', '..............'] },
      },
    ],
    // Allow adjoining segments to overlap a little on the outside
    // of each arc so the pitched roofs reach right out to the corners.
    [
      'w143731130',
      'slopeFlats',
      {
        ...town,
        front: 3,
        eaves: 8.9,
        bars: [
          { edge: 14, deep: 11.85, ridges: 'along', more: [1.85, 2.7] },
          { edge: 0, deep: 11.78, ridges: 'along', more: [2.7, 2.5] },
          { edge: 1, deep: 11.68, ridges: 'along', more: [2.5, 2.5] },
          { edge: 2, deep: 11.35, ridges: 'along', more: [2.5, 2.5] },
          { edge: 3, deep: 10.72, ridges: 'along', more: [2.5, 0.85] },
        ],
        walls: {
          14: left,
          0: right,
          1: ['wWWw', 'nJJn', 'dwwd'],
          2: left,
          3: ['WwwW', 'JnnJ', 'wddw'],
          4: ['n.w', '..w'],
          5: rear,
          6: ['Ww', 'Fw'],
          7: rear,
          8: ['Ww', 'Fw'],
          9: rear,
          10: ['wW', 'wF'],
          11: rear,
          12: ['Ww', 'Fw'],
          13: ['wn.w', '...w'],
        },
        clad: { 14: ['b.', '..'], 0: ['.b', '..'], 1: ['b..b', '....'], 2: ['b.', '..'], 3: ['.bb.', '....'] },
      },
    ],
    [
      'w143731123',
      'slopeFlats',
      {
        ...town,
        front: 7,
        bars: [
          { edge: 7, deep: 11.05, ridges: 'along', more: [1.85, 2.1] },
          { edge: 8, deep: 11.08, ridges: 'along', more: [2, 2] },
          { edge: 9, deep: 11.06, ridges: 'along', more: [2, 2] },
          { edge: 10, deep: 11.12, ridges: 'along', more: [2, 0.4] },
        ],
        walls: {
          0: rear,
          1: ['Ww', 'Fw'],
          2: rear,
          3: ['wW', 'wF'],
          4: rear,
          5: ['Ww', 'Fw'],
          6: ['w.n', 'w..'],
          7: right,
          8: left,
          9: right,
          10: left,
          11: ['n.wn', '..w.'],
        },
        clad: { 7: ['.b', '..'], 8: ['b.', '..'], 9: ['.b', '..'], 10: ['b.', '..'] },
      },
    ],
    [
      'w143731198',
      'slopeFlats',
      {
        ...town,
        front: 4,
        eaves: 8.91,
        walls: { 4: left, 0: right, 1: ['w.n', 'w..'], 2: ['wWWw', 'wFFw'], 3: ['n.w', '..w'] },
        clad: { 4: ['b.', '..'], 0: ['.b', '..'] },
      },
    ],
    // At the mews the mapped road w1188909623 continues under the
    // north wing. Its centre line crosses edge 2 at 9.6 m and comes out
    // at edge 4. Width and headroom are estimated from the two returns.
    [
      'w143731190',
      'slopeFlats',
      {
        ...town,
        front: 5,
        floors: 2,
        eaves: 5.83,
        ridge: 6.72,
        ground: 3.12,
        bars: [
          { edge: 1, deep: 7.12, more: [1.4, 0.25] },
          { edge: 2, deep: 7.18 },
          { edge: 7, deep: 7.18, more: [0.25, 1.6] },
        ],
        walls: {
          0: ['ww', 'w.'],
          1: ['wwWwwWwwWwwW', 'wFwFwFwFwFwF'],
          2: ['wWWw', 'dwTw'],
          3: ['n.', '..'],
          4: ['Ww', '..'],
          5: ['WwwWWwwWWw', 'GddGGddGGd'],
          6: ['w.', '..'],
          7: ['wW', 'dG'],
        },
        sizes: { ...town.sizes, T: [4.42, 2.84, 0] },
        widths: { 2: [2.9, 4.3, 4.8, 2.4], 5: [3.4, 1.85, 1.85, 3.4, 3.4, 1.85, 1.85, 3.4, 3.4, 1.85] },
        bands: [[3.02, 0.14, 'zinc:#686e72']],
      },
    ],
    // No reliable local height for this small detached outline.
    // Approximate it as a two-storey coach house facing the access road.
    [
      'w143731158',
      'slopeFlats',
      {
        ...town,
        front: 3,
        floors: 2,
        eaves: 5.74,
        ridge: 6.71,
        walls: { 0: ['ww', 's.'], 1: ['nw', '..'], 2: ['w.', '..'], 3: ['Wn', 'Gd'] },
        widths: { 3: [3.6, 2.4] },
      },
    ],
  ],
} satisfies StreetStudy
