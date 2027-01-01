import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { chair } from './girtonReading'
import { glazed, pitched, sheet } from './placeParts'
import { annex, link, office } from './places/plans/trumpingtonMews'

const wall = 'paintedStock:#eeeade'
const slate = 'slate:#626164'
const black = 'enamel:#28282a'
const deck = 3.098
const mid = (office[2] + office[3]) / 2
const eaves = 5.036
const ridge = 6.823

// The downpipe separates two low pairs of casements from the tall lights near the return.
// Retain the offset conduit and black lamp at the eastern end of the wall.
function court(k: Kit) {
  for (const x of [4.036, 6.438]) {
    const w = 1.722,
      h = 1.578,
      y = 0.968
    panel(k, x, y + h / 2, 0.008, w + 0.113, h + 0.074, 'matte:#796e63')
    glazed(k, x, y, w, h, { frame: black, glass: 'glass:#434748', sill: 'stone:#9e9075' })
  }
  k.box(8.016, 2.489, 0.093, 0.094, 5.11, 0.119, black)
  for (const y of [0.718, 2.851, 4.429]) k.box(8.016, y, 0.083, 0.172, 0.057, 0.165, 'metal:#48413c')
  k.box(7.3, 2.865, 0.038, 10.571, 0.043, 0.053, black)
  k.box(2.053, 3.061, 0.041, 0.037, 0.378, 0.054, black)
  k.box(2.053, 3.241, 0.074, 0.111, 0.216, 0.128, black)
  k.box(2.053, 3.303, 0.193, 0.212, 0.137, 0.187, black, -0.281)
  k.box(2.053, 3.24, 0.274, 0.154, 0.035, 0.061, '#dfdecf', -0.281)
}

// A continuous raised rooflight is divided by dark glazing bars. The
// camera sees the top edge against the sky through the narrow mews.
function skylight(k: Kit) {
  const l = 1.517,
    r = 10.512,
    t = ridge + 0.117,
    d = 0.824
  const base = t - ((ridge - eaves) * d) / (office[3] - mid)
  for (const s of [-1, 1]) {
    const z = mid + s * d
    const pts: [number, number, number][] = [
      [l, base, z],
      [r, base, z],
      [r, t, mid],
      [l, t, mid],
    ]
    sheet(k, s > 0 ? pts : pts.reverse(), 'glass:#a6b6bd')
    k.box((l + r) / 2, base - 0.054, z, r - l, 0.169, 0.117, black)
    for (let i = 0; i <= 15; i++) {
      const x = l + (i * (r - l)) / 15
      k.rod(x, base, z, x, t, mid, 0.026, black, 4)
    }
  }
  k.box((l + r) / 2, t, mid, r - l, 0.062, 0.113, black)
}

// A partial suite behind the upper panes. The letting gallery
// shows a long roof light, white desks, hanging strips and dark exposed ties.
function loft(k: Kit) {
  const [l, r, b, f] = office
  const soft = 'matte:#eeeae2'
  const beams = 'weatheredOak:#72432e'
  masonry(k, [l + 0.147, r - 0.147, b + 0.117, f - 0.117], deck + 0.007, 'matte:#566174', deck - 0.037)
  for (const x of [l, r - 0.178]) masonry(k, [x, x + 0.178, b, f], eaves, wall, deck)
  for (const [z, side] of [
    [f, 1],
    [b, -1],
  ]) {
    const left = side > 0 ? 8.866 : 4.226
    const right = side > 0 ? 9.684 : 8.173
    const a = side > 0 ? 10.969 : 11.224
    const q = side > 0 ? 11.672 : 11.89
    const t = side > 0 ? f - 0.124 : b
    for (const [start, end] of [
      [l + 0.178, left],
      [right, a],
      [q, r - 0.178],
    ])
      masonry(k, [start, end, t, t + 0.124], eaves, wall, deck)
    k.at(0, deck, z, side > 0 ? 0 : Math.PI, () => {
      for (const [u, v, n] of [
        [left, right, side > 0 ? 1 : 5],
        [a, q, 1],
      ]) {
        const x = (side * (u + v)) / 2,
          w = v - u
        k.box(x, 0.157, -0.062, w, 0.314, 0.124, wall)
        k.box(x, 1.844, -0.062, w, 0.19, 0.124, wall)
        panel(k, x, 1.029, -0.021, w, 1.465, 'plateGlass:#799093')
        for (let i = 0; i <= n; i++) k.box(x + w * (i / n - 0.5), 1.029, 0.017, 0.069, 1.481, 0.077, black)
        for (const y of [0.319, 1.301, 1.75]) k.box(x, y, 0.016, w, 0.062, 0.071, black)
        k.box(x, 0.289, 0.056, w + 0.107, 0.084, 0.16, 'stone:#a1947e')
      }
    })
  }
  k.at(0, deck, mid, 0, () => {
    for (const x of [2.477, 5.653, 8.828]) {
      k.box(x, 2.407, 0, 0.122, 0.192, 4.116, beams)
      k.box(x + 0.525, 2.311, 0, 2.03, 0.065, 0.097, 'light:#fff4d5')
      for (const s of [-1, 1])
        k.rod(x + s * 0.755 + 0.52, 2.315, 0, x + s * 0.755 + 0.52, 3.665, 0, 0.011, black, 4)
    }
    for (const s of [-1, 1]) k.box(6.292, 2.671, s * 1.579, 12.381, 0.144, 0.104, beams)
    for (const x of [5.25, 7.176]) {
      k.box(x, 0.876, -1.791, 1.729, 0.073, 1.138, soft)
      k.box(x, 1.077, -1.792, 1.583, 0.324, 0.039, '#bbb8b1')
      for (const s of [-1, 1]) {
        k.box(x + s * 0.731, 0.429, -1.791, 0.093, 0.855, 0.792, black)
        k.at(x, 0.002, -1.791 + s * 0.963, s > 0 ? Math.PI : 0, () => chair(k, '#34343a', black))
      }
    }
    k.box(2.126, 0.736, 0.301, 1.132, 0.059, 1.361, soft)
    for (const s of [-1, 1]) {
      k.cyl(2.126, 0.736, 0.301 + s * 0.68, 0.566, 0.566, 0.058, soft, 14)
      k.box(2.126, 0.361, 0.301 + s * 0.817, 1.046, 0.71, 0.073, black)
      k.at(2.126 + s * 0.963, 0, 0.301, (-s * Math.PI) / 2, () => chair(k, '#302d2b', black))
    }
    k.box(10.824, 0.512, 2.367, 1.631, 1.024, 0.526, 'weatheredOak:#ba986a')
    k.box(10.824, 1.055, 2.367, 1.633, 0.061, 0.527, '#a14832')
    k.box(12.343, 1.081, -0.266, 0.082, 2.162, 0.922, 'enamel:#606c74')
  })
}

