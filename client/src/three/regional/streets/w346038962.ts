import type { StreetStudy } from '../streetStudies'

// Hills Road Sixth Form College north of the private Purbeck service
// aisle, OSM b4224293. The council's 2012 Hills Road study records the
// 2004 science building. The new Study Centre has three levels on the
// map, rooftop photovoltaics, terrace and planting per the architects
// and the College's 2023 announcement.
// https://democracy.cambridge.gov.uk/documents/s9309/Hills%20Road%20Suburbs%20Approaches%20Study%20-%20Appendix%202.pdf#page=17
// https://www.cambridgearchitects.org/resources/local-projects/hills-road-study-centre-hills-road-sixth-form
// https://www.hillsroad.ac.uk/latest-news/new-study-centre-opens-doors
// EA 2022 composite ranges in metres. Roof directions, proportions of
// individual wings, fenestration, service bays and colours are estimates.
// Retain the mapped walks through the two teaching courts.
export default {
  blocks: [
    // Rob Wilkinson, 10.8–15.1. Laboratory lights along the long faces.
    [
      'w165231545',
      'studentRooms',
      {
        front: 0,
        floors: 3,
        eaves: 10.8,
        ridge: 15.1,
        roof: 'gable',
        parapet: 0,
        cover: 'zinc:#81898b',
        overhang: 0.4,
        wall: 'brick:#ae775c',
        panel: 'zinc:#666a6c',
        frame: '#474d50',
        head: 2.83,
        piers: 0.16,
        sizes: { W: [2.28, 1.92, 3] },
        bands: [
          [3.45, 0.2, 'render:#dbd3c3'],
          [7.03, 0.2, 'render:#dbd3c3'],
        ],
        walls: {
          0: ['WWWgWWWWgWWW', 'XXXDWWWWgWWL'],
          1: ['wWwWw'],
          2: ['WWWWgWWgWWWW'],
          3: ['n.g.n'],
        },
        roofLights: 6.2,
        paths: false,
      },
    ],
    // Colin Greenhalgh, 7.2–9.8. The path from the west arrives at
    // the long face of the spine, near the centre of edge 1.
    [
      'w165231544',
      'studentRooms',
      {
        front: 1,
        floors: 2,
        eaves: 7.2,
        ridge: 9.8,
        roof: 'hip',
        parapet: 0,
        wall: 'brick:#a56447',
        cover: 'concrete:#655851',
        frame: '#efece4',
        head: 2.76,
        usual: ['Ww'],
        sizes: { W: [2.11, 1.76, 3] },
        bands: [[3.52, 0.14, 'brick:#794b41']],
        bars: [
          { edge: 14, deep: 20.6, more: [0.4, 11.8] },
          { edge: 1, deep: 19.3, more: [8, 12.7] },
          { edge: 6, deep: 16.9, more: [12.3, 0.4] },
          { edge: 17, deep: 11.9, more: [0.3, 0.4] },
          { edge: 3, deep: 11.9, more: [0.5, 0.4] },
        ],
        walls: {
          1: ['WWWWWgWWWW', 'WWWWWDWXXW'],
          6: ['WWWWgW', 'WWWWDW'],
          7: ['WwwW', 'WwDW'],
          12: ['WXWXWXWXWX'],
          14: ['WWWwwWWWwwWWW'],
        },
        paths: false,
      },
    ],
    // The Bradfield Centre, 3–5. The whole north-west edge backs onto
    // the narrow atrium in the next outline.
    [
      'w1323444998',
      'store',
      {
        front: 2,
        eaves: 3.63,
        ridge: 5,
        roof: 'hip',
        cover: 'zinc:#737875',
        wall: 'brick:#ac775d',
        frame: '#605f5b',
        head: 2.68,
        walls: { 2: ['WWXXDWWW'], 18: ['.'], 11: ['wWw'], 21: ['wg'] },
        usual: ['s'],
        sizes: { W: [2.08, 1.67, 3] },
        canopy: 'slab',
      },
    ],
    [
      'w1323445001',
      'store',
      {
        front: 4,
        eaves: 3.8,
        ridge: 5.6,
        roof: 'mono',
        ridges: 'along',
        wall: 'zinc:#727f84',
        frame: '#465057',
        cover: 'zinc:#969ea0',
        walls: { 0: ['.'], 1: ['.'], 3: ['XXXXXXX'], 4: ['XDX'] },
      },
    ],
    // The EA survey has no fit on this newer building.
    [
      'w1216755059',
      'studentRooms',
      {
        front: 2,
        eaves: 10.63,
        floors: 3,
        parapet: 0.61,
        wall: 'gault:#c2ae8e',
        panel: 'zinc:#8a735e',
        base: 'brick:#a77758',
        frame: '#4e4c47',
        head: 2.81,
        piers: 0.2,
        sizes: { F: [1.56, 2.52, 2] },
        walls: {
          2: ['FFFPFF', 'XXDXFF'],
          5: ['FFPP'],
          6: ['FFgFFFFgF', 'FFDPPFFgF'],
          7: ['gFF', 'DXX'],
        },
        usual: ['n'],
        solar: 20,
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
