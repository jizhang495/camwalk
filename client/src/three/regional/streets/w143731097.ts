import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The Gallery, west of Rustat Avenue. Cambridge Planning, 23 February
// 2005, item 4.2 §§1.3 and 2.2, describes the three completed blocks
// with recessed top floors under sloping roofs and the later flat roofs.
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Compare Keith Edkins (2007), looking across the railway
// https://www.geograph.org.uk/photo/360147
// Gated parking below Adams, glazed doors and balconies on Lichfield
// https://www.onthemarket.com/details/9864351/
// https://media.onthemarket.com/properties/1271551/doc_0_1.pdf
// OSM b4224293 supplies the stair projections, north door paths and
// outlines. EA 1 m survey (11 December 2019) for overall levels. The bay
// counts, parking grilles, overhangs, colours and roof fall are estimates.

const gallery = {
  floors: 4,
  ground: 2.98,
  eaves: 12.55,
  wall: 'gault:#ccb082',
  base: 'brick:#947457',
  frame: '#565e60',
  trim: '#898e8f',
  gutter: '#515658',
  panel: 'board:#9a7056',
  cover: 'zinc:#727a80',
  finishes: { t: 'render:#be704f', z: 'zinc:#798084' },
  slab: '#a2a29b',
  balcony: [1.46],
  rail: 'glass',
  parapet: 0.31,
  head: 2.34,
  sizes: { B: [2.32, 2.22, 3], F: [1.26, 2.17, 2], w: [1.32, 1.5, 2], L: [2.45, 2.13, 0], D: [1.85, 2.21, 2] },
  top: {
    back: 1.52,
    high: 2.95,
    roof: 'lean',
    rise: 1.7,
    overhang: 0.74,
    wall: 'zinc:#858b8e',
    usual: ['FwF'],
  },
} satisfies BlockOptions
const stair = ['g', 'L']
const landing = ['g', 'D']

// On the other side of the terrace the Baily Garner group faces in
// towards Rustat Close. Cambridge 2000, 19 April 2007, shows the
// adjacent foyer and describes the characteristic curved roofs.
// https://cambridge2000.com/cambridge2000/html/2007/P41919861e.html
// Use two shallow slopes to approximate the camber. The access walk
// along the east side and short door branches are estimates.
const close = {
  front: 0,
  floors: 2,
  eaves: 5.88,
  ridge: 7.13,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#c5a778',
  panel: 'board:#936c50',
  cover: 'zinc:#777f85',
  frame: '#e3e3da',
  trim: '#83888b',
  door: '#465459',
  sizes: { W: [1.93, 1.41, 3], w: [1.23, 1.32, 2] },
} satisfies BlockOptions

