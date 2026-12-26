import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Great Northern Road, CB1 C1/C2 on the south side and F1 east of the green.
// Cambridge Planning Committee, 8 January 2014, 13/1034/REM §§2.3, 8.28–8.43
// https://democracy.cambridge.gov.uk/documents/s22346/131034REM%20-%20Report.pdf
// https://proctorandmatthews.com/project/cb1-residential
// EA composite 18.8 m and 12.5 m. The submitted six levels at C1/C2 fit
// that range better than the five on the map. Five vertical projections on
// the street, winter gardens at first floor and projecting south balconies.
// Colours, bay counts, exact entrances, screens and roof plant are estimates.
const cb1 = {
  wall: 'gault:#baa889',
  base: 'brick:#877061',
  upper: 'gault:#ccbb9d',
  frame: '#485056',
  sill: '#646661',
  door: '#4e575e',
  cover: 'felt:#81827b',
  panel: 'zinc:#666e74',
  slab: '#736e64',
  rail: 'glass',
  balcony: [1.24],
  canopy: 'slab',
  overhang: 0.08,
  piers: 0.09,
  sizes: { F: [1.49, 2.06, 2], R: [2.43, 2.22, 3], B: [2.15, 2.14, 3], D: [1.64, 2.4, 2] },
} satisfies BlockOptions
const glass = {
  type: 'oriel',
  above: 3.28,
  eaves: 6.11,
  overhang: 0.04,
  wall: 'zinc:#757878',
  frame: '#495257',
  cover: 'zinc:#62676b',
  walls: { 0: ['X'], 1: ['.'], 3: ['.'] },
} satisfies Omit<NonNullable<BlockOptions['add']>[number], 'at'>
export default {
  blocks: [
    [
      'w884938070',
      'cityFlats',
      {
        ...cb1,
        front: 1,
        floors: 6,
        ground: 3.28,
        eaves: 18.46,
        parapet: 0.34,
        bands: [
          [3.23, 0.11, 'render:#a99882'],
          [6.21, 0.2, 'render:#ded3bc'],
          [15.4, 0.22, 'render:#d9ceb9'],
        ],
        walls: {
          1: [
            'FFRFFF'.repeat(5),
            'FFgFPF'.repeat(5),
            'FFgFPF'.repeat(5),
            'FFgFPF'.repeat(5),
            'F.gFPF'.repeat(5),
            'LFDFFF' + 'FFDFLP' + 'FFDFPF' + 'LLDFFF' + 'FFDFPF',
          ],
          0: ['RFFR', 'FWWF'],
          2: ['RPFR', 'FFPF'],
          3: ['BFPPFB'.repeat(5), 'BFPFFB'.repeat(5), 'FFPFFJ'.repeat(5)],
        },
        // First-floor glazed boxes and five projecting stair bays below
        // the top terraces. Stop each skin short of its next neighbour.
        add: [0, 1, 2, 3, 4].flatMap((i) => {
          const start = 17.64 * i
          return [
            { ...glass, at: [start + 3.13, start + 5.7, -0.77, 0.02] as [number, number, number, number] },
            {
              ...glass,
              at: [start + 5.94, start + 8.73, -0.62, 0.02] as [number, number, number, number],
              floors: 4,
              eaves: 15.31,
              walls: { 0: ['g'], 1: ['.'], 3: ['.'] },
            },
          ]
        }),
        plant: [
          [20, 6.2, 8, 3.4, 0.72],
          [66, 6.4, 6.6, 3.5, 0.64],
        ],
      },
    ],
    [
      'w884938062',
      'cityFlats',
      {
        ...cb1,
        front: 12,
        floors: 4,
        ground: 3.28,
        eaves: 12.18,
        parapet: 0.32,
        bands: [
          [3.23, 0.11, 'render:#a99882'],
          [6.14, 0.16, 'render:#dbcab0'],
        ],
        walls: {
          12: ['RFFgPFFR', 'FFFDFFLL'],
          10: ['BFFBPFFBF', 'JFFJPFFJF'],
          9: ['..w.', '....', '....', '....'],
          0: ['.'],
          1: ['wPP'],
          2: ['.'],
          3: ['.'],
          4: ['Fgw', 'FgL'],
          5: ['.'],
          6: ['.'],
          7: ['.'],
          8: ['PFw'],
          11: ['.'],
        },
        plant: [[5.5, 17.9, 4.9, 3.5, 0.52]],
      },
    ],
  ],
} satisfies StreetStudy
