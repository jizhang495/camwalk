import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// Trees of the roundabout, and hedges and boards round the gardens at the south end of Cromwell
// Road, where streets/ gives the homes no boundary: 1, 19 and 21, 36 to 46 and the flats
// w133643311. The Environment Agency 1 m height survey flown on 11 December 2019 shows the trees,
// the hedge round the lawn of the flats and the tall growth behind 19 and 21, to about a metre.
// Three trees which the survey has on the mapped carriageway are left out. The boards are
// estimates, halfway between two pairs. What grows here is not known.
const boards = '#8a7558'
export const yard: Yard = {
  edges: [
    // The flats: a gap leads to their two doors
    { kind: 'hedge', line: [[2003.3, 265.6], [2004.7, 261.6], [2007.5, 257.8], [2012, 257.5]], height: 1.55, depth: 0.8, tint: '#55723f' }, // prettier-ignore
    { kind: 'hedge', line: [[2018, 257.7], [2023, 258]], height: 1.05, depth: 0.7, tint: '#55723f' }, // prettier-ignore
    // 19 and 21, then 1
    { kind: 'leaves', line: [[1967.6, 268.9], [1969.4, 260], [1970.3, 252.6]], height: 2.6, depth: 1.2, tint: '#4f6b3c' }, // prettier-ignore
    { kind: 'board', line: [[1978.7, 254.7], [1971.3, 251.9]], height: 1.8, tint: boards }, // prettier-ignore
    { kind: 'board', line: [[1975.8, 262.4], [1970, 260.1]], height: 1.7, tint: '#7d6c56' }, // prettier-ignore
    { kind: 'board', line: [[1943.2, 306.2], [1940.2, 319.4]], height: 1.7, tint: boards }, // prettier-ignore
    // 46 and 44, 42 and 40, 38 and 36
    { kind: 'board', line: [[2008.9, 279.2], [2013.5, 281.2]], height: 1.8, tint: boards }, // prettier-ignore
    { kind: 'board', line: [[2004.3, 289.5], [2010.3, 291.8]], height: 1.8, tint: '#7d6c56' }, // prettier-ignore
    { kind: 'board', line: [[2001.6, 296.3], [2008.4, 299]], height: 1.7, tint: '#96836a' }, // prettier-ignore
    { kind: 'board', line: [[1997.6, 306.7], [2004.6, 306.1]], height: 1.8, tint: boards }, // prettier-ignore
    { kind: 'board', line: [[1994.9, 313], [2003.6, 316.4], [1999.5, 326.9]], height: 1.8, tint: '#7d6c56' }, // prettier-ignore
    { kind: 'board', line: [[1996.9, 319.9], [2001.7, 321.7]], height: 1.7, tint: boards }, // prettier-ignore
    { kind: 'board', line: [[1990.7, 323.8], [1999.5, 326.9]], height: 1.8, tint: '#96836a' }, // prettier-ignore
  ],
}

export default {
  bounds: [1939, 251, 2025, 328],
  trees: [
    // The roundabout, the triangle north of it and the strip before Catharine Street
    [2022.5, 221.5, 13.2, 8.5],
    [2015.8, 209, 6.1, 4],
    [2014.3, 239.4, 6.5, 3.6],
    [2019.4, 239.3, 7.3, 3.8],
    [2024.5, 239.2, 6.4, 3.4],
    [2039.3, 242.4, 5.8, 3.4],
    // Beside the flats, before 19, and behind 5, 17 and the shops
    [2005.8, 270.6, 9.9, 5.6],
    [1985.1, 267, 6.8, 4],
    [1948.4, 305.6, 5, 3.4],
    [1962.6, 273.9, 8.2, 3.6],
    [1974.1, 243.2, 11.1, 4.8],
  ],
  ...guards(yard),
} satisfies PlacePlan
