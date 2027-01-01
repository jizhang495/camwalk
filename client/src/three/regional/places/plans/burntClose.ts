import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// West-facing pair. The hip planes and central stack locate this pair
// apart from a similar row farther along Burnt Close.
export const origin: Vec2 = [-1716.843, 2613.441]
export const yaw = Math.atan2(-9.89184, -1.4668),
  base = 12.975
export const at = frameAt(origin, yaw)
export const span = 5.33,
  end = span * 2,
  depth = 6.844
export const start = 6.11,
  stop = 10.029,
  annex = 9.174
export const burntWalls = {
  w201415366: { corners: 4, ring: [at(0, 0), at(span, 0), at(span, -depth), at(0, -depth)].flat() },
  w179424785: {
    corners: 4,
    ring: [
      at(span, 0),
      at(end, 0),
      at(end, -depth),
      at(stop, -depth),
      at(stop, -annex),
      at(start, -annex),
      at(start, -depth),
      at(span, -depth),
    ].flat(),
  },
}
export const lamp = at(16.43, 2.893),
  birch = at(14.819, -19.181),
  rose = at(13.742, 2.161)
export const shed = at(8.539, -12.659),
  trellis = at(9.482, -17.716)
export const gate = [at(11.833, 2.515), at(12.772, 2.539)]
export const yard: Yard = {
  paving: [
    {
      ring: [at(0.671, -0.061), at(1.774, -0.061), at(1.801, 3.109), at(0.697, 3.109)],
      y: 0.025,
      finish: 'stone:#968b7c',
    },
    {
      ring: [
        at(8.754, -0.079),
        at(10.148, -0.079),
        at(10.148, 0.444),
        at(12.858, 1.943),
        at(12.892, 3.225),
        at(11.765, 3.225),
        at(11.738, 2.684),
        at(8.754, 0.938),
      ],
      y: 0.026,
      finish: 'stone:#938270',
    },
    {
      ring: [
        at(10.505, 0.757),
        at(11.847, 1.574),
        at(11.994, -10.981),
        at(10.123, -10.981),
        at(10.123, -6.795),
        at(10.566, -6.795),
      ],
      y: 0.021,
      finish: 'stone:#9c866f',
    },
    {
      ring: [at(5.498, -9.124), at(10.594, -9.124), at(10.594, -16.324), at(5.498, -16.324)],
      y: 0.026,
      finish: 'stone:#857e71',
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [at(-2.34, -6.89), at(-2.424, 2.021), at(0.341, 2.064)],
      height: 1.615,
      depth: 0.993,
      tint: '#576029',
    },
    { kind: 'board', line: [at(0.341, 2.065), at(2.091, 2.123)], height: 1.093, tint: '#655238' },
    {
      kind: 'hedge',
      line: [at(2.107, 2.123), at(4.741, 2.184), at(6.275, 2.196)],
      height: 1.545,
      depth: 0.923,
      tint: '#4d5c27',
    },
    { kind: 'palings', line: [at(6.095, 2.401), gate[0]], height: 1.241, tint: '#915334' },
    { kind: 'palings', line: [gate[1], at(16.768, 2.643)], height: 1.211, tint: '#955737' },
    {
      kind: 'board',
      line: [at(16.768, 2.643), at(16.665, -6.624), at(16.521, -15.16), at(16.498, -25.13)],
      height: 1.677,
      tint: '#b68d58',
    },
    {
      kind: 'hedge',
      line: [at(5.274, -7.392), at(5.059, -17.549), at(4.965, -26.114)],
      height: 1.887,
      depth: 0.718,
      tint: '#334822',
    },
    {
      kind: 'privet',
      line: [at(7.622, -16.741), at(8.385, -19.689), at(9.359, -24.181)],
      height: 1.317,
      depth: 1.313,
      tint: '#3b5620',
    },
  ],
  sheds: [
    {
      at: shed,
      yaw,
      size: [2.145, 2.591, 2.044, 2.044],
      walls: 'matte:#632f26',
      roof: 'slate:#50453a',
      door: '#502920',
    },
    {
      at: at(7.922, -15.352),
      yaw,
      size: [2.836, 1.749, 1.715, 2.213],
      walls: 'matte:#babeb8',
      roof: 'glass:#829495',
      glass: true,
    },
  ],
  bins: [
    [...at(9.25, -9.581), yaw + Math.PI, '#253b6b'],
    [...at(8.62, -9.581), yaw + Math.PI, '#303532'],
    [...at(7.99, -9.581), yaw + Math.PI, '#335c3c'],
  ],
  shrubs: [
    [...at(4.011, 1.786), 1.442, '#655d25'],
    [...at(6.455, 1.608), 1.561, '#465622'],
    [...at(6.794, 2.054), 0.861, '#304b21'],
    [...at(10.724, 1.935), 0.831, '#334321'],
    [...at(14.344, 1.138), 1.753, '#a2a433'],
    [...at(15.008, 1.459), 2.357, '#b1a933'],
    [...at(16.073, 1.172), 2.046, '#939328'],
    [...at(13.82, -1.116), 2.817, '#425522'],
    [...at(14.31, -8.932), 2.806, '#38542c'],
    [...at(12.941, -9.823), 1.211, '#755d2a'],
    [...at(11.958, -9.513), 0.927, '#916a28'],
    [...at(14.488, -10.315), 1.865, '#354e26'],
    [...at(7.189, -17.73), 2.945, '#334621'],
    [...at(9.276, -19.314), 1.489, '#566c25'],
    [...at(9.745, -21.453), 1.113, '#4d6b23'],
    [...at(9.944, -22.488), 1.235, '#294319'],
    [...at(15.713, -17.127), 0.648, '#536423'],
    [...at(15.643, -21.905), 0.984, '#313d1d'],
  ],
}
const yardGuards = guards(yard)
export default {
  homes: ['w201415366', 'w179424785'],
  bounds: [-1724, 2608, -1688, 2636],
  walls: [...yardGuards.walls, ['wicket', gate, 0.117, 1.209]],
  solids: [
    ...yardGuards.solids,
    ...bushes(yard),
    ['silver', post(birch, 0.316), 5.643],
    ['rose', post(rose, 0.249), 3.952],
    ['column', post(lamp, 0.176), 4.61],
    ['lattice', plot(trellis, yaw + Math.PI / 2, 2.247, 0.098), 1.783],
  ],
  trees: [
    [...at(5.155, -20.71), 7.591, 4.428],
    [...at(0.235, -17.831), 4.724, 3.039],
  ],
} satisfies PlacePlan
