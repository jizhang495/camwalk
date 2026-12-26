import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// From the path south of the Leisure Park, looking across Cherry Hinton
// Road at the lower end of The Marque. OSM 774e0cc2a for the successive
// setbacks, EA 2022 lidar composite for all four heights. Compare the 2012
// Cherry Hinton Road elevation, Barry Shaw's review (2015), pp.26-29,
// and the substation enclosure mentioned at para 70.
// https://democracy.cambridge.gov.uk/documents/s28175/Barry%20Shaw%20Report.pdf
// Estimate the bay spacing, colours, entrance positions and the higher
// recessed floor on the block by the private road. No attribution to
// present occupiers or assumptions of public cross-block access.

const flank: BlockOptions = {
  front: 1,
  roof: 'flat',
  floors: 3,
  wall: 'brick:#8a6354',
  base: 'brick:#725249',
  panel: 'zinc:#554c47',
  parapet: 0.37,
  trim: '#afa69a',
  frame: '#474343',
  slab: '#bfb6a9',
  rail: 'glass:#677479',
  balcony: [0.91],
  sizes: { F: [1.84, 2.32, 2], P: [1.39, 2.08, 2] },
  door: '#393b3b',
  paths: false,
}
export default {
  blocks: [
    // Three sections of equal depth with the ridge line stepping
    // towards the southern path in two jumps.
    [
      'w135859535',
      'store',
      {
        front: 3,
        eaves: 9.1,
        ridge: 11.4,
        floors: 3,
        wall: 'gault:#c4a776',
        base: 'brick:#a97253',
        roof: 'hip',
        cover: 'concrete:#615859',
        bars: [
          { at: [-28.37, -12.69, 6.09, 18.37], ridges: 'along' },
          { at: [-14.38, 1.22, 2.76, 15.65], ridges: 'along' },
          { at: [-0.16, 15.79, 0, 12.66], ridges: 'along' },
        ],
        frame: '#e1e1d6',
        glazing: 'top',
        gutter: '#343336',
        canopy: 'slab',
        door: '#3c4844',
        walls: {
          11: ['WJwW', 'WFwW'],
          1: ['wWgWw', 'wWDWw'],
          3: ['WwJJW', 'WwFFW'],
          4: ['WnnW'],
          5: ['WnwW', 'WdwW'],
          7: ['nwWn', 'nwWn'],
          9: ['WnwW', 'WnwW'],
          10: ['wwnw'],
        },
        bands: [
          [2.95, 0.14, 'gault:#d6c9ab'],
          [5.96, 0.11, 'brick:#9d6747'],
        ],
        rail: 'bars',
        paths: [
          [
            [-7.19, 2.73],
            [-7.19, -3.95],
          ],
        ],
      },
    ],
    [
      'w326545378',
      'cityFlats',
      {
        ...flank,
        eaves: 9.1,
        ridge: 9.1,
        wall: 'brick:#785347',
        walls: { 1: ['FBPFgPB', 'FFPFDFF'], 2: ['FwFwP'], 3: ['PFJFBJF', 'PFFwFFF'], 0: ['nPFwn'] },
        finishes: { s: 'zinc:#776760' },
        clad: { 1: ['....s..'], 3: ['..s..s.'] },
        widths: { 1: [3.15, 4.22, 2.92, 2.92, 2.4, 3.16, 4.38] },
        plant: [[8.4, 9.18, 4.1, 4.76, 1.27]],
        paths: [
          [
            [14.43, 0],
            [14.43, -6.14],
          ],
        ],
      },
    ],
    [
      'w326547682',
      'cityFlats',
      {
        ...flank,
        eaves: 9.3,
        ridge: 9.3,
        walls: {
          1: ['PFBgBFPFB', 'PFFgFFPFF'],
          0: ['FJwnP', 'FFwnP'],
          2: ['PPwFP'],
          3: ['FPBFgFBPF', 'FPFFDFPPF'],
        },
        finishes: { s: 'zinc:#5a514c' },
        clad: { 1: ['...s.....'], 3: ['....s....'] },
        top: { back: 1.33, high: 2.76, wall: 'zinc:#726962', usual: ['FFnF'] },
        paths: [
          [
            [14.95, 17.94],
            [14.95, 21.48],
          ],
        ],
      },
    ],
    // Ventilation and a plain service door on the yard side, clear of
    // the footway on the west. Exact plant use uncertain.
    [
      'w466364908',
      'store',
      {
        front: 3,
        eaves: 3.2,
        ridge: 4.8,
        roof: 'gable',
        wall: 'brick:#875f4b',
        cover: 'plain:#644738',
        trim: '#48403a',
        gutter: '#4d4640',
        walls: { 3: ['LdL'], 0: ['s.'], 1: ['.s.'] },
        door: '#444947',
        sizes: { L: [2.41, 2.45, 2] },
      },
    ],
  ],
} satisfies StreetStudy
