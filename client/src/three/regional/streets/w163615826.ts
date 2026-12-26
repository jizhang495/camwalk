import type { StreetStudy } from '../streetStudies'

// University hall behind the Cripps Court site. EA composite for the
// ridge and lengthwise span. The lower return is inferred from the plan.
// Store doors, clerestories and use of the detached hut are estimates.
export default {
  blocks: [
    [
      'w163615823',
      'store',
      {
        front: 3,
        eaves: 3.4,
        ridge: 8.4,
        roof: 'gable',
        bars: [{ at: [0, 36.7, 0, 17.1] }, { at: [-9.25, 0.8, -0.53, 9.53], roof: 'hip', ridge: 5.7 }],
        cover: 'slate:#575459',
        wall: 'brick:#a77556',
        frame: '#ece3d3',
        walls: { 3: ['wDwwwwwwwwDw'], 4: ['.ss.'], 5: ['.s.s.s.s.s.'], 8: ['wdw'], 9: ['ww'] },
        piers: 0.12,
        canopy: 'slab',
        door: '#3b5556',
        paths: false,
      },
    ],
    [
      'w1298162136',
      'store',
      {
        front: 1,
        eaves: 2.63,
        ridge: 3.29,
        roof: 'gable',
        cover: 'plain:#704f44',
        wall: 'brick:#91634f',
        walls: { 1: ['L'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