export default {
  blocks: [
    // North return. Edge 1 abuts w1136302719. Only edge 0, the
    // southern 2.6 m of the combined run, opens on to the court.
    [
      'w1136302720',
      'slopeFlats',
      {
        ...close,
        eaves: 5.74,
        ridge: 7.02,
        walls: { 0: ['n.', 'd.'], 2: ['nWw'], 3: ['WwWw'] },
        widths: { 0: [2.55, 7.96] },
        paths: [
          [
            [1.28, -0.34],
            [1.04, -2.19],
            [-9.4, -1.93],
            [-18.91, -1.48],
            [-20.37, -6.3],
          ],
        ],
        mitrePaths: true,
      },
    ],
    [
      'w1136302721',
      'slopeFlats',
      {
        ...close,
        walls: { 0: ['wnP', 'wdW'], 2: ['WwwW'] },
        paths: [
          [
            [4.51, -0.34],
            [4.51, -1.52],
          ],
        ],
      },
    ],
    [
      'w1136302722',
      'slopeFlats',
      {
        ...close,
        ridge: 7.21,
        walls: { 0: ['Pnw', 'Wdw'], 2: ['wWwW'] },
        paths: [
          [
            [5.03, -0.34],
            [5.03, -1.52],
          ],
        ],
      },
    ],
    [
      'w143731194',
      'slopeFlats',
      {
        ...close,
        front: 3,
        ridge: 7.21,
        // Carry a single slope on each side of the diagonal ridge right
        // over the two splayed ends. The roof clips to the mapped walls.
        bars: [{ at: [-7.05, 15.7, -2.05, 7.38] }],
        walls: { 0: ['Ww'], 1: ['wW'], 2: ['s'], 3: ['Wgw', 'WDw'], 4: ['s'], 6: ['Ww'], 7: ['WwwWw'] },
      },
    ],
    // Brandt, the shortest. The stair stands towards Carter Bridge.
    [
      'w888266098',
      'cityFlats',
      {
        ...gallery,
        front: 7,
        walls: {
          0: ['BFwFwB', 's.s.ss'],
          1: ['Fww', 's.s'],
          2: ['.'],
          3: landing,
          4: ['.'],
          5: ['ww', 'ss'],
          6: ['BwPFwB', 'LLs.ss'],
          7: ['BFwFwFB', 's.s.s.s'],
        },
        clad: { 0: ['..tt..', '......'], 3: ['z'], 6: ['.tt...', '......'], 7: ['..ttt..', '.......'] },
        widths: { 7: [1.35, 1, 1, 1, 1, 1, 1.35] },
      },
    ],
    // Sherman. The foot of w888266090 lies 5.55 m west along edge 1.
    [
      'w888266093',
      'cityFlats',
      {
        ...gallery,
        front: 7,
        paths: false,
        top: { ...gallery.top, rise: 1.6 },
        walls: {
          0: ['BFwPwB', 's.s.ss'],
          1: ['wwg', 'ssD'],
          2: ['.'],
          3: stair,
          4: ['.'],
          5: ['FwFw', 's.ss'],
          6: ['BwFwPB', 'LL.s.s'],
          7: ['BFwBFwFwB', 's.s.s.s.s'],
        },
        widths: { 1: [1.8, 1.8, 4], 7: [1.34, 1, 1, 1.27, 1, 1, 1, 1, 1.34] },
        clad: { 0: ['..tt..', '......'], 3: ['z'], 6: ['...tt.', '......'], 7: ['..tt..tt.', '.........'] },
      },
    ],
    // Adams. The two projections on the north side are offset from
    // their respective doors, at w888266092 and w888266095.
    [
      'w888266094',
      'cityFlats',
      {
        ...gallery,
        front: 11,
        paths: false,
        top: { ...gallery.top, rise: 1.8 },
        walls: {
          0: ['BwFPwB', 'ss.s.s'],
          1: ['wwg', 'ssD'],
          2: ['.'],
          3: stair,
          4: ['.'],
          5: ['FwFwg', 's.ssD'],
          6: ['.'],
          7: stair,
          8: ['.'],
          9: ['w', 's'],
          10: ['BFwPwB', 'Ls.LLs'],
          11: ['BFwBFwwFBwFB', 's.s.ss.ss.ss'],
        },
        widths: {
          1: [1.7, 1.7, 4],
          5: [2.5, 2.5, 2.6, 2.6, 3.2],
          11: [1.36, 1, 1, 1.32, 1, 1, 1, 1, 1.32, 1, 1, 1.36],
        },
        clad: {
          0: ['..tt..', '......'],
          3: ['z'],
          7: ['z'],
          10: ['..tt..', '......'],
          11: ['..tt....tt..', '............'],
        },
      },
    ],
    // Lichfield. The two arms turn on the shared parking plinth.
    // The approach on w507089265 finishes at bay 10 on the north side.
    [
      'w888266091',
      'cityFlats',
      {
        front: 4,
        floors: 5,
        ground: 3.05,
        eaves: 15.65,
        parapet: 0.35,
        wall: 'gault:#c4a571',
        base: 'brick:#95775b',
        upper: 'render:#dedfdc',
        panel: 'board:#88644e',
        frame: '#4a5154',
        trim: '#adb2b2',
        slab: '#52585a',
        rail: 'glass',
        balcony: [1.36],
        head: 2.38,
        sizes: gallery.sizes,
        walls: {
          0: ['w', 's'],
          1: ['BwFPwB', 'LLss.s'],
          2: ['FBwwBF', 's.s.ss'],
          3: ['BFwFwBFwFwB', 'ss.s.ss.s.s'],
          4: ['FwFwBFwwFgFwBFw', 'ss.s.s.ssDss.ss'],
          5: ['BwFFwB', 's.LL.s'],
          6: ['BFwwBFwwBFwwB', 's.s.s.LLs.s.s'],
        },
        widths: { 4: [1, 1, 1, 1, 1.24, 1, 1, 1, 1, 1.05, 1, 1, 1.24, 1, 1] },
        finishes: { z: 'zinc:#80817e' },
        clad: { 4: ['.........z.....'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
