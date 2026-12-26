import type { StreetStudy } from '../streetStudies'

// Hope Street on either side of the garage and the yard entrances.
// Compare the garage and narrow street section on pp 15 & 19, 2011
// https://www.greatercambridgeplanning.org/media/wpuf0qxn/mill-road-conservation-area-appraisal.pdf
// and the pavement-edge houses in https://www.onthemarket.com/details/16005282/
// Original edges and EA 2022 heights at 774e0cc2a. Rear pitches, door
// positions and paint estimated. The bays beside both accesses are
// already in the map, including their short angled cheeks.
export default {
  homes: [
    // West side above the yard. Keep the returns out of the access.
    {
      type: 'lintelRow',
      edge: 2,
      outrigger: false,
      depth: 7.73,
      rear: [4.6, 5.85, 'shed'],
      panes: [2, 1],
      homes: [
        [
          'w133148766',
          'L',
          { depth: 9.23, eaves: 5.9, ridge: 8.6, paint: '#30484c', loft: ['lights'], scraper: true },
        ],
        ['w430755368', 'R', { eaves: 5.5, ridge: 8, paint: '#65352f', doorStyle: 'stained' }],
        [
          'w133148764',
          'L',
          {
            edge: 0,
            eaves: 5.2,
            ridge: 7.7,
            heads: [2.34, 4.68],
            panes: [1, 1],
            paint: '#4b6b4b',
            wall: 'gault:#ac9874',
          },
        ],
        [
          'w1426914896',
          'R',
          { edge: 0, eaves: 5.6, ridge: 7.8, paint: '#54382b', rear: 2.91, stack: 'door', loft: ['light'] },
        ],
        [
          'w1426914897',
          'L',
          {
            depth: 9.45,
            eaves: 5.7,
            ridge: 7.7,
            paint: '#30465c',
            coat: 'painted:#ede8de',
            rear: [3.3, 4.52, 'lean'],
          },
        ],
      ],
    },
    // The gault row south of the yard stands directly on the footway.
    {
      type: 'plainRow',
      edge: 2,
      depth: 7.75,
      outrigger: false,
      rear: [4.29, 5.68, 'shed'],
      wall: 'gault:#ad9b76',
      homes: [
        ['w1427203658', 'R', { edge: 0, eaves: 5.4, ridge: 7.6, paint: '#304441', loft: ['light'] }],
        ['w1427203659', 'L', { eaves: 5.2, ridge: 7.6, panes: [2, 1], paint: '#81392f', scraper: true }],
        ['w1427203660', 'R', { eaves: 5.3, ridge: 7.5, paint: '#392e2a', rear: 2.84, coat: 'painted:#dfdccc' }],
        ['w1427203661', 'L', { eaves: 5.1, ridge: 7.7, paint: '#526d61', panes: [2, 1], scraper: true }],
        [
          'w1427203662',
          'R',
          {
            eaves: 5.2,
            ridge: 7.5,
            paint: '#38435d',
            doorStyle: 'long',
            loft: ['light'],
            rear: [2.6, 3.64, 'lean'],
          },
        ],
      ],
    },
    // Short pair between the Mill Road alley and workshop forecourt.
    {
      type: 'plainRow',
      edge: 4,
      outrigger: false,
      depth: 7.85,
      rear: 2.82,
      garden: 'wall',
      homes: [
        ['w133142996', 'R', { eaves: 5.4, ridge: 7.4, paint: '#4b5844', panes: [2, 1] }],
        [
          'w430755344',
          'L',
          {
            eaves: 4.7,
            ridge: 7.3,
            heads: [2.17, 4.26],
            tall: [1.34, 1.16],
            paint: '#4f3138',
            coat: 'painted:#e6e3da',
          },
        ],
      ],
    },
    // Beyond the service lane. Keep the first stepped plan as a single
    // relation. Outriggers follow the individual footprint extensions.
    {
      type: 'redArchRow',
      edge: 4,
      depth: 7.7,
      outrigger: false,
      rear: [4.5, 5.82, 'shed'],
      garden: 'wall',
      paving: 'flags',
      homes: [
        ['w1427203673', 'L', { eaves: 5.7, ridge: 7.8, paint: '#26423c', doorStyle: 'stained', keys: true }],
        [
          'w1427203674',
          'R',
          { edge: 2, eaves: 5.9, ridge: 7.8, paint: '#2a4752', garden: 'rail', loft: ['light'], rear: 3.12 },
        ],
        [
          'w1427203675',
          'L',
          { eaves: 5.7, ridge: 7.9, paint: '#8a4135', coat: 'painted:#ece6d9', garden: 'rail' },
        ],
        [
          'w133146408',
          'R',
          { eaves: 5.6, ridge: 8.1, paint: '#324f49', scraper: true, garden: 'hedge', rear: 2.93 },
        ],
      ],
    },
  ],
  blocks: [
    // The first house across the service drive has a coincident outline
    // in the map. Name its openings on the complete relation so the
    // frontage is not treated as a shared party wall.
    [
      'r19566059',
      'courtFlats',
      {
        front: 6,
        floors: 2,
        eaves: 5.4,
        ridge: 7.7,
        wall: 'gault:#b09e7a',
        bands: [[2.62, 0.15, 'brick:#945941']],
        cover: 'slate:#64676c',
        door: '#55382f',
        glazing: 'bars',
        usual: ['.'],
        walls: { 6: ['wn', 'wd'], 5: ['.w.', '.n.'], 2: ['n', 'd'], 4: ['w', 's'] },
        bars: [{ at: [0, 4.63, 0, 7.4] }, { at: [1.95, 4.67, 7.25, 14.12], eaves: 4.5, ridge: 5.82 }],
        stacks: [[0.56, 3.7, 4]],
        paths: false,
      },
    ],
    // Split each bay into lights on the centre and its two cants. Doors
    // on the wider flats alongside. Stack pairs follow the shared walls.
    [
      'w1427203656',
      'courtFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.7,
        ridge: 9.1,
        wall: 'gault:#b5a280',
        bands: [[2.83, 0.15, 'brick:#935c44']],
        cover: 'slate:#63646a',
        frame: '#eae7db',
        door: '#33434d',
        usual: ['.'],
        walls: { 0: ['w', 'd'], 1: ['n'], 2: ['w'], 3: ['n'], 4: ['n'], 8: ['ww', 'dw'] },
        bars: [{ at: [-0.07, 6.81, -0.74, 8.86] }, { at: [0.24, 5.69, 8.35, 17.9], eaves: 3.35, ridge: 4.9 }],
        stacks: [[0.52, 3.98, 5]],
        paths: false,
      },
    ],
    [
      'w1427203657',
      'courtFlats',
      {
        front: 8,
        floors: 2,
        eaves: 5.9,
        ridge: 9.2,
        wall: 'gault:#baa580',
        bands: [[2.83, 0.15, 'brick:#935c44']],
        cover: 'slate:#63646a',
        door: '#5b3434',
        usual: ['.'],
        walls: { 4: ['n'], 5: ['n'], 6: ['w'], 7: ['n'], 8: ['w', 'd'], 10: ['n'] },
        bars: [{ at: [-3.63, 2.31, -0.72, 8.8] }, { at: [-1.75, 2.31, 8.35, 17.9], eaves: 3.55, ridge: 4.92 }],
        roofLights: 4.15,
        paths: false,
      },
    ],
    [
      'w1427203669',
      'courtFlats',
      {
        front: 4,
        floors: 2,
        eaves: 7.5,
        ridge: 9.4,
        wall: 'gault:#bda983',
        bands: [
          [3.26, 0.18, 'brick:#9b624c'],
          [6.87, 0.21, 'brick:#9b624c'],
        ],
        cover: 'slate:#5c6064',
        door: '#31493d',
        usual: ['.'],
        walls: { 4: ['w', 'd'], 5: ['n'], 6: ['w'], 7: ['n'], 2: ['wn', 'wd'], 3: ['.wn.', '.sn.'] },
        bars: [{ at: [-0.07, 5.14, -0.76, 10] }],
        stacks: [[4.68, 4.6, 6]],
        paths: false,
      },
    ],
    [
      'w133142993',
      'courtFlats',
      {
        front: 6,
        floors: 2,
        eaves: 6.6,
        ridge: 9.9,
        wall: 'gault:#bba883',
        bands: [
          [3.26, 0.18, 'brick:#9b624c'],
          [6.35, 0.21, 'brick:#9b624c'],
        ],
        cover: 'slate:#5c6064',
        door: '#60413a',
        usual: ['.'],
        walls: { 3: ['n'], 4: ['w'], 5: ['n'], 6: ['w', 'd'], 0: ['nw', 'dw'], 7: ['.ww.', '.sw.'] },
        bars: [{ at: [-3.08, 2.59, -0.7, 10.06] }],
        paths: false,
      },
    ],
    // Low workshop, wide shutters to Hope Street and a line of high
    // industrial lights. No business sign inferred from the historic name.
    [
      'w133142992',
      'store',
      {
        front: 4,
        eaves: 2.9,
        ridge: 4.4,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#9f7157',
        cover: 'zinc:#85898b',
        frame: '#394043',
        garageDoor: '#52615d',
        door: '#323d40',
        bands: [[2.7, 0.13, 'brick:#734f3d']],
        walls: { 4: ['GGd'], 5: ['.sss.s'], 0: ['L'], 2: ['G'], 3: ['.s.s.s.s.s.'] },
        widths: { 4: [3.5, 3.5, 1.45] },
      },
    ],
  ],
} satisfies StreetStudy
