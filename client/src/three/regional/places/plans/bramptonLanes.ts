import type { PlacePlan } from '../../places'

// The two unmade lanes to the garages behind Brampton Road, seen from the air in
// https://www.rightmove.co.uk/properties/87712341 (east lane) and
// https://www.rightmove.co.uk/properties/87438057 (west lane, both seen in 2026), and the
// larger trees in the back gardens. Places, heights and crowns of the trees come from the
// Environment Agency 1 m height survey flown on 11 December 2019. Those that would stand in
// a garage have moved by up to 3 m. No source names their species.
export default {
  ways: ['w27047642', 'w307506877'],
  trees: [
    // Behind 65, 71, 81, 89 and 101 to 113
    [2197.9, 19.7, 7.6, 3.6],
    [2191.6, 34.2, 5.2, 3.6],
    [2181.6, 57.1, 7.2, 4.2],
    [2157.4, 77.8, 5.6, 4.6],
    [2158.4, 97.4, 5.2, 3.2],
    [2141.8, 112.4, 5.7, 4.4],
    // Behind 98, 116, 128 and 142
    [2078.4, 56.2, 9.6, 5],
    [2080.7, 112.1, 5.8, 3.8],
    [2063.4, 144.2, 5.6, 3.8],
  ],
} satisfies PlacePlan
