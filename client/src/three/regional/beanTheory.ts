import type { Vec2 } from '../../geo'
import { bistro } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { deck } from './accordiaParts'
import { grey, red } from './millCornerPlan'
import { espresso, menu } from './millEvenCafes'
import { panel, quad } from './millPanels'
import { bottle } from './millSpiceWindows'
import { bottles } from './millTownRooms'
import { cup } from './shopProps'
import { turned } from './turnedStone'

// Bean Theory, 31 Newnham Road. Estimate the bar from the operator's
// view toward the service window, with the pond windows on the left.
// https://beantheory.co.uk/pages/newnham
// https://indiecambridge.com/indies/bean-theory/
const navy = '#223141'
const terracotta = '#ce4025'
const warm = '#ded6c5'
const steel = 'metal:#bbbcb8'
const leather = '#292828'
const saddle = '#955d3e'
const walnut = 'board:#895e42'
const glass = 'plateGlass:#cfddd9'

function coffee(k: Kit, x: number, y: number, z: number) {
  cup(k, x, y + 0.008, z, 0.089, 0.075, 0.016, warm, 8)
  cup(k, x, y + 0.053, z, 0.053, 0.042, 0.074, '#d5b285', 8)
  cup(k, x, y + 0.091, z, 0.046, 0.046, 0.004, '#9d6a3e', 8)
}

// Polished upright taps on the serving side, each on its own drain.
function tap(k: Kit, x: number) {
  k.box(x, 1.111, 2.313, 0.254, 0.014, 0.429, steel)
  panel(k, x, 1.11, 2.531, 0.24, 0.009, '#393939')
  turned(
    k,
    [
      [0.065, 0],
      [0.04, 0.113],
      [0.036, 0.286],
      [0.05, 0.311],
      [0.029, 0.352],
    ],
    x,
    1.117,
    2.421,
    1,
    steel,
    7
  )
  k.rod(x, 1.432, 2.421, x, 1.432, 2.215, 0.036, steel, 7)
  k.rod(x, 1.44, 2.215, x, 1.362, 2.215, 0.022, steel, 6)
  k.rod(x, 1.378, 2.19, x + 0.134, 1.381, 2.105, 0.016, leather, 5)
  coffee(k, x, 1.119, 2.215)
}

function bar(k: Kit) {
  // Follow the short angled return towards the windows. Keep a gap
  // to the rear bench for the staff entrance.
  const outline: Vec2[] = [
    [0.783, 1.259],
    [1.42, 2.62],
    [5.1, 2.62],
    [5.1, 1.987],
    [1.82, 1.987],
    [1.347, 0.991],
  ]
  for (const [i, [x, z]] of outline.entries()) {
    const [u, v] = outline[(i + 1) % outline.length]
    for (const [b, t, face] of [
      [0.101, 0.245, terracotta],
      [0.245, 1.105, '#a9a49c'],
    ] as const)
      quad(k, [x, b, z], [u, b, v], [u, t, v], [x, t, z], face)
  }
  deck(k, outline, 1.105, '#ddd8cc')
  for (const x of [2.655, 3.257, 4.041]) tap(k, x)
  k.box(1.912, 1.162, 2.273, 0.09, 0.114, 0.11, leather)
  k.box(1.912, 1.302, 2.295, 0.307, 0.21, 0.061, leather, 0.155)
  // Croissants on the corner beside the till.
  for (let i = 0; i < 5; i++) {
    const x = 1.243 + 0.103 * i,
      z = 1.658 + 0.185 * i
    cup(k, x, 1.113, z, 0.098, 0.079, 0.016, warm)
    k.ball(x, 1.147, z, 0.084, 0.031, 0.045, i % 2 ? '#c68233' : '#d6964a')
  }

  // The central square light and menu are inside the frosted east
  // wall. The navy lining ends at the edge of the north glazing.
  k.box(3.005, 1.525, 0.173, 5.79, 2.83, 0.091, navy)
  k.box(3.25, 0.552, 0.466, 4.63, 0.901, 0.447, '#b7b5ac')
  k.box(3.25, 1.01, 0.482, 4.72, 0.05, 0.527, warm)
  panel(k, 3.32, 1.203, 0.229, 4.83, 0.335, terracotta)
  panel(k, 2.919, 1.833, 0.229, 1, 0.98, warm)
  panel(k, 2.919, 1.833, 0.24, 0.924, 0.902, 'light:#e6dec6')
  k.at(1.557, 1.843, 0.266, 0, () => menu(k, 0.96, 'BEAN THEORY', '#191d20'))
  k.at(1.611, 1.035, 0.513, 0, () => espresso(k, steel))
  bottles(k, 3.013, 1.035, 0.342, 6)
  // White-framed service hatch in the dark return beyond the taps.
  k.at(5.165, 0, 1.321, -Math.PI / 2, () => {
    k.box(0, 1.25, -0.098, 1.379, 2.292, 0.178, navy)
    panel(k, 0, 1.567, 0.002, 1.044, 1.172, warm)
    panel(k, 0, 1.567, 0.011, 0.889, 1.037, '#544637')
    for (const y of [1.067, 1.495, 1.923]) k.box(0, y, 0.082, 0.904, 0.032, 0.154, warm)
  })
  for (const y of [1.534, 1.923]) {
    k.box(4.364, y, 0.36, 1.29, 0.028, 0.261, leather)
    for (let i = 0; i < 7; i++)
      cup(k, 3.885 + i * 0.161, y + 0.116, 0.356, 0.058, 0.058, 0.202, y > 1.8 && i % 3 ? steel : navy, 6)
  }
}

