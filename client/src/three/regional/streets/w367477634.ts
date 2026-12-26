import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Vet School north drive, w15n7 and w16n7. Court and wing edges from the
// 16 Dec 2026 Cambridgeshire extract, metres above ground from EA 2022
// regionalHeights. See also the original low ranges in the Department's
// 20 Oct 2025 account and the Gresham entrance in the access guide.
// https://www.vet.cam.ac.uk/news/celebrating-70-years-cambridge-vet-school-building
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-veterinary-medicine-pm-building-the-gresham-building
// Openings, roof forms, service doors, colours and the division into bays
// are estimates. The drive runs west and the Hammond court opens to it.
const lab: BlockOptions = {
  wall: 'brick:#a76d57',
  cover: 'slate:#5d5a56',
  roof: 'hip',
  overhang: 0.24,
  head: 2.88,
  glazing: 'top',
  sill: '#d4ccbd',
  frame: '#e5e5dc',
  trim: '#d7d3c9',
  sizes: { W: [2.26, 1.7, 3], w: [1.51, 1.65, 2], s: [1.31, 0.79, 2] },
  canopy: 'slab',
  door: '#455957',
  paths: undefined,
  mitrePaths: true,
  usual: ['wsw'],
  street: ['W'],
  pitch: 3.14,
}

export default {
  blocks: [
    // Hammond. Two unequal legs and the low north link over the back of
    // the open-ended court. The two small jogs in its plan are retained.
    [
      'w129857454',
      'store',
      {
        ...lab,
        front: 4,
        eaves: 3.4,
        ridge: 5.7,
        bars: [
          { edge: 6, deep: 10.84, more: [0.45, 0] },
          { edge: 12, deep: 7.41, more: [0, 3.91], ridge: 5.12 },
          { edge: 11, deep: 8.19, ridge: 5.22 },
          { edge: 9, deep: 7.6, more: [6.2, 8.2], ridge: 5.28 },
        ],
        walls: {
          0: ['wwDwwwsL'],
          1: ['swWw'],
          4: ['wwwWwDwWwsw'],
          5: ['wws'],
          6: ['wWWwWWwWWwWWwW'],
          7: ['ss.'],
          9: ['WssW'],
          11: ['swWs'],
          12: ['wWwWwWwWw'],
        },
        bands: [[0.29, 0.15, 'brick:#815947']],
      },
    ],
    // Separate taller, stepped T on the east, with two south faces.
    [
      'w164365628',
      'store',
      {
        ...lab,
        front: 1,
        floors: 2,
        eaves: 5.6,
        ridge: 9,
        wall: 'brick:#ac7258',
        head: 2.25,
        bars: [
          { edge: 2, deep: 13.45 },
          { edge: 7, deep: 11.15, more: [0, 5.8], ridge: 8.19 },
        ],
        walls: {
          1: ['wWwW', 'wDwW'],
          2: ['wwwwww'],
          3: ['wsws'],
          5: ['wwwsw'],
          6: ['s.s'],
          7: ['WWwWW', 'WWsWW'],
        },
        bands: [[2.73, 0.14, 'render:#dfd4c4']],
      },
    ],
    // Gresham. The narrow southern leg faces the path that turns towards
    // Soulsby. High lights on the broad north room and a lower south ridge.
    [
      'w164348267',
      'store',
      {
        ...lab,
        front: 3,
        eaves: 4.2,
        ridge: 7.8,
        head: 3.12,
        wall: 'brick:#9b624b',
        bars: [
          { edge: 8, deep: 25.38 },
          { edge: 3, deep: 11.92, more: [6.4, 0], ridge: 6.75, roof: 'gable' },
        ],
        walls: {
          2: ['sW'],
          3: ['WDww'],
          4: ['www'],
          5: ['wwsw'],
          6: ['Ws'],
          7: ['ssWWssWW'],
          8: ['sWsWssWsWs'],
          9: ['wwWWLs'],
        },
        piers: 0.083,
        bands: [[3.65, 0.17, 'painted:#d8d7c9']],
      },
    ],
    // Coombs-Wolfson. Entrance on the short south projection in line with
    // w256159256. Keep the whole east flank beside w256159255 clear.
    [
      'w164348366',
      'store',
      {
        ...lab,
        front: 1,
        eaves: 4.4,
        ridge: 6.3,
        wall: 'brick:#b37c63',
        roof: 'gable',
        bars: [
          { edge: 4, deep: 10.61 },
          { edge: 1, deep: 7.5, ridges: 'across', ridge: 5.77 },
        ],
        walls: { 0: ['ww'], 1: ['wDw'], 2: ['ss'], 4: ['WWsWWsWWsWW'], 5: ['.ss.'], 6: ['sWWsWWsWWsW'] },
        head: 3.24,
        piers: 0.094,
        bands: [[3.7, 0.18, 'render:#cfc5af']],
      },
    ],
    // Two offset blocks touch at a single corner. Keep their plant on
    // separate roof plates, facing the paths to the south and west.
    [
      'w164365629',
      'store',
      {
        ...lab,
        front: 1,
        eaves: 3.6,
        roof: 'flat',
        parapet: 0.21,
        cover: 'felt:#545452',
        wall: 'painted:#c3beb0',
        walls: {
          0: ['wsw'],
          1: ['wwDww'],
          2: ['.ss'],
          3: ['WW.WW'],
          4: ['wWs'],
          5: ['Ls.'],
          6: ['sWW'],
          7: ['ssw'],
        },
        plant: [
          [4.7, 5, 3.5, 2.1, 0.85],
          [-2.2, 17, 2.9, 2.5, 0.72],
        ],
      },
    ],
    // No height fit for the brick hut just east of w129857428.
    [
      'w164348359',
      'store',
      {
        ...lab,
        front: 6,
        eaves: 3.04,
        ridge: 4.51,
        wall: 'brick:#94644f',
        roof: 'gable',
        walls: { 1: ['ww'], 4: ['s.ww'], 5: ['ss.'], 6: ['wDwL'] },
        head: 2.31,
        canopy: 'none',
      },
    ],
  ],
} satisfies StreetStudy
