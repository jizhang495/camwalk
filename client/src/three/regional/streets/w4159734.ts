import type { StreetStudy } from '../streetStudies'

// Bridle Way, Grantchester. Grass below both street plates and along
// the first bend. The separate tarmac path continues on Coton Road.
// https://www.geograph.org.uk/photo/3424005 (2013)
// https://www.geograph.org.uk/photo/6982577 (2021)
// https://www.geograph.org.uk/photo/8306521 (2026)
export default {
  walks: [
    [0, -1, 'grass:#90a158'],
    [0, 1, 'grass:#8b9c55'],
    [1, -1, 'grass:#96a55b'],
    [1, 1, 'grass:#95a358'],
  ],
} satisfies StreetStudy
