import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D06 B784-07, the south side of Luard Road, working west from Hills
// Road. Use the mapped walls. The EA TL4555 roof returns sit about
// five metres behind these fronts. Estimate the heights above terrain
// from the whole roof profile. J Rattray's survey shows the variety of
// gables and roof rooms here before the later project at No. 11.
// https://www.j-architecture.com/_files/ugd/c3d746_354687f41cf44bfa97c18ea29f664774.pdf
const south: HomeChange = {
  thrift: true,
  flatBacks: true,
  screen: false,
  roof: 'hip',
  wall: 'brick:#94583f',
  cover: 'plain:#755344',
  overhang: 0.2,
  frame: '#ebeae4',
  sill: '#dbd7c4',
  gutter: '#38302e',
  stack: 'right',
  stackHead: 'corbel',
  stackWall: 'brick:#85482f',
  stackHigh: 1.11,
  pots: 3,
  glazing: 'top',
  doorStyle: 'stained',
  bay: false,
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
}

export default {
  // Retain the approaches to Nos. 4 and 6 between the surveyed crowns.
  limes: [
    [3, 76.12, 8.41, 9.24],
    [3, 51.41, 7.62, 7.95],
  ],
  homes: [
    // Tall front range at No. 2 with a set-back return. The window
    // sizes, door, tiles and joinery are estimates from the group.
    {
      type: 'detached',
      ...south,
      edge: 2,
      depth: 10.88,
      eaves: 6.04,
      ridge: 9.17,
      ridges: 'across',
      roof: 'gable',
      wall: 'brick:#9d5d44',
      cover: 'plain:#695144',
      side: {
        eaves: 5.27,
        ridge: 7.74,
        roof: 'cross',
        walls: {
          front: {
            lower: [
              [0.25, 1.57, 2],
              [0.73, 1.72, 3],
            ],
            upper: [
              [0.25, 1.41, 2],
              [0.73, 1.63, 3],
            ],
          },
        },
      },
      porch: 'round',
      door: 3.38,
      lower: [[0.32, 1.66, 3]],
      upperWindows: [
        [0.32, 1.58, 3],
        [0.755, 0.87, 1],
      ],
      paint: '#3f5046',
      homes: [['w172138947', 'L']],
    },
    // Bidwells, No. 4. The two tall gables frame pale panels above
    // a sheltered front door. The upper roughcast runs down to a
    // string course over the brick. The forward stack is simplified.
    // https://www.onthemarket.com/details/11055876/
    {
      type: 'detached',
      ...south,
      edge: 2,
      depth: 12.63,
      eaves: 5.82,
      ridge: 8.57,
      wall: 'brick:#954d34',
      upper: 'dash:#c4ad8d',
      split: 2.96,
      cover: 'agedClay:#6c4b40',
      gables: [
        { at: 0.163, wide: 5.08, top: 8.39 },
        { at: 0.834, wide: 5.18, top: 8.52 },
      ],
      band: 'brick:#85412d',
      bandAt: [2.93],
      bandHigh: 0.11,
      gutter: '#803c2d',
      pipe: '#7e352b',
      stackIn: 3.89,
      stackWall: 'dash:#b69d7f',
      stackBand: 'brick:#754132',
      stackHigh: 0.76,
      pots: 2,
      porch: 'cheeks',
      door: 8.43,
      paint: '#73533b',
      sideLight: false,
      lower: [
        [0.083, 0.92, 2],
        [0.201, 1.64, 3],
        [0.783, 0.53, 1, 2.37, 0.94],
      ],
      upperWindows: [
        [0.094, 0.82, 1],
        [0.18, 1.08, 2],
        [0.272, 0.87, 1],
        [0.381, 1.12, 2],
        [0.503, 1.68, 3],
        [0.626, 1.12, 2],
        [0.891, 1.82, 3],
      ],
      glazing: 'plain',
      patches: [
        [0.378, 1.56, 2.98, 5.74, 'render:#eeede2'],
        [0.432, 0.14, 2.98, 5.74, 'board:#684f39'],
        [0.5025, 2.1, 2.98, 5.74, 'render:#eeede2'],
        [0.573, 0.14, 2.98, 5.74, 'board:#684f39'],
        [0.627, 1.55, 2.98, 5.74, 'render:#eeede2'],
      ],
      walls: {
        right: {
          bay: { shape: 'square', storeys: 1, wide: 3.12, out: 0.73, top: 'hip', at: 0.28, lights: 4 },
          upper: [
            [0.232, 1.16, 2],
            [0.816, 0.97, 2],
          ],
        },
      },
      drive: 'full',
      flank: 'hedge',
      homes: [['w172139026', 'L']],
    },
    // No. 6, Cambridge 2000 (31 December 2000). A white gabled
    // doorway, three small dormers and red brick under slate. Use
    // the archival view only for the surviving architectural form.
    // https://www.cambridge2000.com/cambridge2000/html/0012/PC313081.html
    {
      type: 'detached',
      ...south,
      edge: 4,
      depth: 12.96,
      eaves: 6.65,
      ridge: 10.64,
      wall: 'brick:#813e2a',
      cover: 'slate:#4a494a',
      crest: '#545150',
      gutter: '#272826',
      stackIn: 0.47,
      stackWall: 'brick:#773a28',
      stackBand: 'brick:#532e26',
      stackLong: 1.22,
      stackHigh: 0.91,
      pots: 4,
      rear: [5.36, 7.64, 'hip'],
      porch: 'gable',
      porchSize: [2.34, 1.37],
      paint: '#3f322a',
      trim: '#f1eee4',
      door: 8.16,
      lower: [
        [0.072, 1.35, 2],
        [0.193, 1.46, 2],
        [0.842, 2.39, 3],
      ],
      upperWindows: [
        [0.072, 1.34, 2],
        [0.193, 1.42, 2],
        [0.316, 0.89, 1],
        [0.47, 1.02, 1],
        [0.598, 1.85, 3, 4.78, 2.61],
        [0.842, 2.27, 3],
      ],
      tall: [1.88, 1.82],
      heads: [2.69, 6.06],
      dormers: [
        { at: 0.307, wide: 1.49, up: 0.74, high: 1.17 },
        { at: 0.481, wide: 1.52, up: 0.74, high: 1.17 },
        { at: 0.674, wide: 1.58, up: 0.74, high: 1.17 },
      ],
      walls: {
        right: {
          bay: {
            shape: 'bow',
            storeys: 2,
            wide: 2.84,
            out: 0.68,
            top: 'flat',
            at: 0.19,
            walls: 'brick:#813e2a',
            lights: 2,
            twin: true,
          },
        },
      },
      garden: 'picket',
      drive: 'full',
      homes: [['w172138992', 'L']],
    },
    // No. 8 steps down to a low eastern wing in the survey.
    {
      type: 'detached',
      ...south,
      edge: 2,
      main: [5.87, 22.33],
      depth: 7.96,
      eaves: 5.99,
      ridge: 9.15,
      roof: 'gable',
      wall: 'brick:#9b634d',
      cover: 'plain:#6c473b',
      side: {
        eaves: 3.34,
        ridge: 5.15,
        roof: 'hip',
        walls: {
          front: {
            lower: [
              [0.265, 1.57, 3],
              [0.731, 1.46, 2],
            ],
          },
        },
      },
      stack: 'both',
      stackIn: 2.19,
      porch: 'gable',
      door: 12.49,
      lower: [
        [0.362, 1.94, 3],
        [0.699, 2.06, 3],
        [0.894, 1.84, 3],
      ],
      upperWindows: [
        [0.362, 1.73, 3],
        [0.561, 1.25, 2],
        [0.699, 1.91, 3],
        [0.894, 1.67, 3],
      ],
      gables: [{ at: 0.417, wide: 4.73, top: 8.95 }],
      paint: '#5c4235',
      homes: [['w172139012', 'L']],
    },
    // No. 10, Bidwells brochure pages 1 and 3. The wider dormer
    // overlooks the gravel apron. Two smaller ones face the garden.
    // https://media.onthemarket.com/properties/1644724/doc_1_1.pdf
    {
      type: 'detached',
      ...south,
      edge: 4,
      depth: 7.23,
      eaves: 5.07,
      ridge: 7.92,
      main: [6.35, 16.72],
      roof: 'gable',
      wall: 'brick:#a25138',
      cover: 'plain:#66453c',
      stack: 'left',
      stackIn: 1.54,
      porch: 'hood',
      door: 8.33,
      lower: [
        [0.71, 1.64, 2],
        [0.895, 1.78, 3],
      ],
      upperWindows: [
        [0.493, 1.22, 2],
        [0.71, 1.52, 2],
        [0.895, 1.62, 3],
      ],
      paint: '#8d3528',
      dormers: [{ at: 0.603, wide: 2.38, lights: 2, roof: 'gable' }],
      dormerWall: 'board:#884131',
      rearDormers: [
        [0.177, 1.62, 2],
        [0.43, 1.62, 2],
      ],
      side: {
        eaves: 2.91,
        ridge: 4.46,
        roof: 'hip',
        walls: {
          front: {
            lower: [
              [0.238, 1.89, 3],
              [0.719, 1.65, 3],
            ],
          },
        },
      },
      rear: [2.82, 3.65, 'lean'],
      leaves: '#416034',
      homes: [['w172139015', 'L']],
    },
    // The return at No. 12 runs a long way back. Preserve the
    // courtyard and the step from the low roof to the main house.
    {
      type: 'detached',
      ...south,
      edge: 10,
      depth: 5.12,
      main: [0, 14.53],
      eaves: 5.14,
      ridge: 7.37,
      roof: 'gable',
      wall: 'brick:#996049',
      cover: 'plain:#745042',
      front: [3.22, 5.45, 'gable'],
      side: [3.22, 5.45, 'gable'],
      rear: [
        [1.93, [4.96, 6.64, 'cross']],
        [2.77, [3.22, 5.21, 'hip']],
        [21.1, [3.11, 4.73, 'gable']],
      ],
      porch: 'hood',
      door: 6.38,
      lower: [
        [0.207, 2.13, 3],
        [0.659, 1.86, 3],
        [0.873, 1.71, 3],
      ],
      upperWindows: [
        [0.207, 1.98, 3],
        [0.44, 1.11, 2],
        [0.659, 1.61, 3],
        [0.873, 1.49, 2],
      ],
      paint: '#464b3b',
      garden: 'beds',
      homes: [['w172138994', 'L']],
    },
  ],
} satisfies StreetStudy
