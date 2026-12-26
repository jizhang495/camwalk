import type { StreetStudy } from '../streetStudies'

// Howes Close on Whitehouse Lane. Retain the 13.5 m square single-storey
// pavilion in OSM, 16 December 2026. The flat 3 m EA range agrees with the
// map height and the 2006 floodlighting application. The later replacement
// proposal has a different form. No completed replacement assumed. Use the
// south-east drive and north-east playing fields to orient the door and high
// changing room lights. Openings, colours and the entrance path estimated.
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
        eaves: 2.86,
        parapet: 0.14,
        cover: 'felt:#575652',
        wall: 'brick:#9b684f',
        frame: '#dad9cb',
        trim: '#dcded4',
        door: '#3d5654',
        head: 2.48,
        canopy: 'slab',
        slab: '#52605b',
        bands: [[2.66, 0.18, 'board:#dedcd0']],
        walls: { 0: ['sDssL'], 1: ['ss.ss'], 2: ['s.s.s'], 3: ['.L..s'] },
        sizes: { s: [1.36, 0.45, 2], D: [1.76, 2.24, 2], L: [1.66, 2.22, 0] },
        paths: [
          [
            [4.06, 0],
            [4.06, -5.36],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
