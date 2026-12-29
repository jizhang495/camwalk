import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Mecanoo's Lot 3, north-east of Turing Way, between Wileman Way and
// Burkitt Lane. The T-shaped spine and the two triangular end buildings
// enclose the gallery courts. Keep the oddly spaced white lights and
// varied buff brickwork separate from the regular grid across the street.
// https://www.mecanoo.nl/Projects?project=125 (completed 2018)
// https://worldarchitecture.org/architecture-news/efhnn/mecanoo-transforms-a-site-of-university-of-cambridge-into-worker-housing-with-textured-facade.html (2020)
// https://www.thinkhouse.org.uk/site/assets/files/3030/cqp0824.pdf#page=5
// Match OSM levels and the EA regional survey at b4224293. The larger
// 15.5–16.9 m range on 3A includes the tall halls. Window sequences,
// gallery lengths, entrances, parapets and panel counts are estimates.
// The street faces of 3A, 3C and 3D use the same plans in places/turingCourt.
// Hugh Venables, 16 March 2024 https://www.geograph.org.uk/photo/7729275
// John Sutton, 10 May 2023 https://www.geograph.org.uk/photo/7479293

const courts = {
  floors: 3,
  wall: 'gault:#d4b58b',
  cover: 'felt:#797b71',
  parapet: 0.34,
  pitch: 3.6,
  frame: '#ecebe5',
  trim: '#d2d0c4',
  sill: '#e2dfd5',
  head: 2.52,
  panel: 'plank:#a88257',
  door: '#946d47',
  slab: '#c6bfae',
  rail: '#736962',
  canopy: 'none',
  sizes: { w: [1.51, 1.83, 2], F: [1.34, 2.22, 1], W: [2.25, 1.89, 2], n: [0.89, 1.95, 1] },
  finishes: { o: 'plank:#ab865e' },
  usual: ['w.nW', 'FW.n', 'wn.W'],
} satisfies BlockOptions

export default {
  // The cycle track and paved walk run behind the planted separator
  // either side of Burkitt Lane. Keep the raised kerb underneath it.
  walks: [
    [5, -1, 'grass:#879a5f'],
    [6, -1, 'grass:#879a5f'],
  ],
  blocks: [
    [
      'w501347113',
      'cityFlats',
      {
        ...courts,
        front: 8,
        eaves: 15.18,
        ground: 4.35,
        floors: 4,
        wall: 'brick:#b6937f:#c6b6a6:1',
        solar: 24,
        walls: {
          8: ['WnFw', 'FwwW', 'nFWw', 'XDXw'],
          0: ['Wn.FgFWn', 'FwWngnFw', 'nFWwgWnF', 'FwWDgXFw'],
          4: ['wWnwFgF.nWnWFgn', 'nFwWngwF.nWFwgF', 'FwnWngnWFw.nWgn', 'WWnFDgXwnWWFDgX'],
          6: ['wF.gwWFnnF.WnFgwWn', 'FwngWnF.nwFW.wgnWF', 'wFWg.nwFWnFFnwgwWn', 'FWXgDwnWnFwwnDgXwn'],
        },
        clad: { 8: ['.', 'o'], 4: ['.', 'o'], 6: ['.', 'o'] },
      },
    ],
    // L-shaped east wing, with the decks looking inward across the
    // gardens. Keep the two runs short of the inside corner.
    [
      'w501347114',
      'cityFlats',
      {
        ...courts,
        front: 3,
        eaves: 9.14,
        solar: 18,
        walls: {
          0: ['AAAAAA.'],
          1: ['.AAAAAAAAAA'],
          3: ['Wn.FwWnWFwnw.WnFww', 'FwW.nFwnWwFWn.nWWF', 'nFWw.WnFFWnwFwW.nw'],
          4: ['nWwFW.wFwWnF', 'WF.nwwFWn.wF', 'FwWnFww.nWwF'],
        },
        clad: { 0: ['o'], 1: ['o'] },
      },
    ],
    // Five-storey point at the Burkitt Lane junction. Edge 2 faces
    // back over the steps rather than out to the cycle lane.
    [
      'w501347115',
      'cityFlats',
      {
        ...courts,
        front: 4,
        eaves: 15.17,
        floors: 5,
        wall: 'brick:#856e62:#aea69a:1',
        solar: 12,
        walls: {
          4: ['FwnWnWF', 'WFnw.Wn', 'nWWwFwF', 'FwWnFwn', 'WwnFwwW'],
          0: ['WnFwnWFwn', 'Fw.WnFwnW', 'nWWFw.nnF'],
          2: ['wFgnWnF.wWF', 'nWgwFwWn.Fw', 'FXgDWFwWWnF'],
        },
        clad: { 2: ['.', 'o'] },
      },
    ],
    [
      'w501347116',
      'cityFlats',
      {
        ...courts,
        front: 3,
        eaves: 9.43,
        wall: 'brick:#987a69:#b5ab9f:1',
        solar: 10,
        walls: { 1: ['AAAAAA'], 3: ['FwW.nWF', 'nWFwnWw', 'wWnWF.n'] },
        clad: { 1: ['o'] },
      },
    ],
    [
      'w501347117',
      'cityFlats',
      {
        ...courts,
        front: 5,
        eaves: 12.08,
        floors: 4,
        solar: 10,
        wall: 'brick:#c3a17a',
        walls: {
          5: ['WnF.FwW', 'nFwwWnF', 'FWnWwnF', 'Ww.nFWW'],
          1: ['nWnFWwgWF.nw', 'wFnwWngwFnWW', 'nWFwFXgDFnWw'],
          4: ['wnFWnnWwF.n', 'Wn.wWFwnFwW', 'nFwWwFFnW.F'],
        },
        clad: { 1: ['.', 'o'] },
      },
    ],
    [
      'w501347118',
      'cityFlats',
      {
        ...courts,
        front: 3,
        eaves: 9.39,
        solar: 12,
        walls: { 1: ['AAAAAAA'], 3: ['nFWwF.nWw', 'Wwn.WFwFn', 'wWnFwwWnF'] },
        clad: { 1: ['o'] },
      },
    ],
    [
      'w501347119',
      'cityFlats',
      {
        ...courts,
        front: 2,
        eaves: 9.13,
        solar: 10,
        wall: 'gault:#dabe96',
        walls: { 0: ['AAAAAA'], 2: ['wnFWW.n', 'nWWwFwn', 'FW.nwWF'] },
        clad: { 0: ['o'] },
      },
    ],
  ],
} satisfies StreetStudy
