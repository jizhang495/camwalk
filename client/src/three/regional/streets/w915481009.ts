import type { StreetStudy } from '../streetStudies'

// West end of Homerton College, OSM b4224293, EA 2022 composite.
// The 2020 College guide identifies both residential buildings. The
// pale brown masonry and timber panels follow the Morley House photo.
// https://www.homerton.cam.ac.uk/sites/default/files/higher-degree-accommodation-guide-2020.pdf#page=4
// The 2024.1 plan confirms the 1914 Ibberson building on the north
// side of the college grounds. Its extension faces Harrison Drive.
// https://www.homerton.cam.ac.uk/sites/default/files/2025-02/homerton_site_plan_2025.pdf
// Roof proportions, exact colours, window layouts, the smaller service
// buildings and the private side of each court are estimates.
export default {
  blocks: [
    // Footways w148114045 and w148114067 enter the two wings at the
    // inside corners. No paths through the building or out to the road.
    [
      'w148113992',
      'studentRooms',
      {
        front: 10,
        floors: 3,
        eaves: 8.8,
        ridge: 11.5,
        roof: 'hip',
        parapet: 0,
        cover: 'plain:#6d5045',
        wall: 'brick:#aa6852',
        frame: '#d4d0c3',
        panel: 'board:#8b674e',
        bars: [
          { edge: 19, deep: 10.9, more: [7.4, 6.8] },
          { edge: 14, deep: 11.38, more: [0.45, 1.25] },
          { edge: 4, deep: 13.2, more: [0.25, 0.25] },
          { edge: 2, deep: 9.6, more: [2.1, 5.3] },
        ],
        walls: {
          4: ['WwwW'],
          8: ['PPPg', 'wwPD'],
          9: ['wwgwwg'],
          10: ['gPPP', 'DPww'],
          14: ['wwPwwPw'],
          19: ['wwPwwPw'],
        },
        usual: ['wP'],
        paths: false,
      },
    ],
    [
      'w704209736',
      'studentRooms',
      {
        front: 11,
        floors: 4,
        eaves: 11.8,
        ridge: 13.2,
        roof: 'gable',
        parapet: 0,
        wall: 'gault:#bf9f7e',
        panel: 'plank:#ae7947',
        cover: 'zinc:#4d5357',
        frame: '#393b3d',
        sizes: { P: [1.49, 1.91, 2] },
        bars: [
          { edge: 10, deep: 16.9, more: [0.4, 0.45] },
          { edge: 4, deep: 12.3, more: [0.35, 0.4] },
          { edge: 1, deep: 18.4, more: [0.35, 0.28], roof: 'flat', eaves: 11.45 },
        ],
        walls: {
          0: ['PPPPgPPP'],
          4: ['PPPPgPPPPP', 'PXXPgPPXPP'],
          10: ['PPPgPPPPgPPPPPP', 'PPPgPPXPDPPPPPP'],
          11: ['PggPP', 'XDXXP'],
        },
        paths: false,
      },
    ],
    [
      'w148113987',
      'store',
      {
        front: 2,
        eaves: 2.64,
        wall: 'brick:#a8755a',
        walls: { 0: ['.'], 2: ['sLLs'] },
      },
    ],
    [
      'w148113988',
      'store',
      {
        front: 0,
        eaves: 2.4,
        ridge: 3.17,
        roof: 'mono',
        cover: 'zinc:#686962',
        wall: 'plank:#94765c',
        walls: { 0: ['LGGGL'], 2: ['.'] },
      },
    ],
    [
      'w784830795',
      'store',
      {
        front: 0,
        eaves: 3.13,
        ridge: 4.52,
        roof: 'gable',
        wall: 'brick:#a1745d',
        cover: 'slate:#5c5954',
        walls: { 0: ['GL'], 1: ['swLw'], 3: ['sws'] },
      },
    ],
    // Timber L beside the sports ground. Mr Ignavy, 17 April 2022.
    // https://www.geograph.org.uk/photo/7172048
    // The EA roof cross-section falls from 5.8 to about 3 m in four
    // metres. The map keeps the corner several metres east of the
    // survey. Keep the measured outline and take the pitch from EA.
    // The two rooflights and lapped boards are in blocks/w915481010.
    [
      'w915481010',
      'store',
      {
        front: 2,
        eaves: 3.02,
        ridge: 5.8,
        roof: 'gable',
        wall: 'board:#422e23',
        cover: 'plain:#994834',
        crest: '#91412b',
        trim: '#4c3021',
        gutter: '#d5dbda',
        door: '#724329',
        garageDoor: '#63402a',
        frame: '#d9d9ce',
        head: 1.84,
        sizes: { W: [1.48, 1.1, 2], n: [0.74, 0.98, 1] },
        // One light in the east gable and a pair in the south gable.
        // Keep the lower openings and service axes behind the fence.
        walls: { 0: ['sG'], 1: ['WsWWd'], 2: ['..n..', '.L.G.'], 3: ['swwsswws'], 5: ['W', 'w'] },
        widths: { 2: [0.09, 0.32, 0.18, 0.32, 0.09] },
        bars: [
          { edge: 3, deep: 8.34, more: [0.28, 0.28] },
          { edge: 4, deep: 8.5, ridge: 5.8, more: [0.35, 0.25] },
        ],
      },
    ],
  ],
} satisfies StreetStudy
