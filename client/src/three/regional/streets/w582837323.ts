import type { StreetStudy } from '../streetStudies'

// Upper Charles Street. Pocock & Shaw's 2022 elevation and room lengths
// for the end house at 2 give dark slates, red brick trim, sash windows,
// a through room about 6.65 m deep and a narrower kitchen to the rear.
// https://media.onthemarket.com/properties/11515043/1388715116/document-0.pdf
// See also the Romsey survey in homeTerraceTypes (Geograph 7836135).
// OSM at 774e0cc2a and EA lidar composite (2022) for the separate ridges.
// Door sequence, rear rooms, repointing and plot divisions estimated.
// The west front sits well back, the east terrace meets the flags.
export default {
  homes: [
    {
      type: 'bandedRow',
      edge: 0,
      eaves: 6,
      ridge: 7.7,
      depth: 6.92,
      wall: 'gault:#bfac87',
      arch: 'gauged',
      lintel: 'brick:#985d48',
      bandAt: [2.96],
      garden: 'wall',
      divider: 'wall',
      gardenWall: 'gault:#b49e75',
      outrigger: { two: 2.15, one: 1.86 },
      cover: 'slate:#56595b',
      homes: [
        [
          'w133170636',
          'RLRLRLRL',
          {
            each: {
              0: { paint: '#273f42', panes: [2, 1], garden: 'beds', outrigger: false },
              1: { paint: '#68372f', wall: 'gault:#aa9873', outrigger: { one: 2.75 } },
              2: { paint: '#c3bcad', coat: 'painted:#ede4d2' },
              3: { paint: '#3e5948', arch: 'flat', lintel: 'render:#e4decc' },
              4: { paint: '#354766', garden: 'hedge', wall: 'gault:#a99875' },
              5: { paint: '#873f36', doorStyle: 'fan', panes: [2, 1] },
              6: { paint: '#eeece2', garden: 'paved', wall: 'gault:#ccba93' },
              7: {
                paint: '#262f35',
                garden: 'paved',
                doorStyle: 'fan',
                lower: [[0.68, 1.36, 1]],
                outrigger: { one: 3.86, wide: 2.08 },
              },
            },
          },
        ],
      ],
    },
    {
      type: 'redArchRow',
      edge: 2,
      eaves: 6,
      ridge: 7.6,
      depth: 7.45,
      wall: 'gault:#b8a780',
      stackWall: 'gault:#9e8968',
      dentil: 'brick:#905841',
      cogged: 'eaves',
      cover: 'slate:#616669',
      outrigger: { two: 2.5, one: 2.1 },
      homes: [
        [
          'w133170650',
          'RLRLRLRL',
          {
            each: {
              0: { paint: '#404342', wall: 'gault:#a69474', outrigger: { one: 3.21 } },
              1: { paint: '#38524d', panes: [2, 1], scraper: true },
              2: { paint: '#663b31', wall: 'gault:#c2b18c', doorStyle: 'fan' },
              3: { paint: '#273846', coat: 'painted:#d9d6c7' },
              4: { paint: '#754238', keys: true },
              5: { paint: '#e4dfd0', frame: '#e8e6d8', outrigger: { one: 3.56, lowRoof: 'flat' } },
              6: { paint: '#475b50', wall: 'gault:#a18f6f', scraper: true },
              7: { paint: '#434352', panes: [2, 1], walls: { right: { upper: [[0.69, 0.82, 1]] } } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