// The second ridge drops nearly three metres and turns towards the path.
// A shallow lean-to fronts the glazed screen facing back down the lane.
function lower(k: Kit) {
  const [left, right, back, front] = link,
    [east, , , end] = annex
  const shoulder = 16.186,
    crown = 18.465
  const lo = 2.144,
    up = 2.604,
    r = 4.079,
    z = -3.103,
    valley = -0.735
  masonry(k, link, lo, wall)
  masonry(k, annex, lo, wall)
  sheet(
    k,
    [
      [right, lo, back],
      [left, lo, back],
      [left, r, z],
      [crown, r, z],
    ],
    slate
  )
  sheet(
    k,
    [
      [left, lo, front],
      [east, lo, front],
      [shoulder, up, valley],
      [crown, r, z],
      [left, r, z],
    ],
    slate
  )
  sheet(
    k,
    [
      [right, lo, back],
      [crown, r, z],
      [right, up, z],
    ],
    slate
  )
  sheet(
    k,
    [
      [right, up, z],
      [crown, r, z],
      [crown, r, end],
      [right, up, end],
    ],
    slate
  )
  sheet(
    k,
    [
      [shoulder, up, valley],
      [shoulder, up, end],
      [crown, r, end],
      [crown, r, z],
    ],
    slate
  )
  sheet(
    k,
    [
      [east, lo, front],
      [east, lo, end],
      [shoulder, up, end],
      [shoulder, up, valley],
    ],
    slate
  )
  sheet(
    k,
    [
      [east, lo, end],
      [right, lo, end],
      [right, up, end],
      [crown, r, end],
      [shoulder, up, end],
    ],
    wall
  )
  sheet(
    k,
    [
      [right, lo, end],
      [right, lo, back],
      [right, up, z],
      [right, up, end],
    ],
    wall
  )
  k.rod(left, r, z, crown, r, z, 0.067, black, 6)
  k.rod(crown, r, z, crown, r, end, 0.067, black, 6)
  k.box(east, lo - 0.036, end / 2, 0.173, 0.122, end, black)
  k.box(right, up - 0.037, (end + z) / 2, 0.189, 0.142, end - z, black)
  k.at(east, 0, 0, -Math.PI / 2, () =>
    glazed(k, 2.187, 0.099, 3.526, 1.937, { frame: black, lights: 4, transom: 0.752, sill: '' })
  )
  k.at(0, 0, front, 0, () => {
    const x = (east + left) / 2
    k.box(x, 1.058, 0.017, 0.919, 2.116, 0.067, black)
    panel(k, x, 1.177, 0.057, 0.722, 1.524, 'glass:#3a4142')
    k.box(x + 0.311, 1.039, 0.105, 0.037, 0.284, 0.098, 'metal:#a79b8b')
  })
  k.at(0, 0, end, 0, () => glazed(k, crown, 0.677, 1.812, 1.504, { frame: black }))
  k.at(right, 0, 0, Math.PI / 2, () => {
    for (const x of [-1.946, 0.594]) glazed(k, x, 0.774, 1.415, 1.269, { frame: black })
  })
}

export function offices(k: Kit) {
  const [l, r, b, f] = office
  masonry(k, office, deck, wall)
  k.at((l + r) / 2, 0, mid, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves,
      ridge,
      finish: slate,
      wall,
      trim: black,
      over: 0.156,
      verge: 0.059,
    })
  )
  k.at(0, 0, f, 0, () => court(k))
  k.at(0, 0, b, Math.PI, () => {
    for (const x of [3.049, 6.261, 9.472]) glazed(k, -x, 0.926, 1.63, 1.493, { frame: black })
  })
  skylight(k)
  loft(k)
  lower(k)
}
