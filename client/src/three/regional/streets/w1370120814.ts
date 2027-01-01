import { paired, rightLight } from '../milneHouses'
import type { StreetStudy } from '../streetStudies'

// The last three houses on the south-east side of the Ridgeway, before
// the service track from Bunkers Hill. The track itself has no access.
// Continue the paired type B gables and inset links of w501347149. The
// 4.8 m fronts alternate with 2.2 m returns on the OSM plan at b4224293.
// Jo Cowen Architects, 15 November 2021, sheets 22–30 and JDCC, 17 August
// 2022, §§10.57–60. Neither the allocation to type B nor the openings are
// certain. Heights follow the adjoining range as the regional EA survey
// predates this row. Garden gates, colours and rear lights are estimates.
// https://eddington-cambridge.co.uk/wp-content/uploads/211115_CG_Present-Made_S1S2_web.pdf
// https://democracy.cambridge.gov.uk/documents/s60021/21.04036.REM-EddingtonS1S2-JDCC-Report.pdf

export default {
  homes: [
    {
      ...paired,
      road: 'w1458822967',
      garden: 'hedge',
      footway: 2.2,
      crossing: 1.63,
      homes: [
        ['w1463172923', 'R', { edge: 4, paint: '#a2713e' }],
        ['w1463172926', 'L', { edge: 6, paint: '#895b35', walls: rightLight }],
        ['w1463172929', 'R', { edge: 4, paint: '#985f34' }],
      ],
    },
  ],
} satisfies StreetStudy
