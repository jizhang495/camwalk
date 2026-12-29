import type { StreetStudy } from '../streetStudies'

// Shelly Row. The appraisal of 2012 (pp.17–18) describes the 1849
// terraces, their six-over-six sashes and the raised pavement with
// railings. Across Castle Street the much
// longer elevations of the new flats have little street-facing detail.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=19
// Mapped OSM front walls and EA 1 m roof ranges at 774e0cc2a.
// Individual doors, bricks, steps, subdivisions and position of the
// date stone are estimated. Align the lower eaves of the short group.
const gault = 'gault:#c2b28e'
const lintel = 'gault:#af9a71'
const slate = 'slate:#64666a'
// John Sutton, Down Shelly Row, 23 March 2024. The raised walk and
// cottages w130065922, w130065923 and w130065914 share the profile in
// places/plans/shellyTerrace.ts. https://www.geograph.org.uk/photo/7732699
const blue = '#304758'
const green = '#344a41'
export default {
  walks: [
    [1, 1, 'asphalt:#ab9d91'],
    [2, 1, 'asphalt:#ab9d91'],
  ],
  homes: [
    {
      type: 'lintelRow',
      edge: 3,
      depth: 10.43,
      roof: 'hip',
      wall: gault,
      lintel,
      cover: slate,
      eaves: 5.7,
      ridge: 9.4,
      arch: 'gauged',
      panes: [3, 2],
      outrigger: false,
      heads: [2.43, 5.04],
      homes: [['w130065912', 'RL', { paint: blue, each: { 1: { paint: '#603832' } } }]],
    },
  ],
  blocks: [
    // Five more on the taper. Keep the north-west gable on the
    // diagonal boundary and the stepped front in the map.
    [
      'w130065909',
      'councilFlats',
      {
        front: 0,
        roof: 'hip',
        floors: 2,
        eaves: 6.1,
        ridge: 9.4,
        cover: slate,
        bars: [{ at: [-13.64, 16.08, -0.4, 10.64] }],
        wall: gault,
        glazing: 'bars',
        frame: '#eeeadf',
        gutter: '#353436',
        canopy: 'none',
        door: green,
        lintel,
        sill: '#ded9ca',
        head: 2.52,
        pitch: 2.65,
        usual: ['wn'],
        walls: { 4: ['wwwww', 'wdwdw'], 0: ['wwwwww', 'dwwddw'], 3: ['.nw.'], 1: ['wn.'] },
        stacks: [
          [-6.86, 4.93, 4],
          [0.33, 5.02, 4],
          [10.56, 5.02, 4],
        ],
        paths: false,
      },
    ],
    // Shelly Gardens. A shallow corner block joining the two long
    // eaves on Castle Street to the shorter return on Shelly Row.
    [
      'w127812954',
      'councilFlats',
      {
        front: 31,
        roof: 'hip',
        floors: 2,
        ground: 3.37,
        eaves: 6.7,
        ridge: 9.4,
        bars: [
          { edge: 28, deep: 12.64, more: [1.7, 2.2] },
          { edge: 27, deep: 13.98, more: [0.3, 2.7], ridge: 9.4 },
          { edge: 30, deep: 12.46, more: [4.7, 0.35], ridge: 9.36 },
          { edge: 29, deep: 12.3, more: [0.78, 3.54], ridge: 9.32 },
          { edge: 31, deep: 9.38, more: [0.3, 0.23], ridge: 8.99 },
        ],
        wall: 'gault:#b69b76',
        cover: 'plain:#675953',
        pitch: 3.46,
        glazing: 'top',
        door: '#2f4348',
        frame: '#e4dfd3',
        gutter: '#393937',
        canopy: 'hood',
        lintel: 'brick:#996952',
        sill: '#d2cabb',
        bands: [[3.29, 0.16, 'brick:#915f4b']],
        usual: ['wW'],
        walls: {
          31: ['WwW', 'WDW'],
          30: ['JWwwWJ', 'wWwwWw'],
          29: ['WgWgW', 'WgDgW'],
          27: ['.w..w..w..w.', '.s..s..s..s.'],
          28: ['.w..w..w..w..', '.s..s..s..s..'],
          19: ['wJw', 'wDw'],
          12: ['Wg', 'WD'],
          6: ['WJw', 'WDw'],
          0: ['WwwWw', 'WwDww'],
        },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
