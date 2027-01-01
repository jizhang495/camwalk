import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The Old Swiss lane and the yards backing onto Coleridge Road.
// PiP Architecture's description of the conversion and 2025 particulars
// show the entrance range above the retained frontage, slate-coloured
// hanging tiles, orange metal and the red-brick laundry walls.
// https://www.piparchitecture.co.uk/pip-portfolio/swiss-laundry
// https://www.old-swiss.com/pdfs/oldswiss-brochure_250529_BB_v1.pdf
// Retain each footprint and access lane from OSM, 16 Dec 2026. The
// outline w172294733 joins several units. The EA 4.5–7.3 m range on
// this ring cannot resolve the new storey. Heights there and on both
// unmeasured west ranges, door bays and roof valleys are estimates.
// The south-west corner now houses Stir. The other leases can change.
// https://www.yourstir.co.uk/pages/old-swiss
// https://www.geograph.org.uk/photo/7946496
const metal = 'zinc:#535a60'
const clay = 'brick:#a05f48'
const copper = '#ac7047'
const mill = {
  floors: 2,
  ground: 3.45,
  wall: clay,
  upper: metal,
  roof: 'gable',
  cover: 'zinc:#565d61',
  door: '#394045',
  frame: copper,
  trim: '#41484a',
  panel: 'zinc:#ab6847',
  canopy: 'slab',
  slab: '#3e4445',
  head: 2.79,
  sizes: { W: [2.12, 1.84, 3], F: [1.36, 2.3, 2] },
  usual: ['Ww'],
  mitrePaths: true,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w172294733',
      'store',
      {
        ...mill,
        front: 17,
        eaves: 6.82,
        ridge: 9.68,
        ground: 3.84,
        // The 18 m frontage faces south. Across the irregular old works
        // the ridge direction changes twice, opening onto the service lane.
        bars: [
          {
            at: [0, 6.14, -0.02, 6.13],
            roof: 'lean',
            ridges: 'across',
            eaves: 7.69,
            ridge: 9.67,
            cover: 'plain:#45474c',
          },
          {
            at: [6.14, 12.28, -0.02, 6.13],
            roof: 'lean',
            ridges: 'across',
            eaves: 7.69,
            ridge: 9.35,
            cover: 'plain:#45474c',
          },
          {
            at: [12.28, 18.61, -0.02, 6.13],
            roof: 'lean',
            ridges: 'across',
            eaves: 7.69,
            ridge: 9.21,
            cover: 'plain:#45474c',
          },
          { at: [0, 18.61, 5.86, 17.93], roof: 'mono', eaves: 8.68, ridge: 9.32, cover: 'plain:#45474c' },
          { at: [-2.78, 18.8, 17.53, 65.25], roof: 'zigzag', gables: 2, eaves: 5.85, ridge: 7.67 },
          { at: [0.94, 18.7, 61, 69.76], roof: 'flat', eaves: 6.74 },
          { at: [18.35, 31.05, 42, 82.35], eaves: 6.33, ridge: 8.25 },
          { at: [30.55, 40.5, 48.9, 73.94], roof: 'lean', eaves: 5.8, ridge: 7.23, cover: 'zinc:#a76042' },
          { at: [11.62, 20.38, 65.15, 88.47], eaves: 5.68, ridge: 7.53 },
        ],
        upper: 'tile:#414349',
        wall: 'brick:#ae5f42',
        frame: '#373c3e',
        canopy: 'none',
        overhang: 0.09,
        widths: { 17: [4.8, 2.22, 3.91, 2.4, 5.09] },
        head: 2.38,
        sizes: { W: [2.216, 1.64, 1], F: [1.227, 2.01, 1] },
        displayWindows: { 17: [0.03, 2.76], 16: [0.03, 2.76] },
        walls: {
          17: ['WFWFW', '.....'],
          0: ['.W..W....F..', '....s..s....'],
          1: ['WwW', 'XDX'],
          3: ['FWw', 'FwD'],
          4: ['WwWWww', 'wWnwWw'],
          5: ['FF', 'XL'],
          9: ['.wn'],
          10: ['WWgW', 'WXDW'],
          11: ['wWw', 'wwL'],
          14: ['WF.FWwWWgWWwWF', 'XXDFWwWWDWWwXX'],
          16: ['.W.W.', '.....'],
        },
        clad: { 14: ['aaaaddddzzzzzz', 'aaaaddddzzzzzz'], 4: ['a'], 3: ['a'] },
        finishes: { a: 'zinc:#9b563c', d: 'zinc:#8d9090', z: metal },
        paths: false,
      },
    ],
    [
      'w172294726',
      'store',
      {
        ...mill,
        front: 3,
        eaves: 6.49,
        ridge: 8.63,
        bars: [{ edge: 0, deep: 14.5, roof: 'zigzag', gables: 4, eaves: 6.85, ridge: 8.64 }],
        walls: { 3: ['WFXW', 'XDXW'], 0: ['W.F.WF..FW', '.DF.WD.F.W'], 1: ['.WW.'], 2: ['w..Ww..W.w'] },
        wall: metal,
        upper: metal,
        canopy: 'none',
        sizes: { W: [1.65, 1.94, 1], F: [1.23, 2.35, 1] },
        clad: { 0: ['zzzzzzllll', 'zzzzzzllll'] },
        finishes: { z: 'zinc:#454950', l: 'zinc:#929596' },
        roofLights: 5.55,
      },
    ],
    [
      'w172294690',
      'store',
      {
        ...mill,
        front: 5,
        eaves: 6.72,
        ridge: 8.81,
        roof: 'zigzag',
        gables: 2,
        wall: metal,
        upper: 'zinc:#9d6348',
        frame: '#32383b',
        cover: 'zinc:#a2593c',
        walls: { 5: ['XWPFWW', 'XDXWDX'], 0: ['WgFFWnw', 'WDXXWnw'], 1: ['wwW'], 3: ['WwW'], 4: ['w..W.w.'] },
      },
    ],
    [
      'w172294594',
      'store',
      {
        front: 4,
        roof: 'gable',
        ridges: 'along',
        eaves: 4.33,
        ridge: 6.25,
        // The north wing follows the skew of the plot boundary.
        bars: [
          { edge: 4, deep: 9.62, more: [0, 0.12] },
          { edge: 3, deep: 5.95, more: [0.12, 0] },
        ],
        wall: 'brick:#ad7458',
        cover: 'slate:#5e6260',
        trim: '#535554',
        head: 3.11,
        frame: '#495458',
        sizes: { W: [2.07, 2.03, 4] },
        door: '#344249',
        walls: { 4: ['WDWWG'], 5: ['s.w.'], 0: ['WWD'], 1: ['sw'], 2: ['w'], 3: ['Ww'] },
      },
    ],
    // The separate back range has a level EA return at 9.1 m.
    [
      'w172294719',
      'cityFlats',
      {
        front: 5,
        floors: 3,
        eaves: 8.88,
        parapet: 0.22,
        wall: 'gault:#baa17a',
        frame: '#585650',
        panel: 'zinc:#676d71',
        canopy: 'slab',
        walls: { 5: ['wWPFgFwWPW', 'wWPFDwWWwW'], 3: ['WwWwnwWw'], 0: ['wwWw'], 4: ['wwnW'] },
        usual: ['wn'],
      },
    ],
    [
      'w1463925130',
      'store',
      {
        front: 2,
        eaves: 2.25,
        ridge: 2.25,
        roof: 'flat',
        cover: 'felt:#2e2e2c',
        trim: '#2b2c2a',
        wall: 'plank:#9f896d',
        clad: { 0: ['p'], 1: ['p'], 2: ['p'], 3: ['p'] },
        finishes: { p: 'plank:#ab8965' },
        walls: { 2: ['LLL'], 3: ['.'] },
        door: '#433d37',
      },
    ],
    // Cherry Hinton Telephone Exchange, 152 Coleridge Road.
    // Greater Cambridge HELAA 2021, Map 16. The long flank is north
    // of the private drive. The Coleridge Road details are in blocks/w33899730.
    // https://democracy.cambridge.gov.uk/documents/s56615/App.%20I5%20-%20Greater_Cambridge_HELAA_Appendix_4_Part_A.pdf#page=89
    [
      'w33899730',
      'store',
      {
        front: 5,
        // On this eight-corner footprint the EA 4.7/7.3 m pair represents
        // P18/P94. Fit the pictured pitches to reproduce those bounds.
        eaves: 4.15,
        ridge: 7.51,
        roof: 'gable',
        wall: 'brick:#6e4434:#a09684:0.95',
        cover: 'pantile:#884e3a',
        trim: '#593b30',
        gutter: '#b2ab97',
        frame: '#5c6060',
        bars: [
          { at: [0, 39.15, 0, 11.12] },
          {
            at: [1, 9.96, 10.7, 16.62],
            ridges: 'across',
            ridgeAt: 2.6,
            eaves: 2.88,
            ridge: 5.46,
            cover: 'pantile:#493329',
          },
        ],
        door: '#56625b',
        head: 3.77,
        sizes: { W: [1.96, 2.46, 4], s: [1.55, 0.62, 4], n: [0.92, 1.76, 3], F: [2.44, 2.56, 6] },
        walls: { 5: ['wwLLwWWWWWWL'], 4: ['.nFn.'], 2: ['.W'], 1: ['sLs'], 6: ['snw'], 7: ['ssssWwwWw'] },
        widths: { 4: [0.87, 2.9, 3.46, 2.9, 0.87], 2: [1.07, 4.4] },
        recesses: { 4: { deep: 0.15, sill: 0.06 }, 2: { deep: 0.13, sill: 0.05 } },
        piers: 0.126,
        // Retain a grass strip to the pavement and a clear entrance at each end.
        fences: [
          ['fence', [0, -0.45], [-2.4, -0.45], 1.09, '#756653'],
          ['fence', [-2.4, -0.45], [-2.4, 3.45], 1.13, '#72604f'],
          ['fence', [-2.4, 3.45], [-2.4, 7.6], 1.11, '#785342'],
          ['fence', [-2.4, 7.6], [-2.4, 11.2], 1.04, '#796251'],
          ['fence', [-2.4, 11.2], [-2.4, 13.9], 1.08, '#604a3e'],
          ['fence', [-2.4, 13.9], [-1.4, 14.58], 1.1, '#797773'],
          ['fence', [-1.4, 14.58], [-0.5, 15.3], 1.1, '#704f40'],
          ['fence', [-0.5, 15.3], [1.07, 15.3], 1.33, '#46627b'],
        ],
        add: [
          {
            at: [-3.13, -2.46, 3.13, 5.28],
            street: ['.'],
            eaves: 1.31,
            ridge: 1.31,
            overhang: 0,
            wall: 'zinc:#454e4d',
            cover: 'felt:#52605c',
            trim: '#384641',
          },
        ],
      },
    ],
  ],
} satisfies StreetStudy
