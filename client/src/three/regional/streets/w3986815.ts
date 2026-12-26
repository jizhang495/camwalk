import type { StreetStudy } from '../streetStudies'

// 7 to 10 Fair Street at the corner of Fair Court, a gault terrace of about
// 1835 and a building of local interest: Kite Conservation Area Appraisal,
// draft of November 2013.
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// Eaves, ridge and the depth of the main roof follow the 2022 lidar surface.
// The appraisal gives one window on each floor and round-arched doors. Which
// side each door is on, the paint and the backs are estimates.
export default {
  homes: [
    {
      type: 'roundDoorRow',
      edge: 11,
      wall: 'gault:#b9a988',
      cover: 'slate:#6f7276',
      eaves: 5.4,
      ridge: 6.9,
      depth: 8,
      homes: [
        [
          'w171900562',
          'LLLL',
          { each: { 0: { paint: '#2e4a3f' }, 1: { paint: '#26282a' }, 2: { paint: '#6b2c2a' }, 3: { paint: '#2f4660' } } },
        ],
      ],
    },
  ],
} satisfies StreetStudy
