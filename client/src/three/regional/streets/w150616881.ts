import type { StreetStudy } from '../streetStudies'

// The parallel footway on the inner side of Norfolk Street. Facing north
// from the grass path the entrances are barely 1.5–1.8 m from its axis.
// Keep the thresholds tight to the brick wall. All eleven outlines are
// single narrow dwellings, with no room for parking between door and path.
// EA gives a lower roof here than on Staffordshire Street. The window
// rhythm, varied infill below the upper lights and pairings are estimates.
export default {
  homes: [
    {
      type: 'steppedRow',
      edge: 0,
      eaves: 4.93,
      ridge: 6.56,
      depth: 8.13,
      wall: 'gault:#b69c74',
      cover: 'concrete:#574e47',
      panels: 'board:#776854',
      drive: 'none',
      porch: 'none',
      garden: 'paved',
      gutter: '#393737',
      overhang: 0.14,
      lower: [[0.68, 1.49, 2]],
      upperWindows: [
        [0.21, 0.78, 1],
        [0.68, 1.65, 2],
      ],
      heads: [2.09, 4.47],
      tall: [1.22, 1.19],
      homes: [
        ['w886346807', 'L', { paint: '#365177' }],
        ['w886346808', 'R', { paint: '#594c3f' }],
        ['w886346809', 'L', { paint: '#394d3f', panels: 'board:#e1dbcd' }],
        ['w886346810', 'R', { paint: '#813b3a' }],
        ['w886346811', 'L', { paint: '#ece6d9', doorStyle: 'tall' }],
        ['w886346812', 'R', { paint: '#2c435c', panels: 'board:#534c46' }],
        ['w886346813', 'L', { paint: '#4f605d' }],
        ['w886346814', 'R', { paint: '#7e5138' }],
        ['w886346815', 'L', { paint: '#364456', panels: 'board:#dcd8ce' }],
        ['w886346816', 'R', { paint: '#584037' }],
        ['w886346817', 'L', { paint: '#2d4b46' }],
      ],
    },
  ],
} satisfies StreetStudy
