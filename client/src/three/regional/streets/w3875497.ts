import type { StreetStudy } from '../streetStudies'

// Henley Way service yards and the western edge of Cambridge Retail Park.
// The 2020 Savills plan locates the units. Railpen's June 2024 display,
// p.3, shows the low dark shop at 230 Newmarket Road and the existing site.
// https://assets.savills.com/properties/GB37650000101670/CG_Cambridge_Retail_Park_Cambridge_brochure_2020-07-29-17-20-33.pdf
// https://cambridgeretailpark-future.com/wp-content/uploads/2024/06/230-NMR-Banners-June-2024.pdf
// Model the mapped buildings, not planning proposals. Footprints, level
// counts and EA heights at 774e0cc2a. Glass divisions, cladding colours,
// plant and loading doors inferred. Leave changeable fascia text off.
// Tall single storeys here are intentional. The map gives one at the two
// Newmarket Road shops. Infer open halls at the adjoining warehouse units
// and the two car park pavilions. No interior mezzanines are modelled.
export default {
  blocks: [
    // The ridge runs parallel to Newmarket Road. A lower roof fills the
    // triangle behind it. The two glazed doors face the forecourt (edge 5).
    // See w171931858 and w171931899 for the shutter and live storefront.
    [
      'w171931858',
      'store',
      {
        front: 6,
        eaves: 3.9,
        ridge: 6.2,
        // Gable towards Majestic, rising behind the lower forecourt screen.
        roof: 'hip',
        gableEnd: 'right',
        ridges: 'along',
        bars: [
          { edge: 6, deep: 15.34, more: [0.56, 2.72] },
          { at: [-0.55, 22.96, 15.18, 24.6], roof: 'lean', ridge: 3.96, eaves: 3.24 },
        ],
        overhang: 0.05,
        cover: 'zinc:#55585b',
        wall: 'zinc:#46474a',
        trim: '#35373b',
        gutter: '#292c30',
        door: '#454341',
        frame: '#24282a',
        head: 2.57,
        walls: { 1: ['d.'], 4: ['.s.s.d'], 5: ['XXD'], 6: ['...'], 7: ['.'] },
      },
    ],
    [
      'w171931899',
      'store',
      {
        front: 0,
        eaves: 4.18,
        ridge: 6.2,
        roof: 'gable',
        cover: 'zinc:#adaeaa',
        bars: [
          { edge: 0, deep: 10.2, more: [0.1, 0.2], ridges: 'along' },
          { at: [-0.12, 9.32, 8.47, 22.6], ridges: 'across', ridge: 6.04 },
        ],
        overhang: 0.12,
        wall: 'painted:#d8d7d0',
        head: 2.8,
        frame: '#364741',
        trim: '#565e59',
        door: '#2a313a',
        garageDoor: '#60665f',
        walls: { 0: ['.s..d..ss.G'], 3: ['sss.d...'], 4: ['..d.XDX.'], 5: ['..'], 6: ['..s.d'] },
      },
    ],
    // Savills' January 2019 warehouse particulars, pp. 1–3.
    // https://assets.savills.com/properties/GB254CPA23343/Henley%20Way%2C%20Cambridge.pdf
    // The shallow ridge belongs to the long unit. The extension lies
    // just outside its outline and ends by the two-storey office.
    [
      'w171931881',
      'store',
      {
        front: 3,
        eaves: 4.25,
        ridge: 4.981,
        roof: 'gable',
        ridges: 'along',
        wall: 'brick:#af805c',
        cover: 'zinc:#858782',
        trim: '#bfbfb9',
        gutter: '#767671',
        head: 1.97,
        garageDoor: '#696f70',
        door: '#59666a',
        frame: '#e4ddce',
        widths: { 3: [5.81, 4.75, 1.5, 1.301, 1.11, 1.878, 1.855, 4.634, 1.427, 2.69, 1.631, 13.304] },
        sizes: { G: [3.745, 3.47, 0], s: [0.679, 0.611, 1] },
        walls: { 1: ['..s....s...'], 2: ['.ss.'], 3: ['.Gdssds.dsd.'] },
        add: [
          {
            at: [29.939, 42.003, -5.233, 0.065],
            eaves: 4.387,
            ridge: 4.387,
            parapet: 0.146,
            cover: 'felt:#77746e',
            wall: 'zinc:#bbb7aa',
            trim: '#706f69',
            garageDoor: '#616566',
            sizes: { G: [3.52, 3.416, 0] },
            walls: { 0: ['.'], 1: ['.'], 3: ['G'] },
          },
        ],
      },
    ],
    [
      'w171931869',
      'store',
      {
        front: 2,
        eaves: 5.719,
        ridge: 5.719,
        roof: 'flat',
        floors: 2,
        ground: 3.115,
        bars: [
          { at: [-4.871, -0.23, -0.12, 16], eaves: 4.384, parapet: 0.103 },
          { at: [-0.4, 16.312, -0.12, 16], eaves: 5.719, parapet: 0.112 },
        ],
        wall: 'brick:#ab805d',
        cover: 'felt:#726f68',
        door: '#405252',
        frame: '#ede9d8',
        garageDoor: '#697478',
        trim: '#82796f',
        head: 2.469,
        plant: [[10.672, 6.473, 4.336, 3.047, 1.793]],
        widths: { 2: [3.61, 2.17, 2.16, 1.064, 3.033, 3.983], 6: [8.356, 3.839, 1.809] },
        sizes: { G: [2.921, 3.516, 0], s: [1.361, 0.594, 1], W: [1.496, 1.145, 2] },
        walls: { 0: ['.', 'G'], 2: ['WWWWW.', 'sss.D.'], 3: ['W.WW', 'W.XW'], 6: ['...', '.d.'] },
      },
    ],
    [
      'w1304923093',
      'store',
      {
        // The return faces the raised crossing and contains the double
        // door. Keep the mapped roof plant in its original world position.
        front: 1,
        eaves: 4.2,
        ridge: 4.2,
        wall: 'brick:#633e33',
        parapet: 0.45,
        head: 2.851,
        trim: '#5f6061',
        frame: '#353331',
        door: '#403b35',
        slab: '#464f53',
        walls: { 2: ['WWWWW..'], 1: ['.GLWWDWWW'], 0: ['d..s.'], 3: ['XXW...d.'] },
        widths: { 1: [3.758, 3.758, 3.758, 3.137, 3.251, 3.792, 2.756, 2.756, 3.1] },
        sizes: { W: [2.812, 2.117, 2] },
        plant: [[9.163, 6.328, 2.2, 4, 1.06]],
      },
    ],
    // The former furniture showroom is vacant. A pale metal band runs
    // above the two tiers of glazing at the Coldhams Lane corner.
    // See w144399591 for the empty interior and the three lower walls.
    [
      'w144399591',
      'store',
      {
        front: 0,
        eaves: 9.2,
        ridge: 10.7,
        floors: 3,
        ground: 3.56,
        roof: 'gable',
        ridges: 'across',
        wall: 'zinc:#9c9e9c',
        base: 'brick:#836b5c',
        cover: 'zinc:#777a77',
        bands: [[7.14, 0.15, 'zinc:#686f74']],
        frame: '#414a4d',
        trim: '#465151',
        garageDoor: '#4c5857',
        door: '#475558',
        canopy: 'slab',
        walls: {
          0: ['......', 'XXXXXX', 'XXDXXX'],
          1: ['.s....s...', '.L..d.s..X'],
          2: ['......', '...XXX', '.GLXXd'],
          3: ['...........', 'XXX....ss..', 'XXX..s....d'],
        },
        sizes: { G: [3.169, 3.245, 1] },
      },
    ],
    [
      'w323466328',
      'store',
      {
        front: 0,
        eaves: 6.1,
        ridge: 6.1,
        parapet: 0.29,
        wall: 'zinc:#896044',
        cover: 'felt:#646867',
        head: 3.01,
        frame: '#373634',
        door: '#464139',
        trim: '#61534c',
        slab: '#535856',
        sizes: { W: [3.394, 2.762, 3] },
        displayWindows: { 1: 'clear', 3: 'clear' },
        walls: { 0: ['WWXDXW'], 1: ['WW..Ld'], 2: ['.G..s'], 3: ['.s..WW'] },
        plant: [[15, 17, 3.8, 2.45, 1.3]],
      },
    ],
    [
      'w449838883',
      'store',
      {
        front: 0,
        eaves: 5.3,
        ridge: 5.3,
        parapet: 0.37,
        wall: 'plank:#59483c',
        cover: 'felt:#676560',
        frame: '#302e2a',
        door: '#594033',
        trim: '#423832',
        slab: '#4b4136',
        head: 3.44,
        sizes: { W: [2.718, 3.15, 3], n: [3.04, 0.52, 5] },
        walls: { 0: ['WDWW.'], 1: ['n...s.L'], 2: ['d.sL.'], 3: ['.L..WWW'] },
        widths: { 0: [3.55, 1.84, 2.412, 2.596, 5.134], 1: [4.45, 3.52, 3.39, 3.42, 3.41, 3.44, 2.56] },
        displayWindows: { 1: 'clear', 3: 'clear' },
        clad: { 1: ['....bbb'] },
        finishes: { b: 'brick:#704836' },
        plant: [
          [5.5, 17.5, 4, 3.4, 1.35],
          [10.5, 17.5, 2.8, 2, 1],
        ],
      },
    ],
  ],
} satisfies StreetStudy
