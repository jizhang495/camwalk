import type { StreetStudy } from '../streetStudies'

const abbeyBays = [1.4, 1.84, 1.84, 1.84, 1.84, 1.84, 1.84, 1.84, 1.4]

// South of Purbeck Road. OSM b4224293 locates the long tennis shed
// against three short spurs off the east path, the enclosed U west
// of w4196842, and the one-level nursery on the north side of Harrison
// Drive. The Abbey College location guide puts its campus opposite
// Purbeck House. Leave the two unnamed outlines and shop unsigned.
// https://www.abbeycambridge.co.uk/locations-facilities/
// https://www.hillsroadsportscentre.co.uk/
// https://www.kidsplanetdaynurseries.co.uk/news-and-events/kids-planet-chris-abell-oustanding/
// EA 2022 composite values in metres. Apex positions, exact storeys,
// doors and cladding are estimates. The 2022 nursery has no roof fit.
export default {
  blocks: [
    // Two clear spans. EA 6.5–10.8 m are P18/P94, with no ridge fit.
    // On the visible south span extrapolate the two planar slopes to
    // their ends (5.48–11.14 m). The Harrison Drive gable and eastern
    // return have olive sheet cladding down to the plinth, with rooflights
    // in the pale sheeting. Mr Ignavy, 17 April 2022, Geograph 7172056.
    // See places/harrisonCourts. Keep the three exits to w1430305601–3.
    [
      'w143732859',
      'store',
      {
        front: 6,
        eaves: 6.5,
        ridge: 10.8,
        roof: 'gable',
        ridges: 'across',
        floors: 2,
        wall: 'zinc:#747954',
        cover: 'zinc:#c3b78a',
        trim: '#c7c4ac',
        gutter: '#43473b',
        frame: '#424e50',
        head: 2.55,
        canopy: 'slab',
        bars: [
          { edge: 6, deep: 49.4, more: [0.3, 5.8], ridges: 'across' },
          { edge: 2, deep: 65.9, more: [0.2, 0.2], ridges: 'across', eaves: 5.48, ridge: 11.14 },
        ],
        walls: {
          6: ['.WWWggWWW.', '.XXXDDXXX.'],
          5: ['..s..s..s..s..', '........D.....'],
          3: ['....................', '......D..........D..'],
          2: ['.', '.'],
          9: ['s..s..s..s', 'L.........'],
        },
        sizes: { s: [1.93, 0.71, 2] },
      },
    ],
    // 12.7–17.8 on the U. The extra level follows the busway.
    // West face, Hugh Venables, 5 June 2016. The two white surrounds
    // have seven lights above two groups of three. Estimate the same
    // span at the south end of longer edge 16. The coloured panels
    // between the actual openings are in blocks/w193384096.ts.
    // https://www.geograph.org.uk/photo/5163570
    [
      'w193384096',
      'studentRooms',
      {
        front: 7,
        floors: 5,
        eaves: 15.74,
        parapet: 0.45,
        wall: 'brick:#ac6346',
        base: 'brick:#835245',
        frame: '#474d55',
        panel: 'zinc:#989b9a',
        pitch: 3.18,
        bars: [
          { edge: 0, deep: 16.2, eaves: 12.7, more: [12, 1] },
          { edge: 16, deep: 24.8, eaves: 15.74, more: [1, 24] },
          { edge: 10, deep: 13.1, eaves: 15.74, more: [1, 24] },
          { edge: 8, deep: 15.4, eaves: 12.7, more: [1, 9] },
        ],
        walls: {
          0: ['FPPFPPgPPFPP', 'FXPXXPDXXFPP'],
          5: ['WPPWPPgPPWPPW', 'WPPWXXDXXWPPW'],
          7: ['gWWPg', 'gXXDg'],
          8: ['PFP'],
          10: ['WWWWW', 'nnnnn'],
          11: ['n', '.'],
          12: ['.nnnnnnn.', '.www.www.', '.F..F.F..'],
          13: ['.n.', '...'],
          14: ['WW'],
          15: ['WW'],
          16: ['WWW.nnnnnnn.', 'WWW.www.www.', 'WWW.s.ssXXX.'],
          17: ['gWWPPWWg'],
        },
        widths: { 12: abbeyBays, 16: [3.07, 3.07, 3.07, ...abbeyBays] },
        sizes: { n: [0.88, 2.12, 1], w: [0.93, 1.54, 1] },
        finishes: { a: 'brick:#c9a474:#b59875:0.54', r: 'render:#f5f4ef', t: 'plank:#8a6946' },
        clad: {
          10: ['a'],
          11: ['r', 't'],
          12: ['r', 't'],
          13: ['r', 't'],
          14: ['a'],
          15: ['a'],
          16: ['aaarrrrrrrrr', 'aaattttttttt'],
        },
      },
    ],
    [
      'w172139022',
      'studentRooms',
      {
        front: 3,
        eaves: 10.4,
        floors: 3,
        parapet: 0.4,
        wall: 'brick:#a5664e',
        base: 'brick:#864f42',
        panel: 'zinc:#9d9b94',
        walls: { 1: ['WgWWW', 'XDXWW'], 3: ['WWgWWgW', 'WXDXXgW'], 5: ['PPPPgPPPPgPPPPP'], 6: ['nwP'] },
        plant: [[9.8, 4.45, 5.2, 2.7, 1.6]],
      },
    ],
    [
      'w172139023',
      'studentRooms',
      {
        front: 3,
        eaves: 7.8,
        ridge: 9.5,
        roof: 'gable',
        parapet: 0,
        floors: 2,
        wall: 'brick:#aa7257',
        cover: 'concrete:#63595a',
        frame: '#474c4c',
        piers: 0.14,
        head: 2.76,
        walls: { 0: ['ww', 'XW'], 1: ['wWwwWww', 'sLswwLs'], 3: ['WWgWWgWW', 'XXDXXDXX'] },
        canopy: 'none',
      },
    ],
    [
      'w1214790634',
      'store',
      {
        front: 0,
        eaves: 3.84,
        parapet: 0.29,
        wall: 'gault:#c3a788',
        frame: '#594a3e',
        head: 2.76,
        canopy: 'slab',
        sizes: { W: [2.01, 2.08, 2] },
        walls: { 0: ['XDXW'], 2: ['wL'], 3: ['WWXWWwWWXWWw'], 4: ['swwLs'], 5: ['FWWFWWXWWFWWW'] },
        clad: { 0: ['aaa.'], 5: ['a..a..a..a...'] },
        finishes: { a: 'plank:#aa855e' },
      },
    ],
  ],
} satisfies StreetStudy
