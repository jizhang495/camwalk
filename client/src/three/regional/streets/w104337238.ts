import type { StreetStudy } from '../streetStudies'

// Gwydir Cottages is the little side court west of the bollards, not a
// continuation of the street frontage. Keep a common ridge over the three
// narrower plans. EA 1 m survey and mapped rear steps. The relative door
// positions, muted finishes and the approach beyond the mapped end are estimates.
// https://www.theedkins.co.uk/jo/gwydir/tour.htm (consulted December 2026)
export default {
  homes: [
    {
      type: 'plainRow',
      edge: 3,
      eaves: 5.15,
      ridge: 6.95,
      wall: 'gault:#af9d77',
      lintel: 'gault:#95805f',
      panes: [2, 2],
      garden: 'none',
      outrigger: false,
      flatBacks: true,
      homes: [
        [
          'w134415812',
          'C',
          {
            edge: 7,
            depth: 8.65,
            paint: '#3a5653',
            lower: [
              [0.18, 0.96, 1],
              [0.82, 0.96, 1],
            ],
            upperWindows: [
              [0.18, 1.05, 1],
              [0.82, 1.05, 1],
            ],
          },
        ],
        ['w225231055', 'R', { depth: 8.65, paint: '#814638' }],
        ['w134415815', 'L', { edge: 5, depth: 8.65, paint: '#344961', coat: 'painted:#ebe4d4' }],
      ],
    },
  ],
} satisfies StreetStudy
