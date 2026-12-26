import type { StreetStudy } from '../streetStudies'

// Across Huntingdon Road towards Eddington. The north house faces the
// separated cycleway. The two south houses look across long gardens to
// the dual carriageway. The Greater Cambridge HELAA (2025), site 40325,
// shows this stretch with the plots by the pond.
// https://consultations.greatercambridgeplanning.org/sites/gcp/files/2025-11/SDGCLPDGCLPHELAAA1GiP3Dec25.pdf#page=26
// OSM rings and EA 1 m height ranges at b4224293. Wing levels, openings,
// garden boundaries, roof directions and finishes are estimates. The
// private addresses and exact entrances have not been confirmed.

export default {
  homes: [
    {
      type: 'lowSemi',
      road: 'w10566418',
      edge: 5,
      eaves: 5.5,
      ridge: 6.8,
      depth: 8.5,
      rear: [5.22, 6.45, 'gable'],
      wall: 'brick:#ab805b',
      cover: 'concrete:#615343',
      trim: '#5d5046',
      panels: 'board:#ddd7c9',
      stack: 'none',
      porch: 'canopy',
      lower: [
        [0.19, 2.26, 3],
        [0.78, 2.9, 4],
      ],
      upperWindows: [
        [0.19, 2.21, 3],
        [0.49, 1.24, 2],
        [0.78, 2.48, 3],
      ],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      // The cycleway w1037522448 runs 4.6 m from the front.
      plot: 3.14,
      homes: [['w204826640', 'C', { paint: '#594132' }]],
    },
    {
      type: 'detached',
      edge: 3,
      eaves: 5.1,
      ridge: 8,
      depth: 7.88,
      front: [5.05, 7.75, 'gable'],
      side: [5, 7.3, 'hip'],
      rear: [3, 4.34, 'hip'],
      wall: 'brick:#975f45',
      upper: 'dash:#e5decd',
      cover: 'plain:#6b4e42',
      stack: 'both',
      stackWall: 'brick:#92593d',
      gutter: '#383632',
      porch: 'arch',
      glazing: 'bars',
      bay: { at: 0.82, wide: 3.2, out: 0.84, top: 'hip' },
      lower: [[0.21, 2.72, 4]],
      upperWindows: [
        [0.21, 2.53, 3],
        [0.5, 1.28, 2],
        [0.82, 2.62, 4],
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [['w171764972', 'C', { paint: '#30443e' }]],
    },
    {
      type: 'detached',
      edge: 9,
      flatBacks: true,
      eaves: 5,
      ridge: 7.4,
      depth: 9,
      side: [4.76, 6.8, 'hip'],
      front: [4.95, 6.92, 'gable'],
      rear: [2.65, 3.45, 'lean'],
      wall: 'brick:#935b48',
      upper: 'render:#e4decd',
      cover: 'plain:#715245',
      stack: 'far',
      stackWall: 'brick:#814639',
      porch: 'round',
      doorStyle: 'fan',
      bay: { shape: 'square', at: 0.79, wide: 2.72, top: 'hip' },
      lower: [[0.19, 2, 3]],
      upperWindows: [
        [0.19, 2, 3],
        [0.5, 0.96, 2],
        [0.79, 2.15, 3],
      ],
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      homes: [['w171764985', 'C', { paint: '#543427' }]],
    },
  ],
} satisfies StreetStudy
