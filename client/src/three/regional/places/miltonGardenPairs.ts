import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { between, front } from '../frontIvy'
import { coat, dim } from '../homeFinish'
import { plankFence } from '../philipsSedleyParts'
import type { Place } from '../placePainters'
import { along, boardFence, glazed, gravelUV, pave, stack } from '../placeParts'
import { boards, garden as f, lattice, privet, privetDepth, privetHeight } from './plans/miltonGardenPairs'

// Both dated views show two narrow red stacks over the party wall,
// with the ridge between them. There is a third on the side return.
const brick = coat('brick:#8c4a38:#cfb293:0.84').tint
const lead = 'metal:#666b70'
const cream = '#e7e7de'
function partyStacks(k: Kit, near: boolean) {
  const top = near ? 8.664 : 8.893
  stack(k, 0, -2.481, 6.211, top, brick, 3)
  stack(k, 0, -5.837, 6.126, 8.451, brick, 3)
  for (const z of [-2.481, -5.837]) k.box(0, 6.784, z, 1.292, 0.165, 0.829, lead, z < -4 ? -0.539 : 0.539)
}

function lobbyWindow(k: Kit, x: number, lit: boolean) {
  // Set into the steep front slope above the side door. Stop the
  // cheeks in the roof immediately behind the little three-light.
  k.at(x, 0, -3.184, 0, () => {
    k.box(0, 4.445, -0.913, 1.715, 0.874, 1.826, 'slate:#53473f')
    glazed(k, 0, 4.148, 1.554, 0.664, {
      frame: cream,
      lights: 3,
      glass: lit ? 'glass:#738289' : 'glass:#36474c',
      sill: cream,
    })
    k.box(0, 4.958, -0.59, 1.946, 0.131, 1.744, lead, 0.084)
    k.box(0, 4.876, 0.243, 1.935, 0.064, 0.071, cream)
  })
}

function reception(k: Kit, wide: number) {
  const x = wide + 1.793
  stack(k, x, -5.154, 4.819, 7.673, brick, 2)
  // TV aerial lashed to the third stack, and a dish on the return.
  const wire = 'metal:#606569'
  k.cyl(x - 0.395, 8.169, -4.828, 0.016, 0.022, 2.657, wire, 6)
  for (const y of [8.465, 9.246]) {
    k.box(x - 0.395, y, -4.828, 0.021, 0.022, 1.048, wire)
    for (const z of [-5.17, -4.864, -4.513]) k.box(x - 0.395, y, z, 0.653, 0.018, 0.02, wire)
  }
  k.at(wide, 2.857, -0.675, Math.PI / 2, () => {
    k.box(0, -0.086, 0.132, 0.071, 0.092, 0.286, wire)
    k.cyl(0, 0, 0.298, 0.227, 0.286, 0.086, lead, 16, 1.184, -0.412)
    k.box(-0.082, -0.097, 0.436, 0.029, 0.025, 0.368, wire, -0.381, -0.382)
  })
}

function houses(k: Kit) {
  front(k, 'w176640989', 0, ({ wide }) => {
    partyStacks(k, true)
    lobbyWindow(k, wide + 1.288, false)
    reception(k, wide)
    // Staggered stair lights in the gable above the low side lobby.
    k.at(wide + 2.522, 0, -4.497, Math.PI / 2, () => {
      const casement = { frame: cream, glass: 'glass:#8b9393', lights: 1, transom: 0.67, sill: cream }
      glazed(k, -0.59, 2.493, 0.487, 1.325, casement)
      glazed(k, 0.326, 3.358, 0.627, 1.209, casement)
    })
  })
  front(k, 'w176640993', 0, ({ wide }, holes) => {
    lobbyWindow(k, -1.272, false)
    const look = { size: 0.302, each: 13, close: true }
    // A climber turns over the bay and around the right jamb of
    // the upstairs window in the May 2021 view.
    between(k, holes, [wide - 0.691, wide - 0.052, 0.189, 3.942], '#597537', look)
    between(k, holes, [0.079, wide - 0.395, 3.031, 3.652], '#7c913e', look)
    k.rod(wide - 0.242, 0, 0.079, wide - 0.366, 3.374, 0.091, 0.031, 'bark:#695437', 6)
  })
  front(k, 'w176640994', 0, ({ wide }) => {
    partyStacks(k, false)
    lobbyWindow(k, wide + 1.242, true)
  })
}

