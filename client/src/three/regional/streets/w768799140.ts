import type { HomeChange, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Elizabeth Way at Milton Road. The GCP aerial (9 July 2024) shows two
// hipped projections, each shared by two houses. The windows below them
// stand forward again. EA 1 m TL4560 (2022) places the chimneys on those
// party walls, with a further roof behind the north end. Keep the gardens
// short of the cycle tracks w1327291380 and w1327239733.
// https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
// https://www.greatercambridge.org.uk/news/milton-road-october-monthly-update
const front: Wing = {
  eaves: 5.37,
  ridge: 7.49,
  roof: 'hip',
  walls: {
    front: { lower: [], upper: [[0.5, 1.43, 2]] },
    left: { lower: [], upper: [] },
    right: { lower: [], upper: [] },
  },
}
const window: Wing = {
  eaves: 2.4,
  ridge: 2.67,
  roof: 'lean',
  walls: { front: { lower: [[0.5, 2.25, 3]] } },
}
function pair(edge: number, side: -1 | 1): HomeChange['add'] {
  const at = edge + side * 3.59
  const l = Math.min(edge, at),
    r = Math.max(edge, at)
  return [
    { at: [l, r, -1.26, 0], under: [edge - 3.59, edge + 3.59], wing: front },
    { at: [l + 0.47, r - 0.47, -1.84, -1.26], wing: window },
  ]
}
export default {
  homes: [
    {
      type: 'councilPlain',
      edge: 2,
      depth: 6.74,
      eaves: 5.49,
      ridge: 7.94,
      roof: 'hip',
      cover: 'plain:#75574c',
      crest: '#885e4b',
      wall: 'render:#ede5c9',
      stackWall: 'brick:#926650',
      pots: 3,
      stack: 'far',
      stackLong: 1.15,
      stackHigh: 0.81,
      door: 1.24,
      porch: 'gable',
      lower: [],
      upperWindows: [[0.21, 0.84, 1]],
      glazing: 'top',
      heads: [2.32, 5.07],
      tall: [1.34, 1.23],
      garden: 'hedge',
      paving: 'flags',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w430319367',
          'L',
          {
            edge: 4,
            add: pair(7.13, -1),
            rear: [5.32, 7.52, 'hip'],
            paint: '#283d48',
            plot: 5.64,
            flank: 'hedge',
          },
        ],
        [
          'w430319366',
          'R',
          { add: pair(0, 1), paint: '#7f5039', plot: 5.16, garden: 'picket', divider: 'hedge' },
        ],
        [
          'w430319363',
          'L',
          {
            add: pair(7.23, -1),
            paint: '#e6e5dc',
            plot: 4.41,
            garden: 'wall',
            gardenWall: 'brick:#8a5141',
            wall: 'render:#efeee5',
            porch: 'hood',
          },
        ],
        [
          'w26986894',
          'R',
          {
            add: pair(0, 1),
            paint: '#435053',
            plot: 4.14,
            garden: 'open',
            wall: 'render:#f2efe5',
            porch: 'hood',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
