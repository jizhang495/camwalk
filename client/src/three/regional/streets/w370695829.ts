import type { StreetStudy } from '../streetStudies'

// Howes Close on Whitehouse Lane. Retain the 13.5 m square single-storey
// pavilion in OSM, 16 December 2026. The flat 3 m EA range agrees with the
// map height and the 2006 floodlighting application. The later replacement
// proposal has a different form. No completed replacement assumed. Use the
// south-east drive view of 26 January 2024 for the high grilles and blue
// entrance. The path turns back to the gravel. Returns and rear estimated.
// https://www.geograph.org.uk/photo/7700557
// https://scambs.moderngov.co.uk/documents/s15428/1742%20-%20Girton.pdf
// https://www.geograph.org.uk/photo/4502275 (9 May 2015)
// https://www.aru.ac.uk/about-us/new-spaces/cambridge-new-developments/howes-close
export default {
  blocks: [
    [
      'w370695821',
      'store',
      {
        front: 0,
        eaves: 2.91,
        ground: 2.91, // The high lights almost meet the roof fascia.
        parapet: 0.09,
        cover: 'felt:#575652',
        wall: 'brick:#50312d:#5a433e:0.66',
        frame: '#595658',
        trim: '#4a4847',
        door: '#243657',
        garageDoor: '#555258',
        head: 2.58,
        bands: [[2.66, 0.29, 'board:#a19e98']],
        walls: { 0: ['W.wdGn'], 1: ['ss.ss'], 2: ['s.s.s'], 3: ['.L..s'] },
        widths: { 0: [5.52, 0.59, 2.54, 1.9, 2.3, 0.68] },
        sizes: {
          W: [3.72, 0.43, 4],
          w: [1.64, 0.43, 2],
          n: [0.38, 0.43, 1],
          s: [1.36, 0.45, 2],
          d: [0.94, 2.49, 1],
          G: [1.68, 2.54, 0],
          L: [1.66, 2.22, 0],
        },
        paths: [
          [
            [9.6, 0],
            [9.6, -1.6],
            [4.06, -5.3],
          ],
        ],
        mitrePaths: true,
      },
    ],
  ],
} satisfies StreetStudy
