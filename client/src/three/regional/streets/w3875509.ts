import type { StreetStudy } from '../streetStudies'

// Beche Court. The council's 2012 Riverside appraisal (p 21, Beche Road)
// describes the brick paved opening. Keep the court open with no railings
// or gate. Survey heights cluster near 7/8.5 m for the middle of this row.
// Brick shades, glazing and door positions are estimates.
export default {
  homes: [
    {
      type: 'buffHouse',
      road: 'w1413000893',
      edge: 2,
      eaves: 7,
      ridge: 8.5,
      roof: 'gable',
      ridges: 'along',
      stack: 'none',
      porch: 'hood',
      heads: [2.6, 5.8],
      tall: [1.6, 1.5],
      wall: 'gault:#c0aa84',
      cover: 'concrete:#65554b',
      bandAt: [3.1, 6.35],
      frame: '#efece2',
      paving: 'block',
      garden: 'open',
      drive: 'full',
      screen: false,
      homes: [
        ['w73484079', 'R', { garden: 'none', drive: 'none', paint: '#554439' }],
        // The mapped turning head ends obliquely. Carry the short walk
        // across the open apron beyond its last perpendicular.
        ['w73484070', 'L', { paint: '#464c52', doorStyle: 'half', plot: 5.8, drive: 'none' }],
        ['w73484045', 'R', { paint: '#5a3932' }],
        ['w73484035', 'L', { paint: '#334b50' }],
        ['w73484090', 'R', { paint: '#614538', doorStyle: 'half' }],
        ['w73484083', 'L', { paint: '#33404c', frame: '#664334' }],
      ],
    },
  ],
} satisfies StreetStudy
