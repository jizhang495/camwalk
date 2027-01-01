import type { StreetStudy } from '../streetStudies'

// Maple Close, behind the Elizabeth Way terrace. The 2022 EA 1 m survey
// rises from a low front to a broader, taller roof at the rear. Keep the
// red garage door, stepped return and front apron. Roof finish estimated.
export default {
  homes: [
    {
      type: 'garage',
      edge: 1,
      depth: 5.26,
      eaves: 2.31,
      ridge: 3.28,
      ridges: 'across',
      // The broader return ends at the step instead of carrying its
      // outer cheek forward over the ground beside the narrow garage.
      roof: ['hip', 'gable'],
      rear: [2.71, 3.83, 'hip'],
      wall: 'brick:#906952',
      cover: 'plain:#67544a',
      trim: '#675e50',
      gutter: '#454342',
      paint: '#743b35',
      drive: 'full',
      garden: 'open',
      plot: 4.37,
      paving: 'concrete',
      bins: false,
      screen: false,
      homes: [['w1001491283', 'C']],
    },
  ],
} satisfies StreetStudy
