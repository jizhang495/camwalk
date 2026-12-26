import type { StreetStudy } from '../streetStudies'

// South end of Hedgerley Close. The access roads fork at the hammerhead.
// The houses on the western branch face back across it, not Trinity Place.
// Cambridge City Council, Madingley Road study, March 2009, pp. 16–17.
// https://www.cambridge.gov.uk/media/2946/suburbs-and-approaches-madingley-road.pdf
// The low eaves, horizontal lights and hedges are common to the close.
// OSM 16 Dec 2026 supplies the footprints and the gambrel at w169850235.
// EA flight 11 Dec 2019 gives the eaves and ridges. Window groupings, brick
// colours, door handing and paths on the private drives are estimates.
const close = {
  type: 'detached',
  roof: 'gable',
  bay: false,
  overhang: 0.42,
  wall: 'brick:#91604b',
  cover: 'plain:#695144',
  crest: '#714e3d',
  trim: '#e7e4d6',
  frame: '#ebe8df',
  glazing: 'plain',
  doorStyle: 'plank',
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
  screen: false,
  stack: 'far',
  pots: 2,
  porch: 'hood',
} as const

// The three homes on the next cul-de-sac face The Lawns to the south.
// Yellow brick with red trim in Bidwells' assessment, 26 Sept 2013, §§4.56–57.
// https://files.cambridge.gov.uk/public/ldf/draft_submission/reps/27257d%20Email.pdf#page=22
const lawns = {
  ...close,
  road: 'w1262957105',
  wall: 'gault:#c6ad85',
  cover: 'concrete:#68524a',
  lintel: 'brick:#97543f',
  band: 'brick:#97543f',
  bandHigh: 0.09,
  frame: '#f1eee5',
  paving: 'block',
  drive: 'front',
  garden: 'open',
  porch: 'gable',
  stack: 'none',
  overhang: 0.25,
} as const

export default {
  homes: [
    {
      ...close,
      edge: 2,
      road: 'w3997924',
      ridges: 'across',
      eaves: 5.6,
      ridge: 7.9,
      knee: [1.36, 0.92],
      door: 1.36,
      paint: '#4f615a',
      porch: 'recess',
      lower: [[0.67, 2.4, 4]],
      upperWindows: [
        [0.22, 1.42, 2],
        [0.7, 2.3, 4],
      ],
      homes: [['w169850235', 'R']],
    },
    {
      ...close,
      edge: 4,
      ridges: 'across',
      eaves: 5.7,
      ridge: 7.8,
      depth: 8.8,
      rear: [5.5, 7.5, 'gable'],
      door: 3.35,
      stack: 'both',
      lower: [[0.64, 3.15, 5]],
      upperWindows: [
        [0.21, 1.8, 3],
        [0.66, 2.9, 5],
      ],
      homes: [['w169850229', 'R']],
    },
    {
      ...close,
      edge: 4,
      ridges: 'across',
      eaves: 4.6,
      ridge: 7.2,
      depth: 7.5,
      rear: [3.05, 4.55, 'gable'],
      wall: 'brick:#a37955',
      door: 2.46,
      porch: 'none',
      heads: [2.12, 4.12],
      tall: [1.32, 0.92],
      lower: [[0.66, 2.75, 4]],
      upperWindows: [
        [0.24, 1.3, 2],
        [0.65, 2.48, 4],
      ],
      homes: [['w169850249', 'L']],
    },
    {
      ...close,
      road: 'w205453444',
      edge: 3,
      eaves: 6.3,
      ridge: 9,
      side: [5.8, 8.65, 'gable'],
      trim: '#e5d9c2',
      hood: '#758070',
      door: 3.85,
      paint: '#274535',
      lower: [[0.67, 2.85, 4]],
      upperWindows: [
        [0.26, 1.8, 3],
        [0.7, 2.48, 4],
      ],
      homes: [['w169850258', 'R']],
    },
    {
      ...close,
      road: 'w205453407',
      edge: 4,
      ridges: 'across',
      eaves: 5.4,
      ridge: 7.9,
      depth: 13,
      rear: 2.7,
      wall: 'brick:#916651',
      porch: 'none',
      paint: '#704231',
      lower: [[0.65, 2.35, 4]],
      upperWindows: [
        [0.21, 1.55, 2],
        [0.67, 2.2, 3],
      ],
      homes: [['w169850252', 'L']],
    },
    {
      ...close,
      road: 'w205453407',
      edge: 0,
      eaves: 5.4,
      ridge: 6.8,
      ridges: 'across',
      wall: 'brick:#b29972',
      cover: 'concrete:#554e47',
      side: [5.2, 6.65, 'gable'],
      lower: [[0.69, 2.18, 3]],
      upperWindows: [
        [0.23, 1.2, 2],
        [0.68, 2.32, 3],
      ],
      homes: [['w169850230', 'R']],
    },
    {
      ...lawns,
      edge: 2,
      eaves: 5.9,
      ridge: 7.9,
      side: [5.9, 7.9, 'gable'],
      lower: [[0.68, 1.86, 3]],
      upperWindows: [
        [0.27, 1.1, 2],
        [0.7, 1.62, 3],
      ],
      homes: [['w169850268', 'L', { paint: '#453b33' }]],
    },
    {
      ...lawns,
      edge: 2,
      eaves: 5.8,
      ridge: 8,
      side: [5.8, 8, 'gable'],
      lower: [[0.7, 1.94, 3]],
      upperWindows: [
        [0.21, 1.19, 2],
        [0.7, 1.84, 3],
      ],
      homes: [['w169850232', 'L', { paint: '#3e4b56' }]],
    },
    {
      ...lawns,
      edge: 1,
      eaves: 5.8,
      ridge: 7.9,
      side: [5.8, 7.9, 'gable'],
      lower: [[0.65, 1.74, 3]],
      upperWindows: [
        [0.25, 1.33, 2],
        [0.68, 1.75, 3],
      ],
      homes: [['w169850239', 'L', { paint: '#5a392f' }]],
    },
  ],
} satisfies StreetStudy
