import type { StreetStudy } from '../streetStudies'

// From the private lane east to the former pub site, Humberstone Road.
// De Freville appraisal 2020 §5.73 identifies student housing and a
// short terrace. The latter gives very consistent ~9.4 m EA ridges.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// OSM Dec 2026 says just one level on the corner. Two residential
// floors with roof rooms are an inference, as are rear uses and details.
const course = 'brick:#925242'
export default {
  homes: [
    {
      type: 'infill',
      road: 'w3994649',
      edge: 3,
      depth: 12.32,
      eaves: 6,
      ridge: 9.38,
      wall: 'gault:#c7ae81',
      band: course,
      bandAt: [2.87],
      lintel: course,
      cover: 'slate:#595d66',
      crest: '#a5634a',
      gutter: '#373738',
      porch: 'hood',
      doorStyle: 'panel',
      glazing: 'sash',
      heads: [2.5, 5.36],
      tall: [1.68, 1.55],
      lower: [[0.67, 1.52, 2]],
      upperWindows: [
        [0.21, 0.83, 1],
        [0.68, 1.46, 2],
      ],
      dormers: [[0.64, 1.12, 2]],
      dormerRoof: 'gable',
      dormerWall: 'render:#ebdfce',
      garden: 'wall',
      gardenWall: 'gault:#bc9f75',
      drive: 'none',
      paving: 'flags',
      homes: [
        ['w671819118', 'L', { paint: '#3e4a51' }],
        ['w671819119', 'R', { paint: '#652c2f', wall: 'brick:#ab6853', band: 'gault:#cdb081' }],
        ['w671819120', 'L', { paint: '#314d49', garden: 'beds' }],
      ],
    },
  ],
  blocks: [
    // A separate entrance on the side nearest the houses.
    [
      'w204313206',
      'courtFlats',
      {
        front: 3,
        eaves: 6.25,
        ridge: 9.67,
        floors: 2,
        roof: 'hip',
        wall: 'gault:#c6b38e',
        cover: 'slate:#5d6169',
        frame: '#e5e1da',
        bands: [[3.01, 0.17, course]],
        lintel: course,
        dormers: [5.3, 1.16, 1.34],
        dormerWall: 'zinc:#6d7174',
        paths: false,
        walls: { 0: ['wnwwwnww'], 1: ['wssw'], 2: ['wnwwgww', 'wnwwDww'], 3: ['wwnww'] },
      },
    ],
    [
      'w671819117',
      'store',
      {
        front: 3,
        roof: 'gable',
        eaves: 3.2,
        ridge: 4.1,
        cover: 'concrete:#6a6055',
        wall: 'brick:#a9795e',
        garageDoor: '#b9b7ab',
        walls: { 3: ['GGGGGGGG'] },
        sizes: { G: [2.45, 2.29, 0] },
      },
    ],
    // L-plan behind the nursery access. No public path through the yard.
    [
      'w179632962',
      'gardenCourt',
      {
        front: 5,
        eaves: 5.2,
        ridge: 7,
        floors: 2,
        roof: 'hip',
        wall: 'brick:#a97054',
        trim: '#e3dbca',
        cover: 'plain:#665047',
        paths: false,
        bars: [
          { edge: 5, deep: 11.74, more: [0.07, 0.07] },
          { edge: 1, deep: 4.51, more: [0.29, 0.12] },
        ],
        walls: { 0: ['wn'], 1: ['nWw'], 2: ['w'], 3: ['WwnwswW'], 4: ['nWw'], 5: ['wnWw', 'wDWw'] },
      },
    ],
  ],
} satisfies StreetStudy
