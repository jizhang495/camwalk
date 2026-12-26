import type { StreetStudy } from '../streetStudies'

// Original, un-reversed edge indices. Include the two returns even
// where another road is nearer the middle of the parent building.
// Fronts and upper windows are estimates for the 2022–23 street, not
// a directory of tenants. The Grafton redevelopment changes this end.
// Grafton Daylight and Sunlight Report, front photographs, pp.34–40.
// https://greatercambridgeplanning.org/media/al1b4arq/cd1019a-grafton-centre-redevelopment-daylight-sunlight-report-part-1.pdf#page=34
// https://www.greatercambridgeplanning.org/media/vtzjorw0/grafton-area-masterplan-spd.pdf#page=35
// https://www.graftoncentreregeneration.co.uk/
const red = 'brick:#d9ab8e',
  pale = 'plaster:#eee7d8'
export default {
  // Oblique views along both approaches. Keep the current opening plan.
  joinery: ['w172019949'],
  parade: [
    // Only the two rows towards East Road. The other shops have models of their own in blocks/.
    // Rear sheds here are only 3–5 m tall. The returns nearest the street
    // at 6–11 m off the way are 9.7–11.6 m above ground.
    ['w1037936459', { edge: 3, wall: pale, heights: [9.57, 11.52], floors: 3, shops: ['plum', 'ochre'] }],
    ['w1037936460', { edge: 8, wall: red, casements: true, shops: ['pine', 'blue', 'slate', 'black'] }],
  ],
} satisfies StreetStudy
