import type { StreetStudy } from '../streetStudies'

// Beche Road, from Priory Road to the far side of Godesdone Road.
// Cambridge City Council, Riverside & Stourbridge Common conservation area
// appraisal (2012), pp 19–22, especially the distinction between the flat
// fronts and the bayed south side, the two shop corners and the red courses.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf#page=23
// OSM splits the ranks into plots. Use a common profile through each group
// of party walls from the local EA returns, including where a return is
// missing. Door handing, paint and exact distribution of repairs are estimates.
export default {
  homes: [
    // North side. A wide six followed by a run of narrow fronts to Saxon Road.
    // The mapped rectangles already extend 12–13 m to the back.
    {
      type: 'bandedRow',
      edge: 0,
      eaves: 5.9,
      ridge: 7.85,
      depth: 8.35,
      rear: [4.8, 5.6, 'lean'],
      outrigger: false,
      panes: [2, 1],
      motif: true,
      stackHigh: 1.48,
      wall: 'gault:#ad9d80',
      homes: [
        ['w73484050', 'R', { paint: '#273c48', scraper: true }],
        ['w73484074', 'L', { paint: '#764338', doorStyle: 'long' }],
        ['w73484071', 'R', { paint: '#254a42', plaque: [0.48, 2.95] }],
        ['w73484095', 'L', { paint: '#373637', loft: ['light'], panes: [1, 1] }],
        ['w73484103', 'R', { paint: '#4f5f5e', coat: 'painted:#e0d8c8' }],
        ['w73484047', 'L', { paint: '#674035', keys: true }],
      ],
    },
    {
      type: 'redArchRow',
      edge: 0,
      eaves: 5.8,
      ridge: 7.7,
      depth: 8.65,
      rear: [4.85, 5.5, 'lean'],
      outrigger: false,
      wall: 'gault:#b3a488',
      stackHigh: 1.54,
      doorStyle: 'long',
      homes: [
        ['w73484059', 'R', { paint: '#333634', scraper: true }],
        ['w73484051', 'L', { paint: '#67524a', panes: [2, 1] }],
        ['w73484108', 'R', { paint: '#34554a', keys: true }],
        ['w73484076', 'L', { paint: '#48596b' }],
        ['w73484054', 'R', { paint: '#704039', coat: 'painted:#d6cfc1' }],
        ['w73484042', 'L', { paint: '#203f42', loft: ['light'] }],
        ['w73484101', 'R', { paint: '#293e52' }],
        ['w73484089', 'L', { paint: '#433734', scraper: true }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 5.8,
      ridge: 7.7,
      depth: 8.65,
      rear: [4.85, 5.5, 'lean'],
      outrigger: false,
      motif: true,
      panes: [2, 1],
      dentil: 'brick:#945545',
      cogged: 'eaves',
      stackHigh: 1.5,
      homes: [
        ['w73484066', 'R', { paint: '#813f3d' }],
        ['w73484062', 'L', { paint: '#465d57', scraper: true }],
        ['w73484032', 'R', { paint: '#353538', panes: [1, 1] }],
        ['w73484040', 'L', { paint: '#eeeeeb', coat: 'painted:#e8e4d8' }],
        ['w73484100', 'R', { paint: '#315456', loft: ['light'] }],
        ['w73484085', 'L', { paint: '#6f4540', plaque: [0.52, 2.86] }],
        ['w73484065', 'R', { paint: '#303e43', doorStyle: 'long' }],
      ],
    },
    // Priory Road return. Little room between the plain sashes and the path.
    {
      type: 'plainRow',
      edge: 3,
      road: 'w3875507',
      outrigger: false,
      homes: [
        ['w73484055', 'R', { paint: '#39605d', eaves: 6.2, ridge: 7.7, stack: 'door', heads: [2.5, 5.25] }],
        [
          'w73496986',
          'C',
          {
            paint: '#494549',
            eaves: 5.5,
            ridge: 7.3,
            stack: 'none',
            lower: [
              [0.22, 1.2, 2],
              [0.78, 1.2, 2],
            ],
            upperWindows: [
              [0.22, 1.1, 2],
              [0.78, 1.1, 2],
            ],
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      road: 'w3875507',
      outrigger: false,
      eaves: 5.55,
      ridge: 8,
      panes: [2, 1],
      wall: 'gault:#afa185',
      homes: [
        ['w73496991', 'L', { paint: '#4b5146' }],
        ['w73496996', 'R', { paint: '#365065', scraper: true }],
        ['w73497003', 'L', { paint: '#513834', loft: ['light'] }],
      ],
    },
    // The south side steps towards the road in short runs. Preserve the
    // lower first cottage and the deeper, higher roofs of the next three.
    {
      type: 'plainRow',
      edge: 2,
      eaves: 4.95,
      ridge: 7.2,
      outrigger: false,
      // A straight hedge cuts across the skew approach at the bend.
      garden: 'open',
      homes: [
        [
          'w73493594',
          'R',
          {
            paint: '#4f6265',
            heads: [2.23, 4.52],
            upperWindows: [
              [0.24, 0.8, 1],
              [0.68, 1.04, 1],
            ],
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 5.7,
      ridge: 8.9,
      depth: 8.9,
      rear: [2.4, 3.35, 'lean'],
      outrigger: false,
      panes: [2, 1],
      homes: [
        ['w73493593', 'L', { paint: '#723936', garden: 'rail', keys: true }],
        ['w73493613', 'R', { paint: '#3d4e55', bay: { roundels: true }, stackHigh: 1.6 }],
        ['w73493606', 'L', { paint: '#3c503f', garden: 'beds', loft: ['light'] }],
      ],
    },
    {
      type: 'tallBayRow',
      edge: 2,
      eaves: 6.4,
      ridge: 8.85,
      outrigger: false,
      heads: [2.6, 5.5],
      tall: [1.78, 1.6],
      bay: { moulded: true },
      doorStyle: 'long',
      porch: 'round',
      keystone: true,
      homes: [
        ['w73493589', 'R', { paint: '#354045', garden: 'rail' }],
        ['w73493598', 'L', { paint: '#793b32', scraper: true }],
      ],
    },
    {
      type: 'redBayRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.4,
      outrigger: false,
      wall: 'gault:#baaa8e',
      homes: [
        ['w73493601', 'R', { paint: '#415349', doorStyle: 'stained' }],
        ['w73493588', 'L', { paint: '#253f50', keys: true }],
        ['w73493607', 'R', { paint: '#f0ede6', garden: 'open', coat: 'painted:#ddd9c8' }],
      ],
    },
    {
      type: 'bandedRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.45,
      outrigger: false,
      garden: 'wall',
      motif: true,
      homes: [
        ['w73493600', 'L', { paint: '#7a4137', plaque: [0.5, 2.95] }],
        ['w73493603', 'R', { paint: '#32393c', panes: [2, 1] }],
      ],
    },
    {
      type: 'redArchRow',
      edge: 2,
      eaves: 5.65,
      ridge: 7.9,
      outrigger: false,
      garden: 'beds',
      homes: [
        ['w73493604', 'R', { paint: '#526671', keys: true }],
        ['w73493595', 'L', { paint: '#415745', scraper: true }],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 5.6,
      ridge: 7.6,
      outrigger: false,
      bay: { wide: 2.08, top: 'flat' },
      homes: [
        ['w73493591', 'R', { paint: '#333638' }],
        ['w73493611', 'L', { paint: '#723933', garden: 'rail' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.5,
      ridge: 7.8,
      outrigger: false,
      panes: [2, 1],
      garden: 'wall',
      motif: true,
      homes: [
        ['w73493608', 'R', { paint: '#384952', doorStyle: 'long' }],
        ['w73493610', 'L', { paint: '#535c49', loft: ['light'] }],
        ['w73493597', 'R', { paint: '#353d41', garden: 'paved' }],
      ],
    },
    // Leave the flanks open along the tightly mapped neck to Beche Court.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.15,
      depth: 8.4,
      rear: [4.9, 5.6, 'lean'],
      outrigger: false,
      garden: 'wall',
      arch: 'flat',
      keys: true,
      wall: 'gault:#b9a88a',
      homes: [
        ['w73484037', 'L', { paint: '#783d39', garden: 'paved', overhang: 0.08 }],
        ['w136009688', 'R', { paint: '#365661', garden: 'beds' }],
        ['w73484073', 'L', { paint: '#35423a', scraper: true }],
        ['w73484096', 'R', { paint: '#413433', panes: [2, 1] }],
        ['w73484110', 'L', { paint: '#573b3b', loft: ['lights'], coat: 'painted:#e4dfd2' }],
        ['w73484058', 'R', { paint: '#345048', motif: true }],
      ],
    },
    {
      type: 'bandedRow',
      edge: 4,
      eaves: 6.3,
      ridge: 8.2,
      depth: 8.05,
      rear: [2.5, 3.3, 'lean'],
      outrigger: false,
      garden: 'rail',
      homes: [
        ['w67562870', 'R', { paint: '#4c3935', scraper: true }],
        ['w67562908', 'L', { paint: '#314855', motif: true }],
      ],
    },
    // Glazing turns onto Godesdone Road. Leave the tenant unlettered.
    {
      type: 'cornerShop',
      edge: 2,
      eaves: 5.6,
      ridge: 7.8,
      outrigger: false,
      shop: { round: 2.7, stall: 0.6, door: 'none', paint: '#385455', fascia: '#2b4146' },
      splay: { end: 'left', size: 1.1, door: true },
      homes: [['w67562842', 'L']],
    },
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.55,
      ridge: 7.9,
      outrigger: false,
      garden: 'beds',
      homes: [
        [
          'w67562893',
          'L',
          { paint: '#683d34', porch: 'round', keystone: true, jambs: 'render:#e0d9c6', garden: 'paved' },
        ],
        ['w67562929', 'R', { paint: '#365351', loft: ['light'] }],
        ['w67562868', 'L', { paint: '#444249', panes: [2, 1] }],
      ],
    },
  ],
  blocks: [
    // Bevelled Priory corner. Keep the hood over the Beche entrance, and
    // the short links in the back wall solid against the adjacent house.
    [
      'w73484061',
      'councilFlats',
      {
        front: 0,
        roof: 'hip',
        bars: [{ at: [0, 11.56, 0, 8.88] }],
        floors: 2,
        eaves: 6.2,
        ridge: 7.6,
        wall: 'gault:#b4a589',
        cover: 'slate:#626268',
        gutter: '#333834',
        glazing: 'bars',
        canopy: 'hood',
        door: '#314845',
        walls: { 0: ['wnww', 'wDww'], 5: ['wwn', 'ww.'], 4: ['.'] },
        usual: ['.'],
        sizes: { w: [1.18, 1.65, 2] },
        lintel: 'render:#e7dfcf',
        paths: false,
      },
    ],
    // Low rear range, height inferred from its four metre span.
    [
      'w73496987',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 2.95,
        ridge: 4.2,
        cover: 'slate:#676970',
        wall: 'gault:#b8a181',
        walls: { 0: ['WWWdWWsW'], 3: ['d'] },
        glazing: 'top',
      },
    ],
  ],
} satisfies StreetStudy
