import type { StreetStudy } from '../streetStudies'

// Lovers Walk and Midsummer Meadows. OSM at 774e0cc2a gives five
// storeys at Bridgacre and seven at Mayflower House. The 2022 EA
// composite includes roof equipment in its upper returns. Keep both
// residential blocks off the public destination list.
//
// Bridgacre, 24 November 2011, 11/0700/FUL §§1.2, 2.3–4, 8.8:
// buff brick, glazed south stair, north plant, zinc fifth floor and
// raised central roof. The fifth floor is mapped. Its detailing follows
// the proposal, with the clerestory simplified to the raised spine.
// https://democracy.cambridge.gov.uk/documents/s8143/11-0700-FUL.pdf
// Mayflower, existing elevations on pp. 4–7, 4 September 2024:
// grouped white windows, narrow western lights and a blind east return.
// https://democracy.cambridge.gov.uk/documents/b18254/4%20Sep%20Plan%20Committee%20Plans%20Pack%2004th-Sep-2024%2010.00%20Planning.pdf?T=9#page=4
// Window counts, plant dimensions, tints and door positions estimated.
// The two lower volumes backing onto the track are unlabelled. The
// De Freville appraisal (2020), Lovers’ Walk, records garages and
// garden studios here. Estimate one storey with room for vehicle doors.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
export default {
  blocks: [
    [
      'w170216469',
      'councilFlats',
      {
        front: 7,
        floors: 5,
        roof: 'gable',
        eaves: 13.7,
        ridge: 14.25,
        storey: 2.72,
        overhang: 0.13,
        wall: 'gault:#c1a878',
        upper: 'zinc:#858f92',
        cover: 'zinc:#768183',
        trim: '#606c70',
        bands: [[10.42, 0.42, 'render:#c3c1b7']],
        bars: [
          { at: [-0.25, 17, -0.25, 34], ridges: 'across' },
          { at: [6.6, 9.8, 0.8, 31], roof: 'flat', eaves: 15.45, ridge: 15.45 },
          { at: [3, 12.45, 30.9, 36.35], roof: 'flat', eaves: 15.45, ridge: 15.45 },
        ],
        plant: [[7.6, 33.6, 2.75, 2.3, 0.48]],
        solar: 10,
        sizes: { W: [2.05, 1.32, 3], w: [1.65, 1.24, 2], n: [0.84, 1.23, 1] },
        walls: {
          7: ['wngnw', 'wWgWw', 'wWDWw'],
          0: ['wWwWwWwWw', 'WwWWwWWwW', 'WwWWwWWwW'],
          6: ['WwWwWwWwW', 'WwWWwWWwW', 'WwWWwWWwW'],
          1: ['n'],
          3: ['s.s'],
          5: ['s'],
        },
        usual: ['.'],
        canopy: 'slab',
        slab: '#767d7c',
        door: '#486366',
      },
    ],
    [
      'w170216479',
      'councilFlats',
      {
        front: 7,
        floors: 7,
        roof: 'flat',
        eaves: 18,
        ridge: 18,
        parapet: 0.32,
        cover: 'felt:#676964',
        wall: 'brick:#9d795d',
        frame: '#e4e3dc',
        trim: '#c4c0af',
        overhang: 0.06,
        sizes: { w: [1.46, 1.32, 2], n: [0.84, 1.35, 1], s: [0.85, 0.92, 1] },
        walls: {
          7: ['s.wwwwwwwwwwwwn', 'D.wwwwwwwwwwwwn'],
          5: ['nwwwwwwwwwwww..'],
          6: ['.n.w.n.'],
        },
        widths: {
          7: [1.65, 0.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.82],
          5: [0.82, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.7, 1.65],
        },
        usual: ['.'],
        clad: { 0: ['a'], 2: ['b'], 4: ['a'], 6: ['...a...'] },
        finishes: { a: 'brick:#554a40', b: 'brick:#86684f' },
        plant: [
          [3.9, 9.2, 4.8, 4.7, 2.65],
          [9.8, 8.1, 2.75, 2.1, 1.3],
          [17.1, 8.65, 7, 5.9, 2.85],
          [25.8, 10, 3.2, 3, 1.85],
          [31.7, 9.3, 3.3, 5.6, 2.3],
        ],
        canopy: 'slab',
        slab: '#534c44',
        door: '#423f39',
      },
    ],
    [
      'w170216403',
      'store',
      {
        front: 1,
        roof: 'flat',
        eaves: 2.57,
        wall: 'gault:#bfa77f',
        cover: 'felt:#656361',
        garageDoor: '#535f60',
        walls: { 1: ['GG'], 5: ['Gs'] },
      },
    ],
    [
      'w170216413',
      'store',
      {
        front: 3,
        eaves: 2.48,
        ridge: 3.25,
        roof: 'gable',
        cover: 'slate:#5a5a5b',
        wall: 'plank:#746452',
        walls: { 3: ['LsG'], 1: ['s.s'] },
        garageDoor: '#454e47',
      },
    ],
  ],
} satisfies StreetStudy