// Low bottle case on the return, with an orange juice row under
// shorter cans and a few coffee bags above it.
function fridge(k: Kit) {
  const ink = '#303439'
  k.box(0, 0.582, -0.215, 1.563, 0.978, 0.09, ink)
  k.box(0, 0.212, 0, 1.57, 0.224, 0.526, ink)
  k.box(0, 1.108, 0, 1.57, 0.089, 0.534, warm)
  for (const s of [-1, 1]) k.box(s * 0.773, 0.689, 0, 0.046, 0.76, 0.534, ink)
  for (const [j, hue] of ['#db8b26', '#b14632', '#939c77'].entries()) {
    const y = 0.323 + j * 0.246
    for (let i = 0; i < 13; i++)
      bottle(
        k,
        (i - 6) * 0.11,
        y,
        0.139,
        0.092,
        j ? 0.173 : 0.212,
        i % 5 > 2 ? hue : ['#c28233', '#acb64c', '#49777d'][j],
        warm
      )
    k.box(0, y - 0.016, 0.019, 1.495, 0.031, 0.414, steel)
    panel(k, 0, y + 0.191, -0.162, 1.442, 0.022, 'light:#ffe7b3')
  }
  panel(k, 0, 0.692, 0.24, 1.53, 0.728, glass)
  for (let i = 0; i < 4; i++) {
    const x = 0.114 + (i - 1.5) * 0.208
    k.box(x, 1.278, 0, 0.187, 0.249, 0.103, warm)
    panel(k, x, 1.245, 0.056, 0.128, 0.109, i % 2 ? '#258080' : navy)
  }
}

function greenery(k: Kit, x: number, y: number, z: number, size: number) {
  cup(k, x, y + size * 0.49, z, size * 0.647, size * 0.557, size, '#514941', 7)
  spray(k, x, y + size * 1.579, z, size * 1.049)
}

// The window lounge has timber rails, leather seats and contrasting
// cushions. Narrow ribs make the padded backs readable through glass.
function sofa(k: Kit, width: number, tint: string) {
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.rod(
        s * (width / 2 - 0.057),
        0.1,
        t * 0.304,
        s * (width / 2 - 0.09),
        0.397,
        t * 0.228,
        0.019,
        leather,
        5
      )
  k.box(0, 0.389, 0, width, 0.094, 0.646, walnut)
  k.box(0, 0.483, 0, width, 0.107, 0.615, tint)
  k.box(0, 0.774, -0.277, width, 0.51, 0.106, tint, -0.168)
  const n = Math.round(width / 0.114)
  for (let i = 0; i < n; i++)
    k.box(width * ((i + 0.5) / n - 0.5), 0.775, -0.222, width / n - 0.011, 0.489, 0.018, tint, -0.168)
  if (tint === leather)
    for (const [i, c] of [terracotta, '#bdb9b0', '#e5a13b'].entries())
      k.box((i - 1) * 0.484, 0.719, -0.082, 0.423, 0.39, 0.12, c, -0.172, 0, i % 2 ? 0.083 : -0.107)
}

function lounge(k: Kit) {
  sofa(k, 1.72, leather)
  k.box(0, 0.301, 0.848, 0.892, 0.394, 0.382, leather)
  k.box(0, 0.502, 0.848, 1.39, 0.058, 0.591, 'stone:#b5b1a6')
  coffee(k, 0.358, 0.531, 0.846)
  for (const [i, cover] of [navy, '#7f4136', warm].entries())
    k.box(-0.38, 0.554 + i * 0.046, 0.884, 0.23, 0.046, 0.298, cover, 0, 0.083 - 0.11 * i)
  greenery(k, -0.134, 0.531, 0.769, 0.154)
}

export function beanTheory(k: Kit) {
  // +X runs away from Mill Pit. +Z faces from the counter into the café.
  const [x, z] = grey(0, 0)
  k.at(x, 0, z, yawOf(grey(0, 0), grey(0, 1)), () => {
    bar(k)
    k.at(5.41, 0, 3.742, -Math.PI / 2, () => fridge(k))
    greenery(k, 5.044, 0.103, 5.051, 0.54)
    greenery(k, 5.282, 1.153, 3.132, 0.326)
    k.at(0.549, 0, 2.613, Math.PI / 2 + 0.073, () => sofa(k, 1.18, saddle))
    k.at(1.273, 0, 3.482, 0.744, () => sofa(k, 0.537, saddle))
    k.at(0.657, 0, 4.703, Math.PI / 2, () => lounge(k))
    k.at(0.687, 0, 7.094, Math.PI / 2, () => sofa(k, 1.377, saddle))
    greenery(k, 0.436, 0.103, 5.914, 0.343)
    // Dropped soffit at the bar with recessed spots and a warm cove.
    k.box(2.979, 2.638, 1.578, 5.69, 0.47, 2.692, '#e1ddd3')
    k.box(4.978, 2.423, 2.939, 1.681, 0.028, 0.043, 'light:#ffcb86')
    for (const x of [0.621, 1.932, 3.276, 4.523, 5.412])
      for (const z of [0.757, 2.467]) k.cyl(x, 2.398, z, 0.04, 0.043, 0.014, 'light:#fff1cf', 7)
  })
  // Retain tables on the Newnham Road side, leaving the doorway free.
  const yaw = yawOf(red(1, 0), red(0, 0))
  for (const [x, z] of [red(4.7, 1.28), red(3.62, 3.762), red(5.88, 3.93)])
    k.at(x, 0.101, z, yaw, () => bistro(k, walnut, saddle))
}
