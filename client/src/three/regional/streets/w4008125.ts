import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Return above Chesterton Rec. Path towards Longworth Avenue. EA 2022
// gives high, shallow roofs. OSM Dec 2026 has individual plots facing
// the green. Give them separate doors there and no projecting galleries
// on the tight path behind. Materials estimated from the 2002–03 scheme.
// https://media.onthemarket.com/properties/4113392/457300183/document-0.pdf
const green = {
  front: 0,
  floors: 3,
  eaves: 9.48,
  ridge: 11.2,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#c9ae85',
  cover: 'slate:#5b626c',
  trim: '#e7e5dd',
  frame: '#f4f0e5',
  rail: '#455056',
  bands: [
    [3.02, 0.15, 'brick:#815945'],
    [6.13, 0.15, 'brick:#815945'],
  ],
  lintel: 'brick:#856047',
  paths: false,
  canopy: 'hood',
  usual: ['.'],
  sizes: { w: [1.42, 1.45, 2], J: [1.86, 2.12, 2] },
} satisfies BlockOptions
export default {
  blocks: [
    [
      'w803111662',
      'courtFlats',
      {
        ...green,
        eaves: 8.3,
        ridge: 10.3,
        door: '#3a4a50',
        walls: { 0: ['nw', 'nJ', 'dw'], 2: ['wn', 'Ww'], 3: ['.s.n.'] },
      },
    ],
    [
      'w803111663',
      'courtFlats',
      {
        ...green,
        eaves: 10.1,
        ridge: 11.4,
        door: '#5f4641',
        walls: { 0: ['wn', 'Jn', 'wd'], 2: ['nw', 'wW'] },
      },
    ],
    [
      'w803111664',
      'courtFlats',
      { ...green, door: '#494d59', walls: { 0: ['nw', 'nJ', 'dw'], 2: ['wn', 'Ww'] } },
    ],
    [
      'w803111665',
      'courtFlats',
      { ...green, door: '#31483e', walls: { 0: ['wn', 'Jn', 'wd'], 2: ['nw', 'wW'] } },
    ],
    // The projecting elbow of the larger block follows the footpath.
    [
      'w131414431',
      'gardenCourt',
      {
        ...green,
        eaves: 9.6,
        ridge: 11,
        roof: 'hip',
        front: 0,
        bars: [
          { edge: 4, deep: 10.58, more: [2, 0.55] },
          { edge: 3, deep: 11.17, more: [0.05, 0.18] },
        ],
        walls: { 0: ['Wgnw', 'WDnw'], 1: ['Jwn', 'wwn'], 2: ['.ns.'], 3: ['Wwnw'], 4: ['wnWwnW'], 5: ['.n.'] },
      },
    ],
  ],
} satisfies StreetStudy
