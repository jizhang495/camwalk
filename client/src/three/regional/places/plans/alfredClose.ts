import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// Alfred Close, on the north side of Queen Edith's Way. The two mapped
// ways run over one continuous paved court. Metres along the approach
// from Queen Edith's Way then to the right, east of the drive.
export const at = frameAt([1834.8, 2791.1], 1.751596)
const blocks = 'herringbone:#bdcfcc'
const approach = 'herringbone:#a4b2b6'
const leaves = '#455733'
export const court: Yard = {
  paving: [
    {
      ring: [
        at(4.11, -3.38),
        at(4.11, 3.38),
        at(6.92, 2.52),
        at(13.64, 2.52),
        at(13.64, -2.52),
        at(6.92, -2.52),
      ],
      finish: approach,
      y: -0.012,
    },
    {
      ring: [
        at(13.64, -2.52),
        at(13.64, 2.52),
        at(14.92, 3.63),
        at(13.53, 9.91),
        at(20.58, 9.82),
        at(20.55, 14.11),
        at(24.63, 13.91),
        at(24.67, 7.42),
        at(26.69, 7.42),
        at(26.98, 3.65),
        at(22.53, 3.69),
        at(21.8, 2.59),
        at(21.53, 1.85),
        at(21.67, -2.53),
        at(22.45, -3.14),
        at(23.97, -5.14),
        at(15.02, -3.76),
      ],
      finish: blocks,
      y: -0.01,
    },
    { ring: [at(21.64, -2.55), at(21.52, 1.85), at(43.75, 1.68), at(43.75, -2.49)], finish: blocks, y: -0.011 },
    { ring: [at(22.78, 2.3), at(22.76, 3.05), at(27.16, 3.05), at(27.15, 2.28)], finish: approach, y: -0.014 },
    {
      ring: [
        at(23.52, -3.46),
        at(23.72, -5.11),
        at(23.36, -9.33),
        at(27.45, -9.72),
        at(27.47, -4.6),
        at(30.26, -4.28),
        at(30.28, -3.4),
      ],
      finish: blocks,
      y: -0.014,
    },
    {
      ring: [
        at(43.75, -2.49),
        at(43.75, 1.68),
        at(50.85, 7.54),
        at(51.2, 3.78),
        at(55.66, 3.88),
        at(55.54, 10.1),
        at(55.4, 12.59),
        at(62.26, 12.96),
        at(63.53, 6.1),
        at(65.03, 4.11),
        at(63.76, -2.87),
        at(62.76, -7.42),
        at(61.78, -13.63),
        at(59.48, -11.88),
        at(52.72, -10.63),
        at(51.8, -6.01),
      ],
      finish: blocks,
      y: -0.013,
    },
  ],
  edges: [
    { kind: 'privet', line: [at(9.27, -13.54), at(9.04, -3.61), at(13.7, -3.86)], height: 1.82, tint: leaves },
    { kind: 'privet', line: [at(10.02, 4.13), at(9.21, 6.03), at(9.64, 15.24)], height: 1.89, tint: '#4b622d' },
    {
      kind: 'board',
      line: [at(15.21, 15.79), at(22.37, 15.84), at(22.37, 14.49)],
      height: 1.78,
      tint: '#8e806c',
    },
    {
      kind: 'wall',
      line: [at(31.24, -3.51), at(43.1, -5.41)],
      height: 1.64,
      tint: 'brick:#a1826b',
      coping: 'metal:#48484b',
    },
    { kind: 'board', line: [at(41.7, 3.44), at(41.95, 7.86)], height: 1.66, tint: '#8a7b62' },
  ],
  shrubs: [
    [...at(26.37, -4.09), 0.37, leaves],
    [...at(27.03, -3.81), 0.31, '#667243'],
    [...at(27.56, -3.59), 0.31, leaves],
    [...at(26.99, -5.12), 0.33, '#79864a'],
    [...at(26.83, -6.28), 0.43, leaves],
    [...at(26.99, -7.72), 0.4, leaves],
    [...at(22.19, 3.53), 0.44, leaves],
    [...at(22.58, 3.19), 0.28, '#7b8c4d'],
    [...at(23.11, 3.42), 0.31, leaves],
    [...at(24.99, 3.5), 0.4, '#68622e'],
    [...at(25.63, 3.44), 0.36, leaves],
    [...at(27.28, 1.98), 0.41, leaves],
    [...at(31.59, 1.98), 0.37, leaves],
    [...at(32.63, 2.03), 0.4, '#748344'],
    [...at(36.21, 2.06), 0.33, leaves],
    [...at(37.11, 2.07), 0.41, '#66744d'],
    [...at(38.22, 2.09), 0.39, leaves],
    [...at(40.73, 2.03), 0.29, leaves],
  ],
}
const lanes = ['w802704970', 'w802704971']
export default {
  bounds: [1809, 2725, 1849, 2789],
  homes: [
    'w997208006',
    'w997208007',
    'w997208008',
    'w997208009',
    'w997208010',
    'w997208011',
    'w997208012',
    'w997208013',
    'w997208014',
    'w997208015',
    'w997208016',
  ],
  ways: lanes,
  unraised: lanes,
  ...guards(court),
  // Existing crowns at the entrance in Geograph 6056882, February 2019,
  // and the 2019 first-return surface. These trees stand clear of both
  // the drive and the separately mapped cycle path w1113730572.
  trees: [
    [1840.67, 2781.92, 12.7, 8.5, 'Acer'],
    [1843.71, 2781.39, 11.07, 7.56, 'Acer'],
    [1821.87, 2779.36, 6.34, 5.1, 'Acer'],
  ],
} satisfies PlacePlan
