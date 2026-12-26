import type { StreetStudy } from '../streetStudies'

// The small court opposite Green Court. The two long sides face the
// access lane. The house on the west side returns along High Street.
// The narrow fronts are hard up against the lane. OSM gables and the
// EA composite give shallow ridges. The back house has no height sample,
// so it follows the others. Fenestration, finishes and thresholds estimated.
const stock = 'gault:#bfa377'
const brown = 'concrete:#625144'
export default {
  homes: [
    {
      type: 'infill',
      wall: stock,
      cover: brown,
      frame: '#ebe7dc',
      glazing: 'top',
      gutter: '#433f3a',
      garden: 'paved',
      drive: 'none',
      bins: false,
      porch: 'recess',
      homes: [
        [
          'w131311062',
          'C',
          {
            edge: 4,
            road: 'w58535225',
            eaves: 5.2,
            ridge: 6.9,
            // The court corner has only 2.68 m between the mapped
            // outline and the kerb at the playable edge. Allow 0.68 m
            // for the roof overhang and recess on the High Street side.
            // Keep the return on its mapped garden line.
            setBack: 0.68,
            depth: 6.79,
            add: [{ at: [0, 4.96, 6.79, 14.52], wing: [4.93, 6.42, 'gable'] }],
            lower: [
              [0.23, 2.39, 3],
              [0.77, 2.33, 3],
            ],
            upperWindows: [
              [0.2, 2.26, 3],
              [0.46, 1.18, 2],
              [0.73, 2.36, 3],
            ],
            paint: '#4c5748',
            walls: {
              left: {
                lower: [[0.42, 1.68, 2]],
                upper: [
                  [0.42, 1.51, 2],
                  [0.76, 0.94, 1],
                ],
              },
            },
            garden: 'open',
            paving: 'flags',
          },
        ],
        [
          'w131311040',
          'L',
          {
            edge: 3,
            eaves: 5.5,
            ridge: 6.9,
            roof: 'hip',
            paint: '#4f514b',
            door: 3.36,
            lower: [
              [0.1, 1.19, 2],
              [0.57, 2.61, 3],
              [0.86, 1.52, 2],
            ],
            upperWindows: [
              [0.19, 2.2, 3],
              [0.53, 1.81, 3],
              [0.8, 2.1, 3],
            ],
          },
        ],
        [
          'w131311048',
          'L',
          {
            edge: 3,
            eaves: 5.6,
            ridge: 7.2,
            garden: 'open',
            paving: 'flags',
            plot: 2.12,
            paint: '#34504e',
            door: 2.17,
            lower: [
              [0.43, 2.27, 3],
              [0.72, 1.35, 2],
              [0.89, 0.94, 1],
            ],
            upperWindows: [
              [0.17, 2.27, 3],
              [0.53, 2.36, 3],
              [0.86, 1.88, 3],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Inner elbow of the lane with a low link to the rear gable.
    [
      'w131311050',
      'councilFlats',
      {
        front: 5,
        floors: 2,
        eaves: 5.52,
        ridge: 7.13,
        wall: stock,
        cover: brown,
        frame: '#eeeae1',
        glazing: 'top',
        gutter: '#49443f',
        trim: '#e4dfd1',
        canopy: 'none',
        door: '#4e5a51',
        bars: [
          { at: [-5.32, 2.36, 3.66, 13.43], ridges: 'across' },
          { at: [-0.24, 8.98, -0.58, 5.41], ridges: 'along' },
          { at: [4.94, 8.96, -4.22, 0.02], eaves: 2.78, ridge: 3.74, ridges: 'across' },
          { at: [-5.3, 1.6, -0.19, 5.33], eaves: 2.78, ridge: 3.99, roof: 'hip' },
        ],
        walls: {
          5: ['nw', 'dw'],
          4: ['W'],
          3: ['.w.'],
          2: ['Ww'],
          1: ['nw'],
          0: ['wW'],
          6: ['.'],
          7: ['G'],
          8: ['.s.'],
        },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
