import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Montague Road, west end: 2a to 10 on the south side and 5 to 9 on the north.
//
// Measured: eaves, ridges, depths, rear rooms and the front gables of 5 and 7,
// from the Environment Agency 1 m height survey flown on 11 December 2019.
// Seen from far off on 2 March 2013: the gables, ridge tiles, low bays and
// lichen of 5 and 7 (https://www.geograph.org.uk/photo/3353970).
// Estimates: every front from 2a to 10, that of 9, doors, hedges, posts and cars.
// 10 and 9 are halves of pairs. The other halves are not described yet.
type Extra = NonNullable<HomeChange['add']>[number]
/** Rooms behind the main roof: left, right, front and back, then eaves, ridge and shape. */
const room = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves: number,
  ridge = eaves,
  roof: 'shed' | 'gable' | 'lean' = 'shed'
): Extra => ({ at: [left, right, front, back], wing: ridge > eaves ? [eaves, ridge, roof] : eaves })

const red = 'brick:#8f4a38'
const buff = 'gault:#c0b28c'
const brown = 'gault:#a7977a'
const cream = 'render:#efece3'
const white = '#f0eee6'

export default {
  tarmac: true,
  footway: 2.6,
  homes: [
    // South side, Nos 10 to 2, from the viewer's left.
    {
      type: 'stoneBayVilla',
      wall: buff,
      stackWall: buff,
      rear: false,
      screen: true,
      homes: [
        [
          'w671736855',
          'L',
          {
            edge: 3,
            eaves: 6.4,
            ridge: 8.3,
            depth: 8,
            paint: '#2d3b34',
            add: [room(0, 3.6, 8, 12.5, 5.6, 7.1), room(0, 5.8, 12.5, 17.3, 2.9)],
          },
        ],
        [
          'w671736856',
          'R',
          {
            edge: 1,
            eaves: 6.8,
            ridge: 8.5,
            depth: 7,
            main: [0.8, 6.4],
            side: false,
            garden: 'privet',
            paint: '#5b2a25',
            add: [room(3, 6.4, 7, 13, 5.4, 8.2), room(0.8, 6.4, 13, 17.4, 3)],
          },
        ],
        [
          'w671736857',
          'L',
          {
            edge: 3,
            eaves: 6.8,
            ridge: 8.5,
            depth: 7,
            bay: { paint: white, base: cream, apron: cream },
            paint: '#24333f',
            add: [room(0, 3.3, 7, 13, 5.4, 8.2), room(0, 5.6, 13, 17.4, 2.9)],
          },
        ],
        [
          'w169445998',
          'L',
          {
            edge: 3,
            eaves: 6.6,
            ridge: 8.2,
            depth: 7.3,
            main: [0.9, 6.64],
            side: false,
            door: 1.9,
            garden: 'privet',
            paint: '#3d3a33',
            add: [room(1.8, 5, 7.3, 15, 5.5, 6, 'gable'), room(5, 6.6, 7.3, 13.5, 2.5, 3.4, 'lean')],
          },
        ],
        [
          'w169446003',
          'L',
          {
            edge: 3,
            eaves: 6.8,
            ridge: 8.5,
            depth: 7.6,
            main: [1, 6.44],
            side: false,
            door: 2,
            paint: '#38483c',
            add: [room(1, 4, 7.6, 14, 5.7, 6.1, 'gable')],
          },
        ],
      ],
    },
    // No. 2a, a narrow house with a flat roof in the gap beside No. 2.
    {
      type: 'infill',
      edge: 1,
      eaves: 5.9,
      ridge: 5.9,
      wall: 'gault:#bba885',
      stack: 'none',
      lower: [[0.66, 1.2, 2]],
      upperWindows: [[0.5, 1.5, 3]],
      garden: 'open',
      homes: [['w180612684', 'R', { paint: '#33393c' }]],
    },
    // North side, Nos 5 and 7 (seen far off in 2013), steep gables at the outer ends.
    {
      type: 'gabledVilla',
      edge: 5,
      eaves: 6.3,
      ridge: 8.45,
      depth: 9.8,
      wall: brown,
      stackWall: brown,
      cover: 'slate:#6d6c60',
      crested: true,
      crest: '#8f4a38',
      band: red,
      bandAt: [3.4],
      roof: 'hip',
      screen: true,
      bay: {
        storeys: 1,
        wide: 2.5,
        out: 0.75,
        paint: white,
        moulded: false,
        pier: 0,
        lights: 3,
        top: 'hip',
        base: brown,
      },
      homes: [
        [
          'w671736905',
          'R',
          {
            bay: { at: 0.67 },
            gables: [{ at: 0.67, wide: 4.2, low: 5.6, top: 8.36, wall: brown, window: [0.8, 1, 1] }],
            upperWindows: [
              [0.17, 0.8, 1],
              [0.67, 1.7, 2],
            ],
            garden: 'privet',
            paint: '#2f3e48',
            rear: [3, 4.3, 'shed'],
          },
        ],
        [
          'w671736904',
          'L',
          {
            bay: { at: 0.67 },
            gables: [{ at: 0.67, wide: 4.2, low: 5.6, top: 8.36, wall: brown, window: [0.8, 1, 1] }],
            upperWindows: [
              [0.17, 0.8, 1],
              [0.67, 1.7, 2],
            ],
            garden: 'privet',
            paint: '#4f2a26',
            rear: [3.2, 4.6, 'shed'],
          },
        ],
      ],
    },
    // No. 9, half of a pair.
    {
      type: 'battlementVilla',
      edge: 3,
      eaves: 6.3,
      ridge: 8.4,
      depth: 8.5,
      wall: buff,
      stackWall: buff,
      screen: true,
      homes: [
        [
          'w671736902',
          'R',
          {
            paint: '#32433b',
            rear: false,
            add: [room(3, 5.4, 8.5, 12.5, 5.5, 6), room(3, 5.4, 12.5, 15.5, 3.2)],
          },
        ],
      ],
    },
  ],
  posts: [
    [0, 1, 38.6, 'lamp'],
    [0, -1, 72.5, 'pole'],
    [0, 1, 104.5, 'lamp'],
  ],
  parking: [
    [0, 27.6, -1.9, 4],
    [0, 48.2, -1.91, 1],
    [0, 63.5, -1.89, 6],
    [0, 79.5, -1.9, 2],
    [0, 91.4, -1.9, 3],
  ],
} satisfies StreetStudy
