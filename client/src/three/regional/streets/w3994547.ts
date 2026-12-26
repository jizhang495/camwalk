import type { StreetStudy } from '../streetStudies'

// Castle Court and the lower building behind the old police station.
// The appraisal (2012, p.17) records four-storey office blocks with
// basements in Castle Park. The descending service roads account for
// some of the disparity in roof heights. OSM outline and EA 1 m roof
// survey at 774e0cc2a. Office modules, materials, entrance positions
// and the lower roof form are estimates. No assumed public entrance.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=18

const stone = 'render:#c5bbb0'
const metal = '#484f56'

export default {
  blocks: [
    [
      'w48676252',
      'councilFlats',
      {
        // Open U facing the drive from Castle Street. Carry three separate
        // shallow crowns around the inner court, stopping at each splay.
        front: 7,
        roof: 'hip',
        cover: 'zinc:#747a80',
        eaves: 15.6,
        ridge: 17.8,
        floors: 4,
        bars: [
          { edge: 7, deep: 14.57, crown: 4.3, more: [0.2, 0.1] },
          { edge: 0, deep: 15.6, crown: 4.3, more: [0.2, 0.2], ridge: 17.8 },
          { edge: 1, deep: 17.02, crown: 4.3, more: [0.1, 0.24], ridge: 17.8 },
        ],
        overhang: 0.16,
        wall: 'brick:#a0765c',
        base: 'gault:#b2997e',
        ground: 4.05,
        head: 2.94,
        frame: metal,
        door: '#2c414f',
        gutter: metal,
        bands: [
          [0.67, 0.28, stone],
          [3.98, 0.36, stone],
          [7.79, 0.36, stone],
          [11.59, 0.36, stone],
          [15.37, 0.42, stone],
        ],
        sill: '#bfbab1',
        pitch: 4.33,
        sizes: { W: [3.29, 1.91, 4], w: [1.77, 1.91, 2] },
        walls: {
          7: ['WWWWgWWWWWWgWWWW', 'WWWWDWWWWWWgWWWW'],
          0: ['WWWWWWWggWWWWWWW'],
          1: ['WWWWgWWWWWWgWWWW', 'WWWWgWWWWWWDWWWW'],
          4: ['WWWWggWWWW', 'WWWWDDWWWW'],
        },
        usual: ['WWw'],
        canopy: 'slab',
        slab: metal,
        paths: false,
      },
    ],
    [
      'w48439985',
      'councilFlats',
      {
        front: 1,
        eaves: 3.4,
        ridge: 4.9,
        roof: 'hip',
        cover: 'slate:#62666c',
        floors: 1,
        bars: [
          { at: [-0.1, 14.03, -0.06, 18.51] },
          { at: [12.7, 23.02, -0.06, 5.31], ridge: 4.24 },
          { at: [13.29, 16, 4.41, 7.06], ridge: 3.73 },
          { at: [13.1, 22.46, 14.09, 18.56], ridge: 4.07 },
        ],
        wall: 'gault:#bfae90',
        frame: '#e7e5df',
        gutter: '#384141',
        glazing: 'top',
        bands: [[0.43, 0.2, 'gault:#a69378']],
        sill: '#dad5c7',
        pitch: 3.47,
        usual: ['ws'],
        walls: { 1: ['wWwDwwW'], 9: ['wwwwLs'], 0: ['wswwsw'], 2: ['s'], 8: ['w'] },
        door: '#3f4940',
        canopy: 'hood',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
