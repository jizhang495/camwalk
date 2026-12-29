import type { StreetStudy } from '../streetStudies'

// Western end of the Summerfield path to Clare Road. The service range
// faces the path. House doors turn west onto the last stretch of Clare Road.
// OSM footprints and EA 2022 heights. The range is treated as a single
// high service floor with tall vehicle doors. Estimated bay spacing, paired doors,
// front gardens and garage positions. Keep the north-south path clear.
export default {
  homes: [
    {
      type: 'postWarSemi',
      road: 'w3997876',
      // Paths end at the near edge of the gravel in places/clareRoad.ts.
      // The usual residential width puts it behind these houses and
      // would send the paths across Clare Road to the parallel footpath.
      footway: 2.7,
      garden: 'open',
      paving: 'concrete',
      drive: 'none',
      bins: false,
      screen: false,
      homes: [
        [
          'w161909711',
          'L',
          {
            edge: 2,
            eaves: 6.1,
            ridge: 7.3,
            roof: 'hip',
            wall: 'gault:#bea77e',
            paint: '#323b4b',
            cover: 'concrete:#726254',
            porch: 'hood',
          },
        ],
        [
          'w161909714',
          'R',
          {
            edge: 4,
            eaves: 6,
            ridge: 8.6,
            wall: 'brick:#ac684d',
            paint: '#355047',
            cover: 'plain:#8b5340',
            side: [5.34, 7.94, 'cross'],
          },
        ],
        [
          'w161909715',
          'RL',
          {
            // No. 5 occupies the south end, beside the lamp. Ballard, 14 Apr 2008,
            // https://www.geograph.org.uk/photo/783106 and Sutton, 20 Oct 2016,
            // https://www.geograph.org.uk/photo/5161966 show the two different bays.
            // Smb1001, 12 Mar 2022, Commons File:Street lamp alongside 5 Clare Road, Cambridge.jpg
            // shows the porch and red dressings. Party line, openings and tints estimated.
            edge: 2,
            footway: 3.12, // The lane widens into the court beside the lamp.
            eaves: 6.3,
            ridge: 8.5,
            wall: 'gault:#b3a78b:#a09a89:0.72',
            sides: 'gault:#ccb997:#baa883:0.7',
            band: 'brick:#914b39',
            bandOn: 'front',
            bandAt: [2.1, 5.12],
            dentil: 'brick:#924e39',
            cover: 'slate:#62666b',
            overhang: 0.15,
            crest: '#995442',
            crested: true,
            finial: '#96513b',
            stackWall: 'gault:#bcae8c',
            stackHead: 'corbel',
            stackBand: 'brick:#94543c',
            stackIn: 0.25,
            stackHigh: 1.28,
            pots: 5,
            pipes: 'corner',
            tall: [1.64, 1.94],
            heads: [2.38, 5.53],
            sill: '#ebe9e0',
            doorStyle: 'panel',
            sideLight: false,
            lower: [],
            flatBacks: true,
            each: {
              0: {
                paint: '#5b443a',
                glazing: 'sash',
                porch: 'none',
                lintel: 'render:#d1c4a2',
                potColour: '#cfb17a',
                bay: {
                  shape: 'canted',
                  storeys: 2,
                  wide: 3.05,
                  out: 0.73,
                  at: 0.69,
                  top: 'flat',
                  lights: 1,
                  pier: 0.205,
                  paint: '#dcd2ba',
                  base: 'gault:#baac8d',
                  apron: 'render:#c7bc9d',
                },
                upperWindows: [[0.21, 1.05, 1]],
                dormers: [{ at: 0.68, wide: 1.62, high: 1.06, up: 0.31, lights: 2 }],
              },
              1: {
                paint: '#415768',
                door: 1.25,
                porch: 'lean',
                porchShared: true, // Carry the slate to the fretwork post at the party line.
                fret: '#f3ede2',
                glazing: 'top',
                panes: [2, 2],
                lintel: 'brick:#934c37',
                camber: true,
                potColour: '#b15e42',
                bay: {
                  shape: 'square',
                  storeys: 1,
                  wide: 3.1,
                  out: 0.77,
                  at: 0.465,
                  top: 'flat',
                  lights: 3,
                  paint: '#f0efea',
                  base: 'gault:#b2a587',
                },
                upperWindows: [
                  [0.21, 0.86, 1],
                  [0.55, 1.87, 2],
                ],
                dormers: [{ at: 0.57, wide: 1.68, high: 1.04, up: 0.31, lights: 2 }],
                walls: { right: { lower: [], upper: [] } },
              },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w206376767',
      'store',
      {
        front: 3,
        eaves: 4.7,
        ridge: 6.3,
        roof: 'gable',
        cover: 'slate:#727775',
        wall: 'brick:#aa8664',
        door: '#355047',
        garageDoor: '#646558',
        sizes: { G: [2.89, 3.26, 0], L: [1.73, 2.56, 0] },
        walls: { 2: ['wWL'], 3: ['sGGGdsLs'], 5: ['swssww'] },
        usual: ['s'],
        frame: '#eeeadd',
        roofLights: 6.82,
        head: 3.15,
      },
    ],
  ],
} satisfies StreetStudy
