import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Equine buildings south of the school, including the two yards on each
// side of w129857459. The Council’s 24 November 1999 report places stabling
// and teaching accommodation together near Innes and the equine facilities.
// https://www.admin.cam.ac.uk/reporter/1999-2000/weekly/5792/24.html
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/biomedical-services-innes-building
// No allocation of individual uses to the unlabelled buildings. Orient
// their doors to the 16 Dec 2026 OSM yards. Heights from the EA 2022
// regional composite, except for w164348295 and w164365626 (estimates).
// Pitches, number of bays, finishes, door sizes and roof strips estimated.

const yard: BlockOptions = {
  wall: 'brick:#a66c50',
  roof: 'gable',
  cover: 'zinc:#757a7c',
  overhang: 0.22,
  trim: '#c1bbb1',
  gutter: '#484f50',
  garageDoor: '#54675d',
  door: '#53605d',
  frame: '#dfded8',
  glazing: 'top',
  pitch: 3.7,
  head: 2.82,
  usual: ['s.s'],
  sizes: { s: [1.33, 0.71, 2], w: [1.69, 1.55, 2], W: [2.48, 1.59, 3], G: [2.89, 2.86, 0] },
  paths: undefined,
  mitrePaths: true,
}
export default {
  blocks: [
    // The long east-west range has a second ridge down its projecting
    // east bay. Leave the north edge free of entrances opposite the shed.
    [
      'w129857438',
      'store',
      {
        ...yard,
        front: 1,
        eaves: 3.6,
        ridge: 5.3,
        bars: [
          { edge: 3, deep: 27.51 },
          { edge: 2, deep: 11.78, ridge: 5.05 },
        ],
        walls: {
          0: ['wsw'],
          1: ['wGw'],
          2: ['sww.sWWsWs'],
          3: ['s.sss.sss.s'],
          4: ['wswGwsw'],
          5: ['WWwDwwWw'],
        },
        piers: 0.095,
        roofLights: 7.06,
        wall: 'brick:#a97458',
      },
    ],
    // Lower service link between two differently pitched wings.
    [
      'w164348266',
      'store',
      {
        ...yard,
        front: 2,
        eaves: 4.1,
        ridge: 7.6,
        head: 3.1,
        wall: 'brick:#ac745a',
        cover: 'slate:#5d5a58',
        bars: [
          { edge: 2, deep: 13.78 },
          { edge: 8, deep: 14.08, ridge: 7.16 },
          { edge: 5, deep: 14.18, ridge: 5.31 },
        ],
        walls: {
          1: ['ss...s.'],
          2: ['wwDwwwGww'],
          3: ['sWws'],
          4: ['ww.s'],
          5: ['WsW'],
          7: ['s.Ww'],
          8: ['wWswWw'],
          9: ['.ss.'],
        },
        bands: [[3.47, 0.19, 'render:#c9c1ad']],
      },
    ],
    [
      'w164365650',
      'store',
      {
        front: 3,
        eaves: 3.2,
        wall: 'board:#6f7c72',
        door: '#465555',
        cover: 'felt:#544f4c',
        walls: { 0: ['s'], 1: ['..s.'], 3: ['LwLwL'] },
      },
    ],
    // The three arms follow the fan of service lanes rather than one
    // rectangular roof. Keep the two narrow inlets open.
    [
      'w164365625',
      'store',
      {
        ...yard,
        front: 12,
        eaves: 3.8,
        ridge: 5.4,
        wall: 'brick:#ae805d',
        garageDoor: '#506457',
        bars: [
          { edge: 12, deep: 11.76 },
          { edge: 17, deep: 27, more: [0.23, 1.8], ridge: 5.33 },
          { edge: 5, deep: 11.79, more: [0.79, 2.7], ridge: 5.4 },
          { edge: 11, deep: 11.78, more: [7.5, 0], ridge: 5.37 },
        ],
        walls: {
          0: ['wsw.'],
          2: ['s.ss'],
          3: ['sGw'],
          5: ['wswWwsw'],
          7: ['WsW'],
          11: ['wwwswww'],
          12: ['WwwDwwW'],
          13: ['sGs'],
          14: ['wwsw'],
          16: ['swws'],
          17: ['wGw'],
        },
        piers: 0.11,
        roofLights: 6.2,
      },
    ],
    // John Hickman Equine Surgical Suite. The broad door looks north to
    // the cross-drive and the pedestrian bay east to w1385836027.
    [
      'w164348321',
      'store',
      {
        ...yard,
        front: 0,
        eaves: 3.9,
        ridge: 6.8,
        roof: 'hip',
        cover: 'slate:#605d5c',
        head: 2.97,
        canopy: 'slab',
        wall: 'brick:#a16a54',
        trim: '#dad9cf',
        walls: { 0: ['wwWDWww'], 1: ['wsGsw'], 2: ['sWWsWWs'], 3: ['ssWss'] },
        widths: { 1: [1, 1, 1.5, 1, 1] },
        bands: [
          [0.27, 0.12, 'brick:#805946'],
          [3.42, 0.12, 'painted:#d6cab8'],
        ],
      },
    ],
    [
      'w164348252',
      'store',
      {
        ...yard,
        front: 7,
        eaves: 4,
        ridge: 6.8,
        wall: 'brick:#a97c61',
        bars: [
          { edge: 8, deep: 18.99 },
          { edge: 1, deep: 10.2, ridge: 5.39, ridges: 'across' },
        ],
        walls: {
          0: ['sw'],
          1: ['sGs'],
          2: ['ss'],
          3: ['s'],
          4: ['s.sswss.s'],
          5: ['wGw'],
          6: ['s'],
          7: ['wDw'],
          8: ['swwswwswws'],
        },
        roofLights: 8.1,
      },
    ],
    // Narrow range beside the Innes east wall. Its projections stop at
    // the adjacent building, with entrances on the open yard side only.
    [
      'w164365626',
      'store',
      {
        ...yard,
        front: 0,
        eaves: 3.36,
        ridge: 5.12,
        wall: 'brick:#966148',
        bars: [
          { edge: 0, deep: 8.78 },
          { edge: 1, deep: 5.88, ridge: 4.78 },
          { edge: 5, deep: 3.6, ridge: 4.02 },
          { edge: 8, deep: 5.29, roof: 'flat', eaves: 3.23 },
          { edge: 11, deep: 5.81, ridge: 4.64 },
        ],
        walls: { 0: ['ssGwwGwwGs'], 1: ['wWwL'], 11: ['wsGw'] },
        usual: ['.'],
      },
    ],
    // Innes. The guide confirms two floors. The gable and windows
    // over the lower east neighbour remain estimates.
    [
      'w164348349',
      'store',
      {
        ...yard,
        front: 3,
        eaves: 6.8,
        ridge: 11.1,
        floors: 2,
        roof: 'gable',
        cover: 'slate:#595857',
        wall: 'brick:#935e4b',
        head: 2.71,
        canopy: 'slab',
        piers: 0.19,
        walls: {
          0: ['WWssWWssWW', '...ssW....'],
          1: ['sWsWssW', 'wwGwwLs'],
          2: ['sWWsWWsWWs', 'wWWwWwwWWs'],
          3: ['WWwwWW', 'WwDwwW'],
        },
        bands: [
          [3.25, 0.19, 'render:#c2b8a4'],
          [6.23, 0.24, 'brick:#704735'],
        ],
        roofLights: 8.2,
      },
    ],
    [
      'w164365648',
      'store',
      {
        ...yard,
        front: 0,
        eaves: 5.9,
        ridge: 6.7,
        floors: 2,
        roof: 'mono',
        wall: 'zinc:#838380',
        base: 'brick:#a06f54',
        walls: { 0: ['ss.', 'sGw'], 1: ['s.ss', 'wLLw'], 2: ['s.s'], 3: ['.ss.'] },
        head: 2.36,
      },
    ],
    [
      'w164348293',
      'store',
      {
        ...yard,
        front: 3,
        eaves: 3.6,
        ridge: 5.2,
        wall: 'brick:#ad7959',
        piers: 0.12,
        walls: { 0: ['sGss'], 1: ['s.s.s.s'], 2: ['wssw'], 3: ['swwGwsw'] },
        roofLights: 5.9,
      },
    ],
    [
      'w164348295',
      'store',
      {
        front: 0,
        eaves: 2.83,
        wall: 'board:#6f7468',
        door: '#44534c',
        cover: 'felt:#595651',
        walls: { 0: ['LL'], 2: ['s'] },
      },
    ],
    // Four offset stores follow the curve of w129857451. Each opens
    // towards the lane rather than into the building immediately behind.
    [
      'w164365644',
      'store',
      {
        ...yard,
        front: 1,
        eaves: 3.3,
        ridge: 5,
        wall: 'brick:#a97559',
        head: 2.46,
        walls: { 0: ['wss'], 1: ['sGw'], 2: ['w.W'], 3: ['sLs'] },
      },
    ],
    [
      'w164365645',
      'store',
      {
        front: 1,
        eaves: 3.5,
        wall: 'plank:#896e51',
        door: '#5a6554',
        cover: 'felt:#57585a',
        walls: { 0: ['s.s.s'], 1: ['LL'], 2: ['.s.s.'], 3: ['Ls'] },
      },
    ],
    [
      'w164365646',
      'store',
      {
        front: 1,
        eaves: 3.6,
        wall: 'brick:#a57356',
        garageDoor: '#43584e',
        cover: 'felt:#505050',
        walls: { 0: ['ss.ss'], 1: ['G'], 2: ['.s.s.'], 3: ['ss'] },
        sizes: { G: [3.2, 2.83, 0] },
        paths: undefined,
      },
    ],
    [
      'w164365647',
      'store',
      {
        front: 1,
        eaves: 3.5,
        wall: 'painted:#cbbca6',
        door: '#596657',
        cover: 'felt:#54524c',
        walls: { 0: ['sLs.'], 1: ['Ls'], 2: ['s.ss'], 3: ['ss'] },
      },
    ],
  ],
} satisfies StreetStudy
