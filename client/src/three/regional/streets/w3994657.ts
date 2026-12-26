import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Acrefield Drive. Use the individual Dec 2026 outlines, including the stagger
// through the bend. The 2022 EA composite gives a rise of only about 1.1 m.
// Property views (undated) suggest the shared frontage treatment. Door
// colours and boundaries are estimates. Paths stay open between the rows.
// https://isabelhastie.co.uk/properties/acrefield-drive-1377675
// https://alto-live.s3.amazonaws.com/f9K3ToAXQleAQ29SV9AeSrFLnMI/iCydPbaGOnsu7zFGBgDa8wN9F88/Brochure/%5B0%5D/nyPECRAdg0ax917ccnSvpw.pdf
const step = {
  eaves: 5.8,
  ridge: 6.9,
  wall: 'brick:#ab775c',
  sides: 'brick:#a4715a',
  cover: 'concrete:#645d57',
  trim: '#f2eee1',
  gutter: '#45433e',
  overhang: 0.17,
  panels: 'board:#e2dbcb',
  porch: 'hood',
  doorStyle: 'half',
  paint: '#3d5758',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  heads: [2.31, 5.13],
  walls: {
    rear: {
      lower: [
        [0.2, 1.26, 2],
        [0.8, 1.46, 2],
      ],
      upper: [
        [0.24, 1.32, 2],
        [0.71, 1.9, 3],
      ],
      door: 0.49,
    },
  },
} satisfies HomeChange
const taupe = 'board:#897867'
const warm = 'tile:#835849'
export default {
  homes: [
    {
      type: 'steppedRow',
      ...step,
      edge: 0,
      depth: 9.65,
      eaves: 5.55,
      homes: [
        ['w580266496', 'L', { porch: 'none', paint: '#ece5da' }],
        ['w580266495', 'R', { garden: 'beds' }],
        ['w580266494', 'L', { rear: { eaves: 2.45, ridge: 2.97, roof: 'lean', glazed: true }, panels: taupe }],
        ['w580266493', 'R', { depth: 10.1, panels: taupe, paint: '#693933' }],
        ['w580266492', 'L', { depth: 9.8, paint: '#ece8df', garden: 'beds' }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      edge: 0,
      eaves: 5.98,
      ridge: 7.06,
      depth: 9.3,
      wall: 'brick:#a17c63',
      panels: warm,
      porch: 'canopy',
      homes: [
        ['w580266491', 'R', { depth: 9.8 }],
        ['w580266490', 'L', { depth: 9, paint: '#753a33' }],
        ['w580266489', 'R', { depth: 9, paint: '#f2efe6', garden: 'beds' }],
        ['w580266488', 'L', { panels: taupe, paint: '#3d4b63' }],
        ['w580266487', 'R', { panels: taupe, porch: 'hood' }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      edge: 0,
      depth: 9.1,
      ridge: 6.8,
      panels: 'board:#b3ada0',
      wall: 'gault:#bca784',
      homes: [
        ['w580266497', 'R', { edge: 2, depth: 8.95, paint: '#4a3935' }],
        ['w580266498', 'L', { garden: 'beds' }],
        ['w580266499', 'R', { paint: '#e6e3dc', doorStyle: 'tall' }],
        ['w580266500', 'L', { panels: warm }],
        ['w580266501', 'R', { panels: warm, paint: '#2d4257' }],
      ],
    },
    // Pedestrian-facing triples with gardens on the drive side. Which end
    // of a home has the entrance is inferred, as are the two end returns.
    {
      type: 'steppedRow',
      ...step,
      road: 'w3986901',
      edge: 3,
      depth: 9.2,
      plot: 3.2,
      wall: 'gault:#c4a986',
      panels: 'board:#e1ded0',
      porch: 'canopy',
      homes: [
        ['w580266526', 'L', { paint: '#373f4a' }],
        ['w580266527', 'R', { garden: 'beds' }],
        ['w580266528', 'L', { paint: '#885040', panels: taupe }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      road: 'w3986901',
      edge: 3,
      depth: 9.55,
      plot: 3.5,
      wall: 'brick:#a87659',
      panels: taupe,
      homes: [
        ['w580266523', 'L', { paint: '#e1ddcf' }],
        ['w580266524', 'R', { garden: 'beds', doorStyle: 'tall' }],
        ['w580266525', 'L', { paint: '#67433b' }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      road: 'w3986901',
      edge: 3,
      depth: 9.55,
      plot: 3.1,
      eaves: 6.12,
      ridge: 7.1,
      panels: warm,
      homes: [
        ['w580266520', 'L', { porch: 'canopy' }],
        ['w580266521', 'R', { paint: '#e8e4da' }],
        ['w580266522', 'L', { garden: 'beds', paint: '#3b4c65' }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      road: 'w3986901',
      edge: 3,
      depth: 10.15,
      plot: 3.2,
      wall: 'gault:#c0a984',
      homes: [
        ['w580266517', 'L', { panels: taupe, doorStyle: 'tall' }],
        ['w580266518', 'R', { panels: taupe, paint: '#693c39' }],
        ['w580266519', 'L', { paint: '#ebe7de' }],
      ],
    },
    {
      type: 'steppedRow',
      ...step,
      edge: 2,
      depth: 9.25,
      plot: 2.8,
      wall: 'gault:#b89c79',
      panels: warm,
      homes: [
        ['w580266514', 'R', { paint: '#ebe5cf' }],
        ['w580266515', 'L', { garden: 'beds' }],
        ['w580266516', 'R', { panels: taupe, paint: '#854340' }],
        ['w170216467', 'L', { panels: taupe, porch: 'canopy' }],
      ],
    },
  ],
  // The last L-shaped house turns back to meet the drive.
  blocks: [
    [
      'w580266486',
      'courtFlats',
      {
        front: 5,
        eaves: 5.5,
        ridge: 6.9,
        floors: 2,
        wall: 'gault:#bda47f',
        cover: 'concrete:#645d57',
        bands: [],
        // The end house anchors the shared lawn. Keep the short rear
        // landings separate, one at the middle door of each mapped plot,
        // with no through route to the carriageway. Depths estimated.
        paths: [
          [
            [2.72, -0.03],
            [2.72, -1.57],
          ],
          // w580266517–519
          [
            [-12.02, 5.5],
            [-11.94, 7.43],
          ],
          [
            [-7.18, 5.38],
            [-7.13, 7.21],
          ],
          [
            [-2.36, 5.22],
            [-2.3, 7.14],
          ],
          // w580266520–522
          [
            [-26.99, 0.98],
            [-26.93, 3.14],
          ],
          [
            [-22.08, 0.83],
            [-22.02, 2.84],
          ],
          [
            [-17.22, 0.7],
            [-17.16, 2.6],
          ],
          // w580266523–525
          [
            [-42.82, -4.15],
            [-42.76, -2.3],
          ],
          [
            [-37.88, -4.3],
            [-37.82, -2.45],
          ],
          [
            [-33.02, -4.41],
            [-32.97, -2.52],
          ],
          // w580266526–528
          [
            [-57.66, -8.72],
            [-57.61, -6.84],
          ],
          [
            [-52.79, -8.86],
            [-52.73, -7.02],
          ],
          [
            [-47.86, -9.01],
            [-47.8, -7.1],
          ],
        ],
        usual: ['.'],
        walls: { 0: ['s', '.'], 1: ['W'], 2: ['wn', 'wn'], 5: ['wn', 'wd'] },
      },
    ],
  ],
} satisfies StreetStudy
