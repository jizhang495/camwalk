import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Stanton Williams' Lot 2, from Market Square west to the bend in Turing Way.
// RIBA, 5 August 2021, David Valinsky photographs. Light brick grids rise
// above mottled buff plinths. Use continuous pale precast sills, oak doors
// and black timber stores around the courts, with very few private balconies.
// https://www.ribaj.com/buildings/regional-awards-shortlist-2020-east-stanton-williams-key-worker-housing-eddington-cambridge/
// https://pmwhitlockltd.co.uk/lot-2-north-west-cambridge-development/
// OSM levels and footprints at b4224293 and EA 2022 regional height ranges.
// The exact piers, cores, upper setbacks, colours and window spacings are
// estimates. Street-level signs and furniture are in the local place studies.

const stone = 'render:#e2dacb'
const grid = {
  wall: 'gault:#e4d6bc',
  base: 'brick:#baa27d',
  piers: 0.105,
  parapet: 0.37,
  frame: '#63584b',
  trim: '#cfc7b9',
  door: '#b48754',
  sill: '#d8d2c6',
  head: 2.57,
  pitch: 3.35,
  panel: 'zinc:#73614e',
  canopy: 'none',
  cover: 'felt:#787973',
  sizes: { F: [1.65, 2.19, 2], P: [1.46, 2.17, 2], W: [2, 1.72, 2], D: [1.92, 2.6, 2] },
  usual: ['FPF', 'FwF'],
  bands: [
    [3.3, 0.18, stone],
    [6.5, 0.16, stone],
    [9.7, 0.16, stone],
    [12.9, 0.17, stone],
  ],
} satisfies BlockOptions

// Block 2A shares this upper grid. Its recessed ground floor is in
// places/eddingtonMarketLane.ts.
export const square = {
  ...grid,
  floors: 5,
  ground: 4.4,
  head: 2.69,
  bands: [
    [4.33, 0.26, stone],
    [7.62, 0.18, stone],
    [10.91, 0.18, stone],
    [14.2, 0.18, stone],
    [17.49, 0.18, stone],
  ],
  finishes: { t: 'plank:#403e3b' },
} satisfies BlockOptions

export default {
  blocks: [
    // 2D. The short mapped walk w1153597166 passes through the south
    // range roughly 31.6 m from its west end. Keep an open bay right
    // through to paving w1153597163 and a higher range on Market Square.
    // Wileman Way looking west, Hugh Venables, 16 March 2024.
    // https://www.geograph.org.uk/photo/7729277
    // Two buff storeys below the narrow lights and pale projecting bands.
    // Estimate the glazed screen in the four bays west of the passage.
    // Its exact ends, recess depths and the stores farther east are uncertain.
    [
      'w501347108',
      'cityFlats',
      {
        ...square,
        eaves: 17.7,
        front: 0,
        bars: [
          { edge: 0, deep: 11, roof: 'flat', eaves: 15.55 },
          { edge: 7, deep: 16, roof: 'flat', eaves: 15.55 },
          { edge: 1, deep: 16.2, roof: 'flat', eaves: 18.5 },
        ],
        walls: {
          0: [
            '.............nnnnn',
            'nnnnnnnnnnnnnnnnnn',
            'nnnnnnnnnnnnnnnnnn',
            'ssssssssssssssssss',
            '...D..XXXXT.LLLLWW',
          ],
          // Bronze-lined fronts in Bidwells 341190 image 7, facing east.
          // wilemanWay.ts fits the four portals between the piers.
          1: ['FnFFFFFFF', '.........'],
          3: ['FPFFPFF', 'FFFDFFF'],
          4: ['FFP.FFF', 'LLL.LLL'],
          5: ['FFPFFF', 'FPFFDF'],
        },
        widths: { 1: [4.99, 3.12, 3.55, 3.58, 3.51, 3.61, 3.61, 4.36, 5] },
        displayWindows: { 0: [0.02, 4.06], 1: [0.02, 4.06] },
        clad: { 0: ['.', '.', '.', 'b', '.'], 1: ['.', 'b', '.'], 4: ['.', 't'] },
        finishes: { ...square.finishes, b: square.base },
        sizes: {
          ...grid.sizes,
          W: [2.805, 2.52, 2],
          n: [0.82, 2.37, 1],
          s: [0.84, 2.05, 1],
          T: [2.8, 3.15, 0],
        },
        recesses: {
          1: { deep: 0.26, sill: 0.22 },
          0: {
            deep: 0.22,
            sill: 0.23,
            screen: { deep: 0.58, frame: 'enamel:#342e30', glass: 'glass:#2c5356' },
          },
        },
      },
    ],
    // 2F. Two stair cores on the garden side. The long wall facing
    // Pheasant Drive is a full storey taller at its eastern return.
    [
      'w501347109',
      'cityFlats',
      {
        ...grid,
        floors: 5,
        eaves: 15.7,
        front: 4,
        ground: 3.28,
        bars: [
          { edge: 4, deep: 12.2, roof: 'flat', eaves: 12.8 },
          { edge: 3, deep: 15.8, roof: 'flat', eaves: 15.7 },
        ],
        walls: {
          0: ['FPFFgFFPFFPFFgFFPF', 'FPFFDFFWFFWFFDFFPF'],
          2: ['FPFFP', 'FFDFF'],
          4: ['FFPFFPFFPPFFPFFPFFPFFPF', 'WFPFFPFWWFFFPFWFFPFWFFF'],
        },
      },
    ],
    // 2G meets the low west pavilion at its blank south end.
    [
      'w501347110',
      'cityFlats',
      {
        ...grid,
        eaves: 12.99,
        front: 3,
        walls: { 3: ['PFFPFFPFFPFFPF', 'FFFWFFWDWFFFPF'], 1: ['FPFFgFFFFgFFPF', 'FWFFDFFFFDFFWF'] },
        solar: 12,
      },
    ],
    [
      'w501347111',
      'cityFlats',
      {
        ...grid,
        eaves: 13.1,
        front: 0,
        wall: 'gault:#dbceba',
        walls: {
          0: ['FFPPFFPFFPFFPFFPFF', 'FLFFFWFFFWFFFWFFFW'],
          2: ['FPFFgFFFPFPFFgFFPF', 'FFWFDFFWFFFWFDFFWF'],
        },
        solar: 16,
      },
    ],
    [
      'w501347112',
      'cityFlats',
      {
        ...grid,
        floors: 5,
        eaves: 15.34,
        front: 3,
        ground: 3.12,
        walls: { 3: ['FPFFPFF', 'FWFFPFF'], 2: ['PFFF', 'FFDF'], 0: ['FWFF', 'FWWF'] },
        solar: 8,
      },
    ],
    // No fitted height or use for this return against 2G. Estimate
    // a single storey of screened service doors from the adjacent stores.
    [
      'w501347096',
      'store',
      {
        front: 0,
        eaves: 3.05,
        wall: 'plank:#4a4740',
        door: '#373736',
        parapet: 0.16,
        cover: 'felt:#80856f',
        walls: { 0: ['.LL.'], 1: ['.L..'] },
      },
    ],
  ],
} satisfies StreetStudy
