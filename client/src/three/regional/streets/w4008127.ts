import type { StreetStudy } from '../streetStudies'

// Flat-roofed lock-ups on the blind arm of Camside. Doors face the
// shared turning space. The two shorter runs are offset on plan.
// EA TL4555 returns 2.3 to 2.5 m. Door colours and divisions are estimates.
export default {
  homes: [
    {
      type: 'garage',
      eaves: 2.38,
      ridge: 2.38,
      overhang: 0.058,
      wall: 'gault:#a7926f',
      cover: 'felt:#62605b',
      paint: '#797c7b',
      gutter: '#464544',
      trim: '#b0aca1',
      garden: 'paved',
      drive: 'none',
      homes: [
        [
          'w1038236629',
          'CCCCC',
          { edge: 0, each: { 0: { paint: '#968a75' }, 2: { paint: '#495a5c' }, 3: { paint: '#697071' } } },
        ],
        [
          'w1038236628',
          'CCCCCCC',
          {
            edge: 3,
            each: {
              1: { paint: '#a39c90' },
              2: { paint: '#77766e' },
              4: { paint: '#576268' },
              6: { paint: '#989b90' },
            },
          },
        ],
        // At the head of the lane the mapped wall projects into
        // the turn. Keep the short runs back from the road end.
        ['w1038236627', 'CC', { edge: 1, setBack: 0.78, paint: '#646e73' }],
        ['w1038236626', 'CC', { edge: 2, setBack: 1.07, stretch: [0.67, -1.15], paint: '#8a877c' }],
      ],
    },
  ],
} satisfies StreetStudy