function boundaries(k: Kit) {
  for (const { line, high, tint, upright } of boards)
    if (upright) plankFence(k, line, high, [tint, dim(tint, 0.79), dim(tint, 1.12), dim(tint, 0.88)])
    else boardFence(k, line, high, tint)
  const timber = 'matte:#8a6b4f'
  along(k, lattice, 1.524, (w, _, last) => {
    k.box(0, 0.586, 0, w, 1.369, 0.067, timber)
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.923, 0, 0.102, 2.077, 0.104, '#9a7e63')
    for (let i = 1; i < 10; i++) {
      const x = w * (i / 10 - 0.5)
      k.box(x, 0.64, 0.041, 0.014, 1.232, 0.015, '#594335')
      k.box(x, 1.604, 0.024, 0.051, 0.677, 0.037, timber)
    }
    for (let i = 0; i <= 4; i++) k.box(0, 1.28 + i * 0.159, 0, w, 0.045, 0.035, '#86694d')
  })
  clippedHedge(k, privet, privetHeight, privetDepth, '#69864a')
}

function drives(k: Kit) {
  // The two early photographs show gravel in front of the first pair,
  // flags at the trellis and a wider paved drive at the second pair.
  pave(
    k,
    [f(-3.599, -14.88), f(0.34, -13.58), f(0.46, -11.711), f(1.79, -4.326), f(-0.061, 1.345), f(-2.528, 1.345)],
    0.007,
    'gravel:#927a62',
    gravelUV
  )
  pave(
    k,
    [
      f(7.78, -9.25),
      f(10.885, -8.209),
      f(11.496, -9.851),
      f(14.451, -8.86),
      f(13.696, -6.925),
      f(11.962, 1.34),
      f(9.492, 1.34),
      f(9.49, -0.85),
      f(4.825, -1.07),
      f(5.22, -3.726),
    ],
    0.008,
    'gravel:#90795e',
    gravelUV
  )
  pave(k, [f(13.701, -6.903), f(18.09, -6.092), f(13.667, 3.683), f(12.139, 1.356)], 0.009, 'flags:#aa9d8f')
  pave(
    k,
    [
      f(24.695, -3.624),
      f(25.39, -5.235),
      f(28.769, -4.103),
      f(28.27, -3.45),
      f(29.929, 6.373),
      f(27.407, 6.373),
      f(27.397, 3.84),
      f(23.15, 3.897),
      f(23.072, 0.317),
    ],
    0.008,
    'flags:#a9a59e'
  )
  pave(
    k,
    [
      f(14.563, 5.085),
      f(18.066, -2.177),
      f(19.199, -1.749),
      f(17.518, 5.227),
      f(17.871, 6.29),
      f(15.472, 6.29),
    ],
    0.009,
    'flags:#a0988d'
  )
}

function planting(k: Kit) {
  const shrubs: [number, number, number, number, string][] = [
    [3.892, -5.289, 2.81, 3.46, '#526b36'],
    [4.06, -8.67, 3.423, 3.939, '#496137'],
    [6.414, -7.434, 3.258, 3.47, '#536937'],
    [8.196, -7.467, 3.163, 4.313, '#435839'],
    [9.433, -7.223, 2.502, 3.708, '#506743'],
    [17.682, -5.517, 1.803, 2.612, '#4a6d3e'],
    [18.835, -5.195, 1.939, 2.632, '#486737'],
    [20.403, -4.532, 1.852, 2.548, '#405e36'],
    [22.404, -3.778, 2.172, 2.647, '#526a36'],
    [24.119, -3.313, 1.796, 2.634, '#3f6339'],
    [21.096, 0.298, 2.123, 1.911, '#624963'],
    [22.127, 2.59, 1.225, 1.243, '#5b733c'],
    [29.489, -1.909, 2.645, 3.152, '#843638'],
    [30.368, -0.06, 2.635, 3.424, '#8b393b'],
    [31.12, -1.95, 1.968, 2.673, '#695045'],
  ]
  for (const [u, v, wide, high, colour] of shrubs) {
    const [x, z] = f(u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.024, z], wide, high, foliage(colour), { seed: u + v, size: 0.458, cards: 106 })
    )
  }
}

export default {
  *paint(k) {
    houses(k)
    yield
    drives(k)
    boundaries(k)
    yield
    planting(k)
  },
} satisfies Place
