import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Lot 1, east of Burkitt Lane and around Burkitt Walk. WilkinsonEyre
// and Mole. Pale brick duplex fronts step south from Market Square.
// Keep both the darker Energy Centre and supermarket in their own models.
// The 2019 Brick Bulletin identifies the corner tower and upper deck.
// https://www.brick.org.uk/brick-bulletin/eddington-lot-1
// https://www.building.co.uk/buildings/building-awards-2019-housing-project-of-the-year-shortlist/5102188.article
// https://www.cambridge2000.com/cambridge2000/html/other/all_date.html (11 June 2018)
// The mapped levels and EA 2022 ranges at b4224293 guide the heights.
// Extrapolate from the adjoining four-storey wing to the five-storey
// corner at w583179822, which lacks a fit. Exact steps, openings,
// deck layout and colour breaks are estimates throughout.

const duplex = {
  parapet: 0.38,
  wall: 'gault:#d6c5a7',
  base: 'brick:#b8a588',
  cover: 'felt:#7e8075',
  trim: '#938472',
  frame: '#594d44',
  sill: '#ad9274',
  panel: 'plank:#b08b5c',
  head: 2.48,
  door: '#936444',
  canopy: 'none',
  rail: '#5b544c',
  slab: '#c9bca6',
  usual: ['FwP', 'WFP'],
  pitch: 3.55,
  sizes: { P: [1.54, 2, 2], F: [1.55, 2.21, 2], W: [2.38, 1.78, 2], J: [1.87, 2.2, 2] },
} satisfies BlockOptions

export default {
  blocks: [
    // The public glazing returns on the square at the end of the row.
    // The store wall is blind. No sign or tenant for this corner.
    [
      'w501347178',
      'cityFlats',
      {
        ...duplex,
        front: 4,
        eaves: 17.73,
        floors: 5,
        ground: 4.2,
        piers: 0.08,
        walls: { 4: ['PFWFP', 'XXDXX'], 5: ['WPPWPF', 'WXDXLL'], 3: ['FF', 'XX'] },
        solar: 8,
      },
    ],
    // The sixteen paired front bays of Burkitt Lane, doors near the kerb.
    // Edge 3 runs from the north end to the Energy Centre service drive.
    [
      'w501347150',
      'cityFlats',
      {
        ...duplex,
        front: 3,
        eaves: 12.92,
        floors: 4,
        bars: [
          { at: [-0.2, 44.1, -0.1, 10.6], eaves: 12.92 },
          { at: [44.1, 66.6, -0.1, 10.6], eaves: 9.99 },
        ],
        walls: {
          3: ['WPWPWPWPWPWPWPWP', 'FJFJFJFJFJFJFJFJ', 'WdWdWdWdWdWdWdWd'],
          1: ['.w.w............', 'LL.L............'],
        },
        bands: [[6.31, 0.22, 'brick:#c5b18d']],
      },
    ],
    // The narrow north arm of the L facing Eddington Avenue.
    [
      'w501347126',
      'cityFlats',
      {
        ...duplex,
        front: 1,
        ground: 4.18,
        eaves: 13.95,
        walls: { 1: ['FJPFJFPP', 'XXDXXXXX'], 3: ['F.P..FP.', '..L..LL.'] },
        base: 'brick:#b49a75',
        solar: 8,
      },
    ],
    // South face of the Energy Centre, either side of the house joint.
    [
      'w583179821',
      'cityFlats',
      {
        ...duplex,
        front: 2,
        eaves: 12.76,
        walls: { 2: ['JPFJPF', 'WFPWFP', 'FDFWDF'], 0: ['FP', 'WD'], 7: ['WF', 'WF'] },
        solar: 10,
      },
    ],
    [
      'w583179828',
      'cityFlats',
      {
        ...duplex,
        front: 0,
        eaves: 15.65,
        floors: 5,
        bars: [
          { edge: 0, deep: 15, eaves: 12.76 },
          { edge: 2, deep: 13.3, eaves: 15.65 },
        ],
        walls: {
          0: ['JPFJPF', 'WFPWFP', 'WDFWDF'],
          2: ['JFFP', 'FPWD'],
          3: ['JWF', 'WPF'],
          6: ['..........', '..........'],
        },
      },
    ],
    // From Burkitt Lane around the inner garden to the green. The
    // corner rises two floors above the south-western deck range.
    [
      'w583179824',
      'cityFlats',
      {
        ...duplex,
        front: 2,
        eaves: 12.13,
        wall: 'brick:#cbb699',
        walls: { 2: ['PWWPWF', 'JWFPWF', 'WDFWDF'], 0: ['FWPPWF', 'WFFFWF'] },
      },
    ],
    [
      'w583179822',
      'cityFlats',
      {
        ...duplex,
        front: 0,
        eaves: 15.5,
        floors: 5,
        wall: 'brick:#d5c0a2',
        bars: [
          { edge: 0, deep: 10.4, eaves: 15.5 },
          { edge: 5, deep: 10.3, eaves: 9.34 },
        ],
        walls: {
          0: ['PJFFJ', 'PWFFJ', 'FFDXF'],
          3: ['.AAAAAA.'],
          5: ['WJPFWJPFWJPFW', 'FwPFFwPFFwPFF', 'wFWFFwPFFWFwF'],
        },
        clad: { 3: ['o'] },
        finishes: { o: 'plank:#ae875d' },
      },
    ],
    [
      'w583179832',
      'cityFlats',
      {
        ...duplex,
        front: 0,
        eaves: 12.63,
        floors: 4,
        wall: 'brick:#d5c0a2',
        walls: {
          0: ['WPJFWWPJFWW', 'FPPWWFPJFWF', 'WFDPWWFPWFW'],
          2: ['.AAAAA.'],
          1: ['WFP', 'FWP'],
        },
        clad: { 2: ['o'] },
        finishes: { o: 'plank:#ae875d' },
      },
    ],
  ],
} satisfies StreetStudy
