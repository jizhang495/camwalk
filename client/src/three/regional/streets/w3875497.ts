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
    // Long rear unit and the shorter gabled shed abutting it. The shared
    // party edge is blank. Windows and deliveries look into the yard.
    [
      'w171931881',
      'store',
      {
        front: 1,
        eaves: 5.1,
        ridge: 5.1,
        wall: 'brick:#865746',
        cover: 'felt:#696e6d',
        bands: [[4.26, 1.37, 'zinc:#868c8a']],
        parapet: 0.28,
        head: 3.22,
        garageDoor: '#59605f',
        door: '#425352',
        frame: '#414745',
        walls: { 1: ['.Gd..s.s..G'], 2: ['.ss.'], 3: ['.W..s.s..d.'] },
        plant: [[31, 11, 4.25, 2.2, 1.15]],
      },
    ],
    [
      'w171931869',
      'store',
      {
        front: 6,
        eaves: 4.8,
        ridge: 6,
        roof: 'gable',
        ridges: 'across',
        bars: [{ at: [-0.25, 16.6, -0.22, 20.9] }],
        cover: 'zinc:#777c7f',
        wall: 'brick:#a66f52',
        frame: '#374044',
        trim: '#484949',
        head: 3.04,
        bands: [[4.1, 1.05, 'zinc:#8c9698']],
        garageDoor: '#444e51',
        walls: { 6: ['G.Wd'], 2: ['s..s.'], 3: ['W.XW'] },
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
    // South row. Shop entrances face the car park. More restrained walls
    // with loading shutters, vents and high lights on the service side.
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
        wall: 'zinc:#959896',
        base: 'brick:#986548',
        cover: 'zinc:#777a77',
        bands: [
          [3.42, 0.22, 'zinc:#525859'],
          [8.2, 1.62, 'zinc:#464c4d'],
        ],
        frame: '#414a4d',
        trim: '#465151',
        garageDoor: '#4c5857',
        door: '#475558',
        canopy: 'slab',
        walls: {
          0: ['..WW..', 'WXWWXW', 'XXDXXX'],
          1: ['.s....s...', '.L..d.s..X'],
          2: ['..ss..', '.G.L.d'],
          3: ['.ss....ss..', 'XXX..s....d'],
        },
        clad: { 0: ['..aa..', '..aa..', '......'] },
        finishes: { a: 'zinc:#646d6e' },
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
