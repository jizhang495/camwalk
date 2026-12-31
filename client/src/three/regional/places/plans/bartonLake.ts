import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, type Quad, type Yard } from '../../yardPlan'

// Three frontages on the south side of Barton Road w55216748. Keep the
// yards in the frames of the surveyed houses, with D into each site.
type Front = (u: number, d: number) => Vec2
const frame =
  (a: Vec2, b: Vec2): Front =>
  (u, d) =>
    offset([a, b], u, -d)
const at95 = frame([-1335.4, 682.8], [-1354.9, 677])
const at89 = frame([-1262.4, 699.7], [-1272.4, 696.4])
const at91 = frame([-1292.1, 691.7], [-1304.2, 688.2])
const at93 = frame([-1310.5, 683], [-1327.2, 677.7])
const next = frame([-1277, 692.6], [-1290.5, 689.4])
const plot = (at: Front, l: number, r: number, d: number, b: number): Quad => [
  at(l, d),
  at(r, d),
  at(r, b),
  at(l, b),
]
const buff = 'gault:#d5ba91',
  red = 'brick:#a25845'
const blue = '#253d6b'

// 95 as completed, with a planted central strip and brick pier by the
// drive. https://www.cambridge2000.com/cambridge2000/html/2020/P52720045.html
// The little wall in front of 89 sits back from the mapped footway.
// https://www.nparchitects.co.uk/portfolios/89-barton-road-single-dwelling/
export const courts: Yard = {
  paving: [
    // The two flat-roofed garages are beside the houses. Their drives
    // meet the path on the south side of the road.
    { ring: plot(at91, -0.13, 2.79, -7.91, 0.04), finish: 'aggregate:#c4ac89' },
    { ring: plot(at93, 0.93, 4.34, -6.29, 0.03), finish: 'asphalt:#837c72' },
    {
      ring: [
        at95(2.58, -14.92),
        at95(21.63, -15.21),
        at95(21.63, 0),
        at95(0, 0),
        at95(0, -3.33),
        at95(2.58, -3.33),
      ],
      finish: 'flags:#b5aaa0',
    },
    { ring: plot(at95, 5.75, 16.19, -14.7, -12.11), finish: 'matte:#65513f', y: -0.019 },
    { ring: plot(at89, -0.28, 14.8, -5.81, 0.1), finish: 'flags:#b5b0a6' },
    { ring: plot(at89, 6.03, 13.36, 15.57, 18.74), finish: 'flags:#bca98b' },
    { ring: plot(next, -0.41, 5.8, -4.23, 0), finish: 'asphalt:#867971' },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at91(3.37, -6.43), at91(8.21, -6.86)],
      height: 0.89,
      depth: 0.63,
      tint: '#536537',
    },
    {
      kind: 'leaves',
      line: [at93(5.32, -4.96), at93(9.92, -5.31)],
      height: 0.84,
      depth: 0.79,
      tint: '#586a38',
    },
    {
      kind: 'leaves',
      line: [at95(5.92, -14.19), at95(16.26, -14.35)],
      depth: 0.72,
      height: 0.57,
      tint: '#536535',
    },
    {
      kind: 'wall',
      line: [at95(16.86, -14.57), at95(16.86, -13.96)],
      height: 0.82,
      depth: 0.64,
      tint: buff,
      coping: 'stone:#d6c2a1',
    },
    {
      kind: 'wall',
      line: [at95(0.2, -0.15), at95(0.2, -1.35), at95(7.81, -1.35), at95(7.81, -0.13)],
      height: 0.57,
      tint: buff,
      coping: 'stone:#d2bda3',
    },
    {
      kind: 'wall',
      line: [at95(12.48, -0.14), at95(12.48, -1.35), at95(20.18, -1.35), at95(20.18, -0.14)],
      height: 0.57,
      tint: buff,
      coping: 'stone:#d2bda3',
    },
    {
      kind: 'wall',
      line: [at89(2.31, -4.93), at89(7.36, -5.12)],
      height: 0.65,
      depth: 0.31,
      tint: red,
      coping: 'brick:#774c3e',
    },
    {
      kind: 'wall',
      line: [at89(14.61, -5.48), at89(14.61, 0.6)],
      height: 0.81,
      depth: 0.26,
      tint: red,
      coping: 'brick:#824d43',
    },
    { kind: 'board', line: [at89(-0.83, 2.27), at89(0, 2.25)], height: 1.76, tint: '#4a3831' },
    {
      kind: 'leaves',
      line: [next(6.17, -3.66), next(13.61, -4.43)],
      height: 1.16,
      depth: 0.85,
      tint: '#516337',
    },
  ],
  shrubs: [
    ...[1.25, 2.18, 3.13, 4.02, 5.39, 6.26, 7.06, 13.57, 14.39, 15.29, 16.24, 17.47, 18.36, 19.53].map(
      (u, i): [number, number, number, string] => [
        ...at95(u, -0.78),
        0.87 + 0.063 * (i % 3),
        i % 2 ? '#6a7a48' : '#4c613d',
      ]
    ),
    ...[0.59, 1.59, 2.72, 6.06, 6.89, 9.36].map((u, i): [number, number, number, string] => [
      ...at89(u, -0.36),
      0.62 + 0.11 * (i % 3),
      i % 2 ? '#59653a' : '#446337',
    ]),
  ],
  bins: [
    [...at89(13.02, -0.7), 2.82, blue],
    [...at89(13.03, -1.51), 2.82, '#303638'],
  ],
}
// The street appraisal (Area B, p. 9) shows ironwork added since the
// architect's photographs. Stand both pairs open inside the forecourt.
// https://www.cambridge.gov.uk/media/cugnpuhr/south-newnham-neighbourhood-plan-street-appraisal-area-b.pdf#page=9
export const leaves: Vec2[][] = [
  [at89(-0.091, -4.81), at89(-0.091, -3.67)],
  [at89(2.17, -4.91), at89(2.17, -3.77)],
  // Fold the leaf nearest the centre pier back on itself to leave
  // an unobstructed path from the garage drive to the front door.
  [at89(7.61, -5.084), at89(7.77, -3.415)],
  [at89(7.88, -3.415), at89(7.82, -5.084)],
  [at89(14.416, -5.303), at89(14.416, -1.94)],
]
const barriers = guards(courts)
export default {
  bounds: [-1357, 661, -1260, 716],
  walls: [
    ...barriers.walls,
    ...leaves.map((line, i): [string, Vec2[], number, number] => ['gate-' + i, line, 0.1, 1.34]),
  ],
  solids: [
    ...barriers.solids,
    // These three volumes are missing from the house outlines. Close
    // their walls in the same plan used for the paving and boundaries.
    ['studio', plot(at95, -4.07, 2.59, -10.86, -3.34), 5.76],
    ['garden-room', plot(at95, 13.23, 20.33, 11.44, 15.65), 3.89],
    ['garage', plot(at89, 10.48, 13.34, 0, 8.75), 5.12],
  ],
  trees: [
    [...at95(8.92, -12.84), 4.14, 1.46],
    [...at95(13.92, -12.91), 4.49, 1.34],
    [...at89(3.03, -3.88), 3.92, 1.97],
    [...at89(7.31, -3.72), 3.42, 1.67],
    // The broad crown at 91 overhangs the footway in the EA survey.
    // Keep its stem between the garage paving and the path to the door.
    [...at91(4.67, -5.98), 6.57, 5.32],
    // The protected tree at 81 is just outside the bay. Its EA crown
    // measures 13.6 m high. Keep the stem beside the front path.
    // https://democracy.cambridge.gov.uk/documents/s55021/2004188HFUL%20-%20Report.pdf
    [-1213.11, 715.18, 13.6, 8.61],
    [-1231.43, 715.4, 8.31, 5.7],
    [-1223, 715.4, 7.29, 4.92],
  ],
} satisfies PlacePlan
