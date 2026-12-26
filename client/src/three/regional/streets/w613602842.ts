import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// 2003 Civil Justice Centre scheme, §§ 2.1–2.4. Use the measured heights
// for the realised buildings. Proportions, window modules and penthouses
// inferred. The prominent north bay sits forward on the East Road line.
// https://democracy.cambridge.gov.uk/Data/Planning/20030122/Agenda/C021063FP%20196-197%20East%20Road.pdf#page=2
const civic: BlockOptions = {
  paths: false,
  floors: 4,
  wall: 'gault:#bcab8d',
  base: 'render:#b7afa3',
  frame: '#4f5151',
  panel: 'zinc:#767a77',
  parapet: 0.37,
  trim: '#a0988a',
  ground: 4.33,
  usual: ['W'],
  sizes: { W: [2.35, 2.14, 3] },
  head: 2.96,
}
export default {
  blocks: [
    [
      'w172412804',
      'studentRooms',
      {
        ...civic,
        front: 2,
        eaves: 16.5,
        ridge: 16.5,
        piers: 0.19,
        walls: {
          2: ['wwwwggwwww', 'wwwwDDwwww'],
          4: ['FFnF', 'XXnX'],
          5: ['nwnw'],
          6: ['W.W'],
          7: ['wnwn'],
          8: ['.W.W'],
          9: ['nwnw'],
          10: ['nWWn'],
          11: ['WWggWWW', 'WWgdWWW'],
        },
        bands: [
          [4.1, 0.22, 'render:#d8d1be'],
          [16.08, 0.34, 'render:#d3ccb9'],
        ],
        plant: [[10, 8.4, 11.2, 7.4, 2.4]],
      },
    ],
    [
      'w47379888',
      'studentRooms',
      {
        ...civic,
        front: 2,
        eaves: 15.4,
        ridge: 15.4,
        wall: 'brick:#ad795e',
        frame: '#464339',
        walls: {
          2: ['WWWgWWWW', 'XXXDXXXX'],
          3: ['.'],
          1: ['.'],
          5: ['WnWnW'],
          6: ['nWn'],
          7: ['WnWnW', 'WdWnW'],
        },
        bands: [
          [4.14, 0.24, 'render:#d0c6b4'],
          [7.85, 0.22, 'render:#d0c6b4'],
          [11.42, 0.23, 'render:#d0c6b4'],
        ],
        top: { back: 2.1, high: 3.32, wall: 'zinc:#625e59', usual: ['W'] },
      },
    ],
    [
      'w171285868',
      'councilFlats',
      {
        front: 2,
        paths: false,
        eaves: 9.6,
        ridge: 11.9,
        wall: 'gault:#bc9e74',
        cover: 'slate:#636369',
        roof: 'hip',
        glazing: 'top',
        walls: { 2: ['wwnwwnw', 'WWDwwnW'], 1: ['WwW', 'WdW'], 3: ['.'], 5: ['nw'] },
        sill: '#d3c8b3',
        lintel: 'brick:#9b5c48',
      },
    ],
  ],
} satisfies StreetStudy
