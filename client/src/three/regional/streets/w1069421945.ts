import type { StreetStudy } from '../streetStudies'

// D12 B233 w163147179, Gilbert Road. The short section w1069421945
// continues w37632869 to the stagger beside the Histon Road junction.
// OSM outline and 1 m EA 2022 returns. The narrow projection by the door
// and a taller, broader main roof sit well back from the footpath.
// https://www.geograph.org.uk/photo/6659051 (September 2019) shows the
// hedge and tiled roofs on the approach. Use the 2021 street comparison
// https://www.geograph.org.uk/photo/7000157 for estimated contrasting
// brick, upper render and dark gable timbers. Garage use is unconfirmed.
export default {
  homes: [
    {
      type: 'gabledDetached',
      edge: [5, 1],
      depth: 8.72,
      eaves: 5.68,
      ridge: 8.24,
      front: [2.48, 3.27, 'hip'],
      wall: 'brick:#92503d',
      upper: 'render:#ded6c2',
      cover: 'plain:#674c40',
      bay: false,
      gables: [{ wide: 3.25, out: 0.13, at: 0.73, top: 7.83, wall: 'render:#e5dcca', timber: '#513830' }],
      lower: [[0.417, 1.49, 2]],
      upperWindows: [
        [0.22, 1.33, 2],
        [0.77, 1.81, 3],
      ],
      porch: 'recess',
      stack: 'right',
      garden: 'hedge',
      drive: 'side',
      footway: 9.84,
      crossing: 4.52,
      paving: 'concrete',
      homes: [['w163147179', 'R', { paint: '#304335' }]],
    },
  ],
} satisfies StreetStudy
