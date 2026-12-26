import type { StreetStudy } from '../streetStudies'

// The two ends of Chesterton Hall Crescent. OSM outlines and EA 1 m
// composite, flight date unknown. Use the other half's roof for 658
// and continue the eaves and square bays of 669 in the adjoining study.
// Period and street context in the North Area Committee papers, Aug 2014
// https://democracy.cambridge.gov.uk/documents/g2644/Public%20reports%20pack%2028th-Aug-2014%2018.00%20North%20Area%20Committee.pdf
// Use local gault and red brick, slate and painted timber as at 19 and
// 25 (references in w3994600). Individual bays, rear heights, garden
// edges and drive positions are extrapolations.
const red = 'brick:#995946'
const buff = 'gault:#bea97e'
const chalk = 'render:#e3dece'
export default {
  homes: [
    {
      type: 'verandaVilla',
      road: 'w3994600',
      eaves: 6.7,
      ridge: 8.8,
      depth: 9.5,
      wall: buff,
      band: red,
      bandAt: [3.25, 4.08, 6.1],
      gardenWall: red,
      piers: 'cap',
      bay: { wide: 3.1, at: 0.69, lights: 2 },
      upperWindows: [
        [0.2, 1.05, 1],
        [0.69, 1.98, 2],
      ],
      homes: [
        ['w190914656', 'R', { edge: 4, garden: 'wall', paint: '#366459', rear: [5.6, 6.8, 'gable'] }],
        [
          'w190914658',
          'L',
          {
            edge: 3,
            garden: 'privet',
            paint: '#65382d',
            rear: [
              [8.4, [5.6, 6.8, 'gable']],
              [4.5, 2.8],
            ],
          },
        ],
      ],
    },
    {
      type: 'stoneBayVilla',
      road: 'w3994600',
      edge: 2,
      eaves: 6.4,
      ridge: 8.9,
      depth: 9.5,
      rear: [5.5, 6.8, 'gable'],
      bay: { shape: 'square', wide: 3, lights: 2, at: 0.69 },
      garden: 'privet',
      homes: [['w190914663', 'R', { paint: '#445162' }]],
    },
    // A double front with a much narrower cross wing almost 16 m long.
    {
      type: 'battlementVilla',
      road: 'w3994600',
      edge: 7,
      eaves: 5.9,
      ridge: 8.5,
      depth: 10.15,
      rear: [
        [8.6, [5, 6.4, 'gable']],
        [7.2, [2.5, 3.4, 'gable']],
      ],
      wall: red,
      lintel: chalk,
      band: buff,
      garden: 'wall',
      stack: 'both',
      pots: 3,
      bay: { wide: 3, at: 0.78, twin: true },
      upperWindows: [
        [0.22, 1.85, 2],
        [0.5, 1.1, 1],
        [0.78, 1.85, 2],
      ],
      homes: [['w166372178', 'C', { paint: '#36574f' }]],
    },
    // At the bend near the cycleway the survey gives one low roof
    // between two substantially taller buildings.
    {
      type: 'gabledDetached',
      road: 'w3994600',
      edge: 3,
      eaves: 7.2,
      ridge: 10,
      depth: 11.3,
      wall: red,
      upper: chalk,
      heads: [2.75, 6.4],
      tall: [1.67, 1.52],
      bay: { at: 0.77, wide: 3.58, out: 0.83, lights: 4 },
      gables: [{ wide: 4.76, out: 0.25, top: 9.73, wall: 'tile:#8d4f3b' }],
      lower: [[0.44, 2.04, 3]],
      upperWindows: [
        [0.18, 1.29, 2],
        [0.44, 2.04, 3],
      ],
      split: 3.28,
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      homes: [['w166372170', 'L', { paint: '#47413e', door: 2.25, sideLight: true }]],
    },
    {
      type: 'bungalow',
      road: 'w3994600',
      edge: 3,
      eaves: 3.65,
      ridge: 5.8,
      depth: 9.7,
      wall: buff,
      cover: 'concrete:#67534a',
      lower: [
        [0.41, 1.87, 3],
        [0.78, 2.13, 3],
      ],
      garden: 'beds',
      drive: 'front',
      paving: 'block',
      // Set the entrance and its drive in from the corner so the walk
      // between the Crescent and Chestnut Grove clears the end wall.
      door: 2,
      homes: [['w166372202', 'R', { paint: '#39555e', loft: ['light'] }]],
    },
    {
      type: 'detached',
      road: 'w3994600',
      edge: 1,
      eaves: 6.5,
      ridge: 8.8,
      depth: 7,
      wall: chalk,
      stackWall: red,
      stack: 'both',
      pots: 3,
      cover: 'plain:#6b4d40',
      bay: { wide: 2.8, twin: true, at: 0.78 },
      upperWindows: [
        [0.22, 1.85, 3],
        [0.5, 1.06, 2],
        [0.78, 1.85, 3],
      ],
      garden: 'hedge',
      drive: 'none',
      screen: false,
      plot: 3.7,
      homes: [['w166372186', 'C', { paint: '#394a3f' }]],
    },
  ],
} satisfies StreetStudy
