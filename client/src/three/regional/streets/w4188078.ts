import type { StreetStudy } from '../streetStudies'

// Newmarket Road at Abbey Street. Heights and setbacks from the EA 2022
// composite and mapped rings at 774e0cc2a. Façade layouts, rear wings,
// glazing patterns, finishes and rooftop equipment are estimates.
// Business names and temporary signs intentionally omitted.
export default {
  blocks: [
    // Delivery doors to Harvest Way, public entrance on Newmarket Road
    // beside Nidus House. The access plan dated 2021 gives both sides.
    // https://www.crtech.co.uk/pages/about-CRT/how-to-find-CRT.pdf
    [
      'w104337856',
      'councilFlats',
      {
        front: 12,
        floors: 2,
        eaves: 5.6,
        ridge: 6.5,
        ground: 3.05,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#b9a482',
        frame: '#52636c',
        cover: 'zinc:#7a8281',
        garageDoor: '#607781',
        usual: ['.'],
        canopy: 'slab',
        walls: { 12: ['WWgWWW', 'WWDWW.'], 6: ['..ss.', 'GLG.d'], 7: ['.sss.'], 4: ['ss.'], 9: ['.s.'] },
        sizes: { W: [2.53, 1.46, 3], G: [3.04, 2.73, 0] },
        bands: [
          [2.86, 0.22, 'board:#4d6578'],
          [5.24, 0.32, 'board:#4a6676'],
        ],
        bars: [
          { at: [0, 18.26, -0.01, 10.53] },
          { at: [3.4, 13, 6.6, 16.01], ridges: 'across', ridge: 6.29 },
          { at: [5.04, 15.64, 15.23, 31.31], ridges: 'across' },
          { at: [15.46, 22.86, 24.69, 31.31], roof: 'flat', ridge: 5.6 },
        ],
      },
    ],
    // Casey’s Yard, 141 Newmarket Road. Painted brick, broad west gable,
    // a dormer set back into the lower east roof, and a full hipped hood.
    // EA eaves and ridge for the tall range. The lower heights, roof
    // junction, obscured entrance and rear are estimates. Retain the
    // shared entrance at 3/8 of edge 0. See places/caseysYard for the gates.
    // Mr Ignavy, 27 Oct 2020 https://www.geograph.org.uk/photo/6660596
    // N Chadwick, 16 Feb 2015 https://www.geograph.org.uk/photo/4372868
    [
      'w171906799',
      'courtFlats',
      {
        front: 0,
        eaves: 7.3,
        ridge: 9.9,
        floors: 2,
        ground: 3.02,
        storey: 2.92,
        roof: 'gable',
        gablePosts: false,
        wall: 'painted:#d1c7b3',
        frame: '#f0efeb',
        door: '#36413d',
        canopy: 'none',
        glazing: 'top',
        bands: [],
        lintel: 'painted:#ccc2b0',
        cover: 'slate:#423e3c',
        sill: '#e5e1d6',
        usual: ['w.'],
        sizes: { w: [1.4, 1.5, 2], n: [0.72, 1.5, 1], s: [1.02, 1.13, 2], W: [2.3, 1.78, 3] },
        head: 2.45,
        bars: [
          { edge: 0, deep: 10.12, eaves: 6.38, ridge: 8.98, ridges: 'along' },
          { at: [0, 6.98, 0, 10.12], ridges: 'across', ridge: 9.9 },
          { edge: 4, deep: 6.58, ridge: 8.62, ridges: 'across' },
        ],
        widths: { 0: [5, 14, 10, 4, 11, 15, 5] },
        walls: { 0: ['.ss....', '.wn.nw.', '.WD.WW.'], 2: ['ww', 'wd'], 7: ['s.w'] },
        recesses: { 0: { deep: 0.17, sill: 0.1 } },
        stacks: [[4.39, 3.42, 1]],
        stackWall: 'gault:#70604d',
        add: [
          {
            at: [8.59, 12.06, 0.77, 5.1],
            above: 6.63,
            eaves: 8.18,
            ridge: 9.42,
            roof: 'gable',
            ridges: 'across',
            overhang: 0.2,
            trim: '#766961',
            walls: { 0: ['w'] },
            sizes: { w: [1.58, 1.45, 2] },
            head: 1.72,
          },
          {
            at: [0.57, 12.19, -1.12, 1.12],
            above: 2.72,
            eaves: 2.91,
            ridge: 3.69,
            roof: 'hip',
            ridges: 'along',
            street: ['.'],
            wall: 'board:#46403b',
            cover: 'slate:#353234',
            trim: '#514642',
            overhang: 0.06,
          },
        ],
      },
    ],
    // Cambridge City Council, Suburbs and Approaches, Newmarket Road,
    // pp 28–30 (2011). Exact date of the replacement doors unknown.
    // https://greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
    // The first pair east of the pub, probably nos 114–116. The local
    // interest description records two storeys and a shared stack c.1820,
    // plus later glazed doors above the yard. Use two high storeys here
    // despite the three-storey map tag. The next pair has three.
    // https://democracy.cambridge.gov.uk/documents/s6071/Newmarket%20Road%20Study%20Appendix%202.pdf#page=20
    [
      'w1304923105',
      'courtFlats',
      {
        front: 2,
        eaves: 7.29,
        ridge: 9.65,
        floors: 2,
        ground: 3.74,
        head: 2.68,
        wall: 'gault:#b2a17e',
        frame: '#dfdccf',
        lintel: 'gault:#a18b6c',
        sill: '#d4cbbd',
        cover: 'slate:#5f6165',
        glazing: 'bars',
        bands: [],
        canopy: 'none',
        door: '#3c4a42',
        walls: { 2: ['.ww.', 'dwwd'], 0: ['JJ', 'ww'] },
        usual: ['.'],
        stacks: [[3.43, 4.27, 4]],
        widths: { 2: [1.34, 2.07, 2.07, 1.34] },
        sizes: { w: [1.34, 1.92, 2] },
      },
    ],
    [
      'w104337850',
      'courtFlats',
      {
        front: 2,
        eaves: 8.16,
        ridge: 9.93,
        floors: 3,
        ground: 2.96,
        wall: 'painted:#e6ddcd',
        frame: '#f3eee6',
        lintel: 'render:#d1bda7',
        cover: 'slate:#636364',
        glazing: 'bars',
        bands: [[2.79, 0.14, 'render:#cfbfa9']],
        walls: { 2: ['www', 'wdw'], 0: ['www', 'wsw'] },
        usual: ['.'],
        canopy: 'none',
        door: '#383d49',
        stacks: [
          [0.46, 4.24, 3],
          [8.15, 4.24, 4],
        ],
        stackWall: 'gault:#b8a581',
      },
    ],
    [
      'w104337854',
      'store',
      {
        front: 2,
        eaves: 2.86,
        ridge: 3.78,
        roof: 'gable',
        ridges: 'along',
        cover: 'concrete:#67605a',
        wall: 'gault:#a99578',
        garageDoor: '#455756',
        walls: { 2: ['GG'], 0: ['.s.'], 3: ['sL'] },
      },
    ],

    // Office replacing the Five Bells. The city workspace study p 74
    // shows the slate dormers, light brick, grey end and glazed stair.
    // https://www.cambridge.gov.uk/media/9752/greater-cambridge-creative-business-and-cultural-production-workplace-study.pdf#page=74
    [
      'w977107197',
      'studentRooms',
      {
        front: 8,
        eaves: 11.2,
        ridge: 15,
        ground: 4.02,
        floors: 3,
        parapet: 0,
        wall: 'gault:#b49878',
        cover: 'slate:#51575e',
        panel: 'zinc:#4d5259',
        frame: '#353d42',
        roof: 'mansard',
        knee: [2.85, 1.27],
        dormers: [4.03, 1.45, 1.62],
        dormerWall: 'zinc:#545a63',
        usual: ['w.', '..'],
        walls: {
          8: ['XPPPPgWWWWW', 'XXXXXDXXDXX'],
          7: ['PPPF', 'XPLL'],
          4: ['WXXXW', 'L...L'],
          5: ['wggP', 'wD.L'],
        },
        clad: { 8: ['.....aaabbb', '.....aaa...'] },
        finishes: { a: 'gault:#b69e80', b: 'zinc:#51575e' },
        sizes: { W: [1.64, 1.97, 2], P: [1.46, 2.12, 1] },
        canopy: 'none',
        bars: [
          { at: [-0.04, 35.05, -0.05, 15.79] },
          { at: [2.68, 31.86, 14.74, 29.49], roof: 'flat', eaves: 11.2, ridge: 11.2 },
        ],
      },
    ],

    // L on Abbey Street corner. Metal-clad setback follows the two wings.
    [
      'w444401394',
      'boxFlats',
      {
        front: 4,
        eaves: 10.5,
        ridge: 10.5,
        floors: 3,
        ground: 3.92,
        wall: 'gault:#c5b18c',
        base: 'brick:#946950',
        frame: '#545b5e',
        door: '#3b4346',
        walls: { 4: ['FWJgFWJ', 'XXXDXXX'], 5: ['JWwFJw', 'XXXDww'], 0: ['BwwJ', 'Ww.L'] },
        top: { back: 1.54, high: 3.1, wall: 'zinc:#686d70', usual: ['Fw'] },
        rail: 'glass',
        balcony: [1.27],
        canopy: 'none',
      },
    ],

    // Beacon Rise. The sales photograph shows orange horizontal boards,
    // long pale panels and the communal door below a projecting canopy.
    // https://alto-live.s3.amazonaws.com/f9K3ToAXQleAQ29SV9AeSrFLnMI/iCydPbaGOnsu7zFGBgDa8wN9F88/Brochure/%5B0%5D/DNcfrckwz0mgFx77u7OsnQ.pdf
    // Repeat the three end faces separately along Harvest Way. Keep the
    // access recesses between them open to the back wall of the range.
    [
      'w463686030',
      'cityFlats',
      {
        front: 12,
        eaves: 11.5,
        ridge: 11.5,
        floors: 4,
        ground: 3.02,
        parapet: 0.36,
        wall: 'gault:#c8ac7e',
        panel: 'board:#b16039',
        frame: '#474545',
        door: '#41474a',
        finishes: { a: 'board:#ad5732', b: 'render:#eadcc3' },
        usual: ['wFw'],
        pitch: 3.6,
        walls: {
          2: ['JwW', 'wLw'],
          6: ['JwWwJw', 'wwDwwL'],
          10: ['wJwWJw', 'wwLwDw'],
          12: ['FJwFPwJFwFFPFwJgFF', 'FwWFwwWwWwWFwWwDXX'],
          14: ['wJwFFw', 'wWwFXD'],
          15: ['.Fw.'],
          4: ['wFgw', 'wLDw'],
          8: ['wggw', 'wDLw'],
        },
        clad: {
          12: ['.aaa.bb..aaa.bb...', '..................'],
          14: ['bb..aa', '......'],
          6: ['..bb..', '......'],
          10: ['.aa...', '......'],
        },
        top: { back: 1.02, high: 3.1, wall: 'render:#eadac1', usual: ['wFF'], keep: [2, 6, 10] },
        bands: [[2.85, 0.13, 'render:#d9c6a7']],
        rail: 'glass',
        slab: '#8c8882',
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
