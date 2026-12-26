import type { StreetStudy } from '../streetStudies'

// Lovers Walk. The 2020 De Freville appraisal §§5.77–78 places
// rear access here and a filling station across Elizabeth Way.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Keep the narrow track clear on both sides. Workshop doors and the
// small loft lights are inferred. The Dec 2026 map assigns zero levels
// to two short ends, but the east one has a 5.5 m EA 2022 ridge.
export default {
  blocks: [
    [
      'w191206701',
      'store',
      {
        front: 14,
        eaves: 3.16,
        ridge: 4.56,
        roof: 'hip',
        bars: [
          { at: [-0.46, 12.88, 0, 5.44] },
          { edge: 2, deep: 8.44, more: [5.98, 0.49], ridge: 4.47 },
          { edge: 4, deep: 9.81, more: [0.12, 0.58], ridge: 4.33 },
        ],
        wall: 'brick:#946e58',
        cover: 'concrete:#6b6157',
        frame: '#dad4c4',
        garageDoor: '#60665b',
        walls: { 0: ['s.w'], 2: ['ws'], 4: ['d.'], 8: ['s'], 10: ['ws'], 12: ['..ss.'], 14: ['GGwn'] },
      },
    ],
    [
      'w191206700',
      'store',
      {
        front: 3,
        eaves: 3.3,
        ridge: 4.86,
        roof: 'gable',
        ridges: 'across',
        wall: 'gault:#b39f79',
        cover: 'slate:#656769',
        frame: '#e4ded3',
        door: '#455850',
        walls: { 3: ['wd'] },
      },
    ],
    [
      'w191206698',
      'store',
      {
        front: 3,
        eaves: 4.1,
        ridge: 5.5,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#a5785e',
        cover: 'slate:#666a6d',
        door: '#3d4654',
        roofLights: 4,
        walls: { 0: ['.s.n'], 3: ['W.d'] },
      },
    ],
    [
      'w191206699',
      'store',
      {
        front: 0,
        eaves: 2.71,
        ridge: 3.53,
        roof: 'lean',
        wall: 'plank:#726152',
        cover: 'felt:#4f5150',
        garageDoor: '#7e8b83',
        walls: { 0: ['GGsL'] },
      },
    ],
    // Long return at the east end. Mapped as one level across all wings.
    // Use the measured taller section at Elizabeth Way and step down the
    // two returns to single-storey shed roofs. Heights away from it uncertain.
    [
      'w170216481',
      'store',
      {
        front: 5,
        eaves: 6.2,
        ridge: 8.7,
        floors: 2,
        roof: 'gable',
        wall: 'gault:#af9a70',
        cover: 'slate:#575c63',
        lintel: 'brick:#90533e',
        frame: '#ebe6da',
        door: '#3d4941',
        garageDoor: '#505e59',
        bars: [
          { edge: 5, deep: 9.18, more: [1.88, 0.04] },
          { edge: 8, deep: 11.15, roof: 'hip', eaves: 3.1, ridge: 4.71 },
          { edge: 14, deep: 8.61, more: [0.18, 0.18], roof: 'gable', eaves: 3.2, ridge: 4.56 },
          { edge: 3, deep: 6.1, roof: 'lean', eaves: 3.03, ridge: 3.94 },
          { edge: 12, deep: 5.1, more: [0.12, 0.35], roof: 'lean', eaves: 3.17, ridge: 4.06 },
        ],
        walls: {
          3: ['.ss.w', 'GGGdw'],
          5: ['wnwwnwwnw', 'wdwwdwwdw'],
          6: ['w.n'],
          8: ['.ns..s'],
          9: ['w.s'],
          10: ['sn'],
          12: ['.s.'],
          14: ['.n..n.'],
          15: ['Lw'],
          16: ['wdG'],
        },
        stacks: [
          [5.4, 4.06, 4],
          [15, 4.06, 4],
          [24.6, 4.06, 4],
        ],
      },
    ],
  ],
} satisfies StreetStudy
