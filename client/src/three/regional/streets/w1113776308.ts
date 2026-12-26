import type { StreetStudy } from '../streetStudies'

// West and east sides of the lane behind 36 Storey's Way. OSM on b4224293,
// EA 2022 roof fit 3.1 m flat and 4.6/6.8 m pitched. The December 2025
// historical survey identifies the former Poultry Institute cottages.
// https://docs.planning.org.uk/20251223/179/T7D9S1DXHQ200/zc9acmmp5izmk11b.pdf#page=13
// Low eaves and a continuous roof over the pair are inferred. Bays, sheds,
// frames, workshop doors and stacks are estimates. No current use assumed.
export default {
  blocks: [
    [
      'w137226449',
      'store',
      {
        front: 6,
        wall: 'gault:#b79e79',
        eaves: 3.1,
        frame: '#435246',
        cover: 'felt:#716e66',
        walls: { 2: ['d.'], 4: ['s'], 6: ['wDw'], 7: ['ss'], 8: ['WwWw'], 9: ['wWwW'], 10: ['WwW'] },
        head: 2.54,
      },
    ],
    [
      'w148248206',
      'councilFlats',
      {
        front: 4,
        floors: 2,
        eaves: 4.6,
        ridge: 6.8,
        head: 2.03,
        roof: 'gable',
        ridges: 'along',
        cover: 'plain:#8d5840',
        wall: 'render:#d7ceb4',
        stackWall: 'brick:#9b6753',
        frame: '#f1ecdf',
        door: '#4b5556',
        canopy: 'hood',
        paths: false,
        glazing: 'bars',
        stacks: [
          [3.2, 4.14, 2],
          [14.7, 4.14, 2],
        ],
        sizes: { w: [1.25, 1.3, 2] },
        walls: { 0: ['ww'], 2: ['wWww'], 3: ['.s.'], 4: ['wwwwww', 'wdwwdw'], 5: ['s.w'] },
      },
    ],
  ],
} satisfies StreetStudy
