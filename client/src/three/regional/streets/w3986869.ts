import type { StreetStudy } from '../streetStudies'

// Willow Walk. Cars stand in a row beside the pavement of the terrace, as in the photographs of
// April 2000 (https://cambridge2000.com/cambridge2000/html/0004/P4060523.html) and of 2026
// (https://capturingcambridge.org/the-kite/willow-walk/willow-walk/). Their places are estimates.
// The street narrows to the east, so none stands there: it would close the pavement.
export default {
  parking: [
    [0, 27.5, -1.85, 3],
    [0, 33.2, -1.85, 1],
    [0, 57.4, -1.85, 5],
    [0, 69, -1.8, 2],
  ],
  blocks: [
    // The terrace between this street and New Square has a model of its own. Its row only keeps the
    // garden gates on New Square open for routes, each up to the foot of the steps.
    [
      'w172305442',
      'store',
      {
        front: 12,
        eaves: 6.2,
        ridge: 8.6,
        paths: [7.7, 13.9, 20, 26.2, 32.3, 37.8, 48.4, 53.9, 60, 66.2, 72.3, 78.5].map((u) => [
          [u, -4.4],
          [u, -1.5],
        ]),
      },
    ],
  ],
} satisfies StreetStudy
