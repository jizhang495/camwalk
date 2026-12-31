import type { StreetStudy } from '../streetStudies'

// Small detached garage beside the west pair at the roundabout.
// No reliable height is available. Estimate the clay roof and boarded
// doors from the adjacent garden buildings. Keep access private.
// https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
export default {
  homes: [
    {
      type: 'garage',
      edge: 0,
      ridges: 'across',
      roof: 'gable',
      wall: 'brick:#9a684f',
      cover: 'agedClay:#774d3d',
      eaves: 2.294,
      ridge: 3.193,
      gutter: '#4f4944',
      trim: '#e2e0d5',
      paint: '#635e52',
      garden: 'none',
      homes: [['w1305483746', 'C']],
    },
  ],
} satisfies StreetStudy
