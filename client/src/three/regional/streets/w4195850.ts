import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// South of Storey's Way. The square graduate houses opened in 2003.
// https://www.chu.cam.ac.uk/timeline/bondi-broers-and-hawthorne-houses-opened/
// The city's conservation area appraisal describes the hanging orange tiles:
// https://www.cambridge.gov.uk/media/5789/storeys-way-conservation-area-appraisal.pdf#page=18
// Storey heights follow the EA 2022 composite, with the low return of Bondi
// and the number of bays, transoms and dark trims estimated. The mapped
// court, steps and apron already reach these walls. No new garden paths.
const graduate: BlockOptions = {
  floors: 3,
  eaves: 8.8,
  wall: 'tile:#b3633c',
  base: 'brick:#935c42',
  panel: 'board:#95674b',
  frame: '#493e35',
  trim: '#5e574c',
  door: '#76533e',
  canopy: 'none',
  parapet: 0.18,
  sizes: { P: [1.27, 1.79, 2] },
  bands: [
    [2.87, 0.095, 'board:#5d4939'],
    [5.78, 0.095, 'board:#5d4939'],
  ],
  paths: false,
}

export default {
  blocks: [
    // Main range faces into the court. Short west wing meets the steps.
    [
      'w148247784',
      'studentRooms',
      {
        ...graduate,
        front: 4,
        walls: {
          0: ['PPw', 'wPw'],
          1: ['Pww', 'PwP'],
          3: ['ng', 'wg'],
          4: ['wPP', 'wDw'],
          5: ['PPwPP', 'PwWwP'],
        },
        widths: { 4: [1.05, 1.05, 0.9] },
      },
    ],
    [
      'w148247791',
      'studentRooms',
      {
        ...graduate,
        front: 3,
        walls: {
          0: ['PPw', 'Pnw'],
          1: ['wPP', 'wPP'],
          2: ['nPP', 'gww'],
          3: ['PwP', 'PDw'],
        },
      },
    ],
    [
      'w148247830',
      'studentRooms',
      {
        ...graduate,
        eaves: 8.6,
        ridge: 9.4,
        roof: 'mono',
        front: 2,
        wall: 'tile:#bd7249',
        walls: { 0: ['wPP', 'wPw'], 1: ['nPg', 'wPg'], 2: ['PPw', 'DPw'], 3: ['PwP', 'wPW'] },
      },
    ],
    // Low outbuilding on the south side of w148248036. No roof return
    // in the survey. The screen and doors towards the court are estimates.
    [
      'w148247779',
      'store',
      { front: 1, eaves: 2.55, wall: 'plank:#886447', door: '#534738', walls: { 1: ['LL.L'] } },
    ],
    // Whittingehame Lodge, 44 Storey's Way. December 2025 heritage survey
    // gives the pale finish, dark roof and earlier central approach.
    // https://docs.planning.org.uk/20251223/179/T7D9S1DXHQ200/zc9acmmp5izmk11b.pdf#page=13
    // 5.5/8.9 m from EA. Chimney positions and the roofs over the
    // irregular west end are estimates. The long wall looks into the lawn.
    [
      'w148247895',
      'councilFlats',
      {
        front: 7,
        floors: 2,
        eaves: 5.5,
        ridge: 8.9,
        wall: 'render:#e6dfcf',
        cover: 'plain:#685145',
        stackWall: 'brick:#995940',
        frame: '#e9e5dc',
        gutter: '#373937',
        glazing: 'bars',
        canopy: 'hood',
        door: '#43584e',
        paths: false,
        bars: [
          { at: [-0.2, 30.7, -0.15, 7.35], roof: 'hip' },
          { at: [1.9, 17.6, 3.1, 11.9], roof: 'hip', ridge: 8.5 },
          { at: [25.3, 30.5, 0.28, 8.2], roof: 'gable', ridge: 7.65 },
        ],
        stacks: [
          [4.9, 3.45, 3],
          [14.5, 4.1, 4],
          [25.95, 3.4, 2],
        ],
        sizes: { W: [2.18, 1.54, 3], w: [1.3, 1.47, 2] },
        walls: {
          1: ['wwW', 'wwW'],
          2: ['sw', 'sw'],
          3: ['WWwWW', 'WwwWW'],
          4: ['w'],
          5: ['.'],
          6: ['wW', 'wW'],
          7: ['wWwWw', 'wWDWw'],
          9: ['wWw', 'www'],
          11: ['ww', 'ww'],
          12: ['wsw', 'www'],
          13: ['w'],
        },
      },
    ],
  ],
} satisfies StreetStudy
