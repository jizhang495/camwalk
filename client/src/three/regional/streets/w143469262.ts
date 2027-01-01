import type { StreetStudy } from '../streetStudies'

// Newnham Road, from Malting Lane towards Fen Causeway. OSM plans and EA
// 2022 heights except the small southern return. Door positions, sash
// divisions, chimney spacing and courtyard faces are estimates.
// West Cambridge appraisal (2011), pp.45–47, and the draft description
// of the pediment, gault and hipped slate roof at Newnham House.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
// https://democracy.cambridge.gov.uk/documents/s4087/West%2520Cambridge%2520CAA.pdf
// For Clare College's street range, see clareMansard and clareLink.
// The opposite frontage mixes flats, shop windows and separate upper-floor
// entrances. See newnhamParade for the three bowed shops.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf
export default {
  blocks: [
    [
      'w143469326',
      'councilFlats',
      {
        front: 2,
        eaves: 4.8,
        ridge: 7.2,
        floors: 2,
        wall: 'brick:#a4644c',
        roof: 'hip',
        cover: 'plain:#865b49',
        street: ['nW', 'dw'],
        usual: ['s', 'w'],
        pitch: 2.92,
        door: '#355047',
        head: 2.04,
      },
    ],
    [
      'w1494372477',
      'store',
      {
        front: 4,
        eaves: 3.07,
        ridge: 3.07,
        wall: 'brick:#a76c56',
        cover: 'felt',
        parapet: 0.12,
        street: ['dW'],
        usual: ['s'],
        door: '#415768',
      },
    ],
  ],
} satisfies StreetStudy
