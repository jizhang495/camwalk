import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The private lane behind 34 Cherry Hinton Road returns at the backs of
// Elsworth Place. Cambridge planning report 22/04718/FUL, 13 June 2023,
// identifies a bungalow at 34A and a garage off this lane.
// https://democracy.cambridge.gov.uk/documents/s62794/22-04718-FUL%2034%20Cherry%20Hinton%20Road%20Report.pdf
// Reconstruct as outbuildings around the mapped turning loop w466367334,
// with the larger western outline as a low dwelling. Exact uses, door
// positions, materials and all heights except w1464095686 are estimates.
// For that longer pitched roof use the EA 2022 lidar composite.
// Leave the loop and its approaches as mapped, with no gates or paths.

const yard: BlockOptions = {
  wall: 'brick:#a37459',
  cover: 'felt:#625e59',
  trim: '#d1c9b5',
  gutter: '#373940',
  garageDoor: '#505c54',
  door: '#354339',
  overhang: 0.15,
}

export default {
  blocks: [
    [
      'w172917599',
      'store',
      {
        ...yard,
        front: 0,
        eaves: 2.75,
        ridge: 5.08,
        roof: 'hip',
        cover: 'concrete:#7a5241',
        wall: 'gault:#bd9f76',
        door: '#53645f',
        canopy: 'hood',
        walls: { 0: ['Wdw'], 1: ['WwswsW'], 2: ['.s.'], 3: ['WwswdW'] },
        stacks: [[3.74, 10.3, 2]],
        frame: '#ebe5d9',
        glazing: 'top',
        sizes: { W: [2.17, 1.39, 3] },
      },
    ],
    [
      'w1464095690',
      'store',
      {
        ...yard,
        front: 2,
        eaves: 2.45,
        ridge: 3.34,
        roof: 'gable',
        cover: 'plain:#825643',
        wall: 'plank:#685948',
        walls: { 2: ['sG'], 3: ['.s'] },
        garageDoor: '#454c49',
      },
    ],
    [
      'w1464095689',
      'store',
      {
        ...yard,
        front: 1,
        eaves: 2.66,
        ridge: 3.56,
        roof: 'gable',
        cover: 'concrete:#714e38',
        wall: 'gault:#c1aa7e',
        walls: { 1: ['GG'], 0: ['.s'], 3: ['.d.'] },
        garageDoor: '#e1dbc9',
      },
    ],
    // The three offset roofs beside the southern bend. Short gables
    // across the first two drives, and sheet roofing on the narrow third.
    [
      'w1464095683',
      'store',
      {
        ...yard,
        front: 3,
        eaves: 2.35,
        ridge: 3.38,
        roof: 'gable',
        cover: 'concrete:#66554b',
        walls: { 3: ['G'], 2: ['s.d'] },
        sizes: { G: [3.25, 2.08, 1] },
        garageDoor: '#dedacb',
      },
    ],
    [
      'w1464095685',
      'store',
      {
        ...yard,
        front: 3,
        eaves: 2.42,
        ridge: 3.32,
        roof: 'gable',
        cover: 'plain:#804c38',
        wall: 'render:#d0c4a8',
        walls: { 3: ['G'], 1: ['s'] },
        garageDoor: '#31504e',
      },
    ],
    [
      'w1464095684',
      'store',
      {
        ...yard,
        front: 3,
        eaves: 2.43,
        ridge: 2.66,
        roof: 'lean',
        cover: 'zinc:#747873',
        wall: 'plank:#7a6753',
        walls: { 3: ['G'], 0: ['s..'] },
        garageDoor: '#666864',
      },
    ],
    [
      'w1464095686',
      'store',
      {
        ...yard,
        front: 5,
        eaves: 3.3,
        ridge: 4.2,
        roof: 'gable',
        cover: 'concrete:#675c56',
        wall: 'brick:#aa7856',
        walls: { 5: ['Gd'], 0: ['.ss..'], 4: ['.ws'] },
        widths: { 5: [2.86, 1.74] },
        bars: [
          { at: [0, 4.7, 0, 9.13] },
          { at: [2.36, 4.72, 9.07, 13.6], roof: 'flat', eaves: 2.74, ridge: 2.74 },
        ],
        garageDoor: '#52595c',
      },
    ],
    [
      'w1464095687',
      'store',
      {
        ...yard,
        front: 0,
        eaves: 2.73,
        ridge: 3.87,
        roof: 'gable',
        cover: 'plain:#7c4d3b',
        wall: 'gault:#b69f7d',
        walls: { 0: ['GGwd'], 3: ['.s'], 2: ['.s..'] },
        garageDoor: '#484946',
        widths: { 0: [3.26, 3.25, 2.02, 1.53] },
      },
    ],
  ],
} satisfies StreetStudy
