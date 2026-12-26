import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Whytford Close, facing into the estate and backing onto Elizabeth Way.
// Continue the colours and fine brown soldier band of the 2002–03
// Longworth scheme around the corner.
// https://media.onthemarket.com/properties/4113392/457300183/document-0.pdf
// Two levels from OSM Dec 2026, heights from the EA 2022 composite.
// The mapped outlines do not divide the dwellings, so estimate the
// party lines at 5.7 to 5.8 m centres. No thresholds on the cycleway.
const terrace = {
  front: 0,
  floors: 2,
  wall: 'gault:#caae80',
  bands: [[3.02, 0.15, 'brick:#815945']],
  cover: 'slate:#5d646e',
  lintel: 'brick:#815945',
  gutter: '#3c4040',
  frame: '#f2f1ea',
  trim: '#e5e2d8',
  door: '#404c51',
  canopy: 'hood',
  paths: false,
  sizes: { w: [1.57, 1.43, 2], n: [0.73, 1.4, 1], W: [2.05, 1.47, 3] },
  roof: 'gable',
  ridges: 'along',
} satisfies BlockOptions
export default {
  blocks: [
    [
      'w131412549',
      'courtFlats',
      {
        ...terrace,
        eaves: 6.3,
        ridge: 8.2,
        walls: { 0: ['wnnwwnnwwnnwwn', 'wddwwddwwddwwd'], 1: ['.s.'], 2: ['wWWwwWWwwWWwwW'], 3: ['.s.'] },
      },
    ],
    [
      'w131412548',
      'courtFlats',
      {
        ...terrace,
        eaves: 6.5,
        ridge: 8.4,
        door: '#5c453e',
        walls: { 0: ['nwwnnwwn', 'dwwddwwd'], 1: ['.n.'], 2: ['WwwWWwwW'], 3: ['.s.'] },
      },
    ],
  ],
} satisfies StreetStudy
